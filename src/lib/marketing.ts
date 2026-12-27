import type { Enquiry } from "./enquiry.ts";

// Any change to this wording needs a new version.
export const CONSENT_TEXT =
  "Email me occasional offers and event news from GreenTulip Gardens. I can unsubscribe at any time.";
export const CONSENT_VERSION = "booking-v1";

export const OPT_IN_NOTICE =
  "You asked to receive our offers by email. If this was a mistake, reply and we will remove you.";

export type Segment = "weddings" | "corporate" | "general";

export const segmentFor = (eventType: string): Segment => {
  if (eventType === "Wedding & Ceremony") return "weddings";
  if (eventType === "Team Building & Retreat") return "corporate";
  return "general";
};

export const contactProperties = (enquiry: Enquiry, now: Date): Record<string, string> => {
  const eventDate = enquiry.eventType === "Accommodation" ? enquiry.checkInDate : enquiry.preferredDate;
  return {
    ...(enquiry.eventType && { event_type: enquiry.eventType }),
    ...(eventDate && { event_date: eventDate }),
    consent_at: now.toISOString(),
    consent_version: CONSENT_VERSION,
  };
};
