import { getEasterWindow, getWindowAround, type MonthDay, type SeasonWindow } from "@/lib/seasons";

export interface SeasonContent extends SeasonWindow {
  label: string;
  poster: {
    heading: (years: { ending: number; next: number }) => string;
    body: (years: { ending: number; next: number }) => string;
    cta: string;
  };
}

// Estimated Eid dates. Update each year once the date is officially announced.
const eidFitr: Record<number, MonthDay> = {
  2027: { month: 3, day: 10 },
  2028: { month: 2, day: 27 },
}
const eidAdha: Record<number, MonthDay> = {
  2027: { month: 5, day: 17 },
  2028: { month: 5, day: 5 },
}

const eidPoster = {
  heading: () => "Eid Mubarak from GreenTulip Gardens",
  body: () => "Wishing you and your family peace and joy this Eid.",
  cta: "Plan a visit",
}

export const seasons: SeasonContent[] = [
  {
    id: "valentines",
    label: "Valentine's Day",
    enabled: true,
    start: { month: 2, day: 11 },
    end: { month: 2, day: 14 },
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Valentine's Day from GreenTulip Gardens",
      body: () =>
        "Love grows well outdoors. Bring someone special for a quiet afternoon in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "easter",
    label: "Easter",
    enabled: true,
    window: getEasterWindow,
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Easter from GreenTulip Gardens",
      body: () =>
        "Wishing you and your family a peaceful Easter. Come spend a quiet day in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "christmas",
    label: "Christmas",
    enabled: true,
    start: { month: 12, day: 22 },
    end: { month: 12, day: 26 },
    leadDays: 3,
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
    leadDays: 3,
    priority: 20,
    poster: {
      heading: ({ next }) => `Happy New Year ${next}`,
      body: ({ ending }) =>
        `Thank you for spending ${ending} with us. Here's to more green days ahead.`,
      cta: "Plan a visit",
    },
  },
  {
    id: "labourday",
    label: "Labour Day",
    enabled: true,
    start: { month: 4, day: 29 },
    end: { month: 5, day: 1 },
    leadDays: 3,
    priority: 5,
    poster: {
      heading: () => "Happy Labour Day from GreenTulip Gardens",
      body: () =>
        "Here's to everyone who keeps Kenya working. Take a well-earned rest in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "madaraka",
    label: "Madaraka Day",
    enabled: true,
    start: { month: 5, day: 30 },
    end: { month: 6, day: 1 },
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Madaraka Day from GreenTulip Gardens",
      body: () =>
        "Celebrating Kenya's self-rule with you. Enjoy the holiday in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "mazingira",
    label: "Mazingira Day",
    enabled: true,
    start: { month: 10, day: 8 },
    end: { month: 10, day: 10 },
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Mazingira Day from GreenTulip Gardens",
      body: () =>
        "Enjoy the holiday with the people you love. See you in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "mashujaa",
    label: "Mashujaa Day",
    enabled: true,
    start: { month: 10, day: 18 },
    end: { month: 10, day: 20 },
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Mashujaa Day from GreenTulip Gardens",
      body: () =>
        "Honouring Kenya's heroes today. Enjoy the holiday with the people you love.",
      cta: "Plan a visit",
    },
  },
  {
    id: "jamhuri",
    label: "Jamhuri Day",
    enabled: true,
    start: { month: 12, day: 10 },
    end: { month: 12, day: 12 },
    leadDays: 3,
    priority: 10,
    poster: {
      heading: () => "Happy Jamhuri Day from GreenTulip Gardens",
      body: () =>
        "Celebrating Kenya's independence with you. Enjoy the holiday in the garden.",
      cta: "Plan a visit",
    },
  },
  {
    id: "eidfitr",
    label: "Eid al-Fitr",
    enabled: true,
    window: (year) => getWindowAround(eidFitr[year], 1),
    leadDays: 3,
    priority: 12,
    poster: eidPoster,
  },
  {
    id: "eidadha",
    label: "Eid al-Adha",
    enabled: true,
    window: (year) => getWindowAround(eidAdha[year], 1),
    leadDays: 3,
    priority: 12,
    poster: eidPoster,
  },
];

export const posterHref = "/book";
