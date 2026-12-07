import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface KeylineImageProps {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  aspectClassName?: string;
}

export function KeylineImage({
  src,
  alt,
  sizes,
  className,
  aspectClassName = "aspect-[10/7]",
}: KeylineImageProps) {
  return (
    <div className={cn("relative pb-5 pr-5 md:pb-6 md:pr-6", className)}>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-5 right-0 top-5 rounded-sm border-[1.5px] border-gold md:left-6 md:top-6"
      />
      <div className={cn("relative overflow-hidden rounded-sm", aspectClassName)}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
