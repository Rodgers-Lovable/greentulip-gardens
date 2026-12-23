import type { SeasonWindow } from "@/lib/seasons";

export interface SeasonContent extends SeasonWindow {
  label: string;
  poster: {
    heading: (years: { ending: number; next: number }) => string;
    body: (years: { ending: number; next: number }) => string;
    cta: string;
  };
}

export const seasons: SeasonContent[] = [
  {
    id: "christmas",
    label: "Christmas",
    enabled: true,
    start: { month: 12, day: 20 },
    end: { month: 12, day: 26 },
    leadDays: 7,
    priority: 10,
    poster: {
      heading: () => "Merry Christmas from GreenTulip Gardens",
      body: () =>
        "Wishing you a joyful season with the people you love. See you in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "newyear",
    label: "New Year",
    enabled: true,
    start: { month: 12, day: 31 },
    end: { month: 1, day: 2 },
    leadDays: 7,
    priority: 20,
    poster: {
      heading: ({ next }) => `Happy New Year ${next}`,
      body: ({ ending }) =>
        `Thank you for spending ${ending} with us. Here's to more green days ahead.`,
      cta: "Plan a visit",
    },
  },
];

export const posterHref = "/book";
