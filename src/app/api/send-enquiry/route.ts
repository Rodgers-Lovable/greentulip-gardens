import { render } from "@react-email/components";
import { createElement } from "react";
import { Resend } from "resend";
import { EnquiryConfirmation } from "@/emails/EnquiryConfirmation";
import { EnquiryNotification } from "@/emails/EnquiryNotification";
import { confirmationText, notificationText } from "@/emails/plainText";
import { enquiryLabel as label, enquirySchema, formatDate } from "@/lib/enquiry";
import { offersChoice } from "@/lib/marketing";
import { marketingEnabled, saveMarketingContact } from "@/lib/marketing-contacts";
import { SlidingWindowRateLimiter, clientIp, type RateLimiter } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

// Server-only. RESEND_API_KEY and TURNSTILE_SECRET_KEY never reach the browser.

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const rateLimiter: RateLimiter = new SlidingWindowRateLimiter(5, 10 * 60 * 1000);

export async function POST(request: Request): Promise<Response> {
  // Runs first so rejected callers never reach validation or Resend.
  const ip = clientIp(request.headers);
  const limit = rateLimiter.check(ip);
  if (!limit.allowed) {
    return Response.json(
      {
        message: "Too many requests. Please try again later.",
        issues: [],
        code: "rate_limited",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(limit.retryAfterSeconds),
        },
      },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL;

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

  if (!apiKey || !from || !to || !turnstileSecret) {
    console.error(
      "send-enquiry: RESEND_API_KEY, RESEND_FROM_EMAIL, ENQUIRY_TO_EMAIL and TURNSTILE_SECRET_KEY must be set",
    );
    return json({ message: "Email service is not configured" }, 500);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Invalid JSON body" }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        message: "Invalid form data",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      400,
    );
  }

  const enquiry = parsed.data;

  // Honeypot filled in: a bot. Pretend it worked so it doesn't retry.
  if (enquiry.website) {
    return json({ ok: true });
  }

  // Nothing is sent or saved unless this passes.
  const verification = await verifyTurnstile(
    (body as { turnstileToken?: unknown }).turnstileToken,
    turnstileSecret,
    ip === "unknown" ? undefined : ip,
  );
  if (verification === "rejected") {
    return json(
      {
        message: "We couldn't confirm you're not a robot. Please complete the check and try again.",
        issues: [],
        code: "verification_failed",
      },
      403,
    );
  }
  if (verification === "unavailable") {
    return json(
      {
        message: "We couldn't run the spam check just now. Please try again, or call or WhatsApp us.",
        issues: [],
        code: "verification_unavailable",
      },
      503,
    );
  }

  const teamAddresses = to.split(",").map((address) => address.trim()).filter(Boolean);
  const resend = new Resend(apiKey);
  const offersEnabled = marketingEnabled();
  const willBeAdded = offersEnabled && offersChoice(enquiry) === "subscribe";

  // 1. Team notification. This one must succeed.
  const subjectBits = [enquiry.eventType, formatDate(enquiry.preferredDate)].filter(Boolean).join(", ");
  const notification = await resend.emails.send({
    from,
    to: teamAddresses,
    subject: `New ${label} from ${enquiry.fullName}${subjectBits ? ` (${subjectBits})` : ""}`,
    html: await render(createElement(EnquiryNotification, { enquiry, offersEnabled })),
    text: notificationText(enquiry, offersEnabled),
    replyTo: enquiry.email,
  });

  if (notification.error) {
    console.error("send-enquiry: team notification failed", notification.error);
    return json({ message: "Failed to send email" }, 502);
  }

  // 2. Confirmation to the visitor. The team already has the enquiry, so a
  //    failure here is logged but not shown to the visitor as an error.
  const confirmation = await resend.emails.send({
    from,
    to: enquiry.email,
    subject: `We've received your ${label} | GreenTulip Gardens`,
    html: await render(createElement(EnquiryConfirmation, { enquiry, willBeAdded })),
    text: confirmationText(enquiry, willBeAdded),
    replyTo: teamAddresses,
  });

  if (confirmation.error) {
    console.error("send-enquiry: visitor confirmation failed", confirmation.error);
  }

  await saveMarketingContact(resend, enquiry);

  return json({ ok: true });
}
