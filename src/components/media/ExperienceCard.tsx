import Link from "next/link";
import { ArchImage } from "./ArchImage";
import { experienceImages } from "@/data/experienceImages";

interface ExperienceCardProps {
  href: string;
  title: string;
  blurb: string;
}

export function ExperienceCard({ href, title, blurb }: ExperienceCardProps) {
  const image = experienceImages[href];

  return (
    <Link href={href} className="group flex h-full flex-col gap-4">
      {image && (
        <ArchImage
          src={image.src}
          alt={image.alt}
          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 80vw"
          aspectClassName="aspect-[5/6] lg:aspect-[2/3]"
          className="[&_img]:transition-transform [&_img]:duration-500 [&_img]:group-hover:scale-105"
        />
      )}
      <h3 className="font-heading text-xl font-semibold text-forest transition-colors group-hover:text-gold-text lg:text-[22px] lg:leading-7">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{blurb}</p>
    </Link>
  );
}
