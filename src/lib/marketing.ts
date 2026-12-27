import type { Enquiry } from "./enquiry.ts";

// Guests are told and can opt out. Any change to this wording needs a new version.
export const OFFERS_OPT_OUT_LABEL = "Don't send me offers or event news by email.";
export const OFFERS_OPT_OUT_HELP =
  "Otherwise we'll email you a few times a year. You can unsubscribe at any time.";
export const OFFERS_NOTICE_VERSION = "booking-optout-v1";

export const OFFERS_EMAIL_NOTICE =
  "We may email you occasional offers and event news. If you would rather not get them, reply to this email and we will remove you.";

// "unknown" means the box was never sent: nobody is added or removed.
export type OffersChoice = "subscribe" | "opted_out" | "unknown";

export const offersChoice = ({ marketingOptOut }: Enquiry): OffersChoice => {
  if (marketingOptOut === undefined) return "unknown";
  return marketingOptOut ? "opted_out" : "subscribe";
};

const offersStatusText: Record<OffersChoice, string> = {
  subscribe: "Yes, did not opt out",
  opted_out: "No, opted out",
  unknown: "No",
};

export const offersStatus = (enquiry: Enquiry) => offersStatusText[offersChoice(enquiry)];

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
    consent_version: OFFERS_NOTICE_VERSION,
  };
};
