import type { StaticImageData } from "next/image";

import weddingsImage from "@/assets/images/ceremony-tent-palms.jpg";
import picnicsImage from "@/assets/images/refreshment-bar.jpg";
import accommodationImage from "@/assets/images/cottages-front-lawn.jpg";
import teamBuildingImage from "@/assets/images/lounge.jpeg";
import photoshootsImage from "@/assets/images/grounds1.jpeg";

interface ExperienceImage {
  src: StaticImageData;
  alt: string;
}

export const experienceImages: Record<string, ExperienceImage> = {
  "/experiences/weddings": {
    src: weddingsImage,
    alt: "Ceremony chairs under the palm trees",
  },
  "/experiences/picnics": {
    src: picnicsImage,
    alt: "Refreshment bar with juice and fruit cups on a red carpet",
  },
  "/experiences/accommodation": {
    src: accommodationImage,
    alt: "Row of cottages with a stepping-stone lawn",
  },
  "/experiences/team-building": {
    src: teamBuildingImage,
    alt: "Indoor dining room with stone walls and wooden chairs",
  },
  "/experiences/photoshoots": {
    src: photoshootsImage,
    alt: "Formal garden bed with red-leaf plants inside trimmed hedges",
  },
};
