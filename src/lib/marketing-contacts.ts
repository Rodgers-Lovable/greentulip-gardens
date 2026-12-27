// Server only: reads env vars and writes to Resend.
import type { Resend } from "resend";
import type { Enquiry } from "./enquiry.ts";
import { type Segment, contactProperties, offersChoice, segmentFor } from "./marketing.ts";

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

// Never creates: a guest we don't hold needs no change.
const unsubscribe = async (resend: Resend, email: string) => {
  const { error } = await resend.contacts.update({ email, unsubscribed: true });
  if (error && error.name !== "not_found") logFailure("unsubscribe", error);
};

// `unsubscribed` is never sent, so a past unsubscribe stays in place.
const subscribe = async (resend: Resend, enquiry: Enquiry, segmentId: string) => {
  const [firstName, ...rest] = enquiry.fullName.split(/\s+/);
  const contact = {
    email: enquiry.email,
    firstName,
    lastName: rest.join(" "),
    properties: contactProperties(enquiry, new Date()),
  };

  const updated = await resend.contacts.update(contact);
  if (!updated.error) {
    const added = await resend.contacts.segments.add({ email: enquiry.email, segmentId });
    if (added.error) logFailure("segment add", added.error);
    return;
  }

  if (updated.error.name !== "not_found") {
    logFailure("update", updated.error);
    return;
  }

  const created = await resend.contacts.create({ ...contact, segments: [{ id: segmentId }] });
  if (created.error) logFailure("create", created.error);
};

// Never throws: the enquiry has already reached the team.
export async function saveMarketingContact(resend: Resend, enquiry: Enquiry): Promise<void> {
  try {
    const ids = segmentIds();
    if (!ids) return;

    const choice = offersChoice(enquiry);
    if (choice === "opted_out") await unsubscribe(resend, enquiry.email);
    if (choice === "subscribe") await subscribe(resend, enquiry, ids[segmentFor(enquiry.eventType)]);
  } catch (error) {
    logFailure("save", error);
  }
}
