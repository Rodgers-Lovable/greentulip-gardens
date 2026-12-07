import Image, { type StaticImageData } from "next/image";

interface FullBleedBandProps {
  src: StaticImageData;
  alt: string;
  eyebrow: string;
  line: string;
}

export function FullBleedBand({ src, alt, eyebrow, line }: FullBleedBandProps) {
  return (
    <section className="relative h-[360px] overflow-hidden md:h-[540px]">
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-forest-dark/90 via-forest-dark/40 via-50% to-transparent" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto px-5 pb-8 md:px-8 md:pb-16 xl:px-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-on-dark md:text-sm">
            {eyebrow}
          </p>
          <p className="max-w-2xl font-heading text-3xl leading-tight text-cream md:text-5xl md:leading-none">
            {line}
          </p>
        </div>
      </div>
    </section>
  );
}
