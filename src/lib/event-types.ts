export const eventTypes = [
  "Wedding & Ceremony",
  "Picnic & Day Out",
  "Accommodation",
  "Team Building & Retreat",
  "Photoshoot & Filming",
  "Other",
] as const;

export type EventType = (typeof eventTypes)[number];

// Maps the ?type= value on /book to a form option.
export const eventTypeBySlug: Record<string, EventType> = {
  weddings: "Wedding & Ceremony",
  picnics: "Picnic & Day Out",
  accommodation: "Accommodation",
  "team-building": "Team Building & Retreat",
  photoshoots: "Photoshoot & Filming",
  other: "Other",
};

export type EventTypeSlug = keyof typeof eventTypeBySlug;

export const bookHref = (slug?: EventTypeSlug) =>
  slug ? `/book?type=${slug}` : "/book";
