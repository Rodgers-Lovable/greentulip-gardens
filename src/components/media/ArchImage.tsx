import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface ArchImageProps {
  src: StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
  keyline?: boolean;
  /** Width and position of the whole frame. */
  className?: string;
  /** Aspect ratio of the arch itself. */
  aspectClassName?: string;
}

export function ArchImage({
  src,
  alt,
  sizes,
  preload = false,
  keyline = false,
  className,
  aspectClassName = "aspect-[3/4]",
}: ArchImageProps) {
  return (
    <div className={cn("relative", keyline && "md:pb-7 md:pr-7", className)}>
      {keyline && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-7 right-0 top-7 hidden rounded-t-full border-[1.5px] border-gold md:block"
        />
      )}
      <div className={cn("relative overflow-hidden rounded-t-full", aspectClassName)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      </div>
    </div>
  );
}
