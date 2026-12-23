import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { ArchImage } from "./ArchImage";
import { SeasonHeroEffects } from "@/components/seasons/SeasonHeroEffects";

interface ArchHeroProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image: StaticImageData;
  imageAlt: string;
  /** Buttons, stacked full width on mobile. */
  actions?: ReactNode;
  /** Show seasonal canvas effects behind the content. */
  seasonal?: boolean;
}

export function ArchHero({ eyebrow, title, text, image, imageAlt, actions, seasonal = false }: ArchHeroProps) {
  return (
    <section className="relative bg-cream pb-12 pt-33 md:pb-20 md:pt-45">
      {seasonal && <SeasonHeroEffects />}
      <div className="container mx-auto grid items-center gap-8 px-5 md:px-8 xl:px-24 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4 md:gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-text md:text-sm">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight text-forest md:text-5xl md:leading-none lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{text}</p>
          {actions && (
            <div className="mt-2 flex flex-col gap-3 sm:flex-row *:w-full sm:*:w-auto">
              {actions}
            </div>
          )}
        </div>
        <ArchImage
          src={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 480px, (min-width: 768px) 60vw, 100vw"
          preload
          keyline
          className="order-first mx-auto w-full max-w-md lg:order-last lg:ml-auto lg:mr-0 lg:max-w-120"
          aspectClassName="aspect-5/6 md:aspect-23/30"
        />
      </div>
    </section>
  );
}
