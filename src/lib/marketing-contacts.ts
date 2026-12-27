// Server only: reads env vars and writes to Resend.
import type { Resend } from "resend";
import type { Enquiry } from "./enquiry.ts";
import { type Segment, contactProperties, segmentFor } from "./marketing.ts";

const segmentIds = (): Record<Segment, string> | null => {
  const weddings = process.env.RESEND_SEGMENT_WEDDINGS?.trim();
  const corporate = process.env.RESEND_SEGMENT_CORPORATE?.trim();
  const general = process.env.RESEND_SEGMENT_GENERAL?.trim();
  return weddings && corporate && general ? { weddings, corporate, general } : null;
};

export const marketingEnabled = () => segmentIds() !== null;

// Resend error messages can echo the address, so only log name and status.
const logFailure = (step: string, error: unknown) => {
  const { name, statusCode } = (error ?? {}) as { name?: string; statusCode?: number };
  console.error(`marketing-contacts: ${step} failed`, { name, statusCode });
};

// Never throws: the enquiry has already reached the team.
export async function saveMarketingContact(resend: Resend, enquiry: Enquiry): Promise<void> {
  try {
    const ids = segmentIds();
    if (!ids) return;

    const segmentId = ids[segmentFor(enquiry.eventType)];
    const [firstName, ...rest] = enquiry.fullName.split(/\s+/);
    const contact = {
      email: enquiry.email,
      unsubscribed: false,
      firstName,
      lastName: rest.join(" "),
      properties: contactProperties(enquiry, new Date()),
    };

    const created = await resend.contacts.create({ ...contact, segments: [{ id: segmentId }] });
    if (!created.error) return;

    // Most likely the contact already exists.
    const updated = await resend.contacts.update(contact);
    if (updated.error) {
      logFailure("create", created.error);
      logFailure("update", updated.error);
      return;
    }

    const added = await resend.contacts.segments.add({ email: enquiry.email, segmentId });
    if (added.error) logFailure("segment add", added.error);
  } catch (error) {
    logFailure("save", error);
  }
}
