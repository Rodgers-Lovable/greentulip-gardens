import experiencesData from "@/data/experiences.json";
import { experienceImages } from "@/data/experienceImages";
import { packages } from "@/data/packages";
import type { EventTypeSlug } from "@/lib/event-types";

// Experiences for the header menus, each with the packages that share its event type.
export const experienceMenu = experiencesData.experiences.map((experience) => {
  const slug = (experience.href.split("/").pop() ?? "") as EventTypeSlug;
  return {
    slug,
    title: experience.title,
    href: experience.href,
    blurb: experience.blurb,
    image: experienceImages[experience.href],
    packages: packages
      .filter((pkg) => pkg.type === slug)
      .map(({ id, name, capacity }) => ({ id, name, capacity })),
  };
});

export const noPackagesNote = "8 cottages · rates on request";
