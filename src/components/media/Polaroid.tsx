import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface PolaroidProps {
  src: StaticImageData;
  alt: string;
  caption: string;
  sizes: string;
  /** Static tilt in degrees, keep within about 2. */
  tilt?: number;
  className?: string;
}

export function Polaroid({ src, alt, caption, sizes, tilt = -2, className }: PolaroidProps) {
  return (
    <figure
      style={{ transform: `rotate(${tilt}deg)` }}
      className={cn("bg-white p-3 pb-5 shadow-large", className)}
    >
      <div className="relative aspect-[23/20] overflow-hidden">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <figcaption className="mt-3 font-handwriting text-2xl text-forest">{caption}</figcaption>
    </figure>
  );
}
