import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface CollagePhoto {
  src: StaticImageData;
  alt: string;
}

interface PhotoCollageProps {
  large: CollagePhoto;
  wide: CollagePhoto;
  detail: CollagePhoto;
  className?: string;
}

export function PhotoCollage({ large, wide, detail, className }: PhotoCollageProps) {
  return (
    <div className={cn("relative mx-auto aspect-[4/5] w-full max-w-xl md:aspect-square", className)}>
      <div className="absolute left-0 top-0 h-[84%] w-[78%] overflow-hidden rounded-md md:top-[6.7%] md:h-[86.7%] md:w-[63.3%]">
        <Image
          src={large.src}
          alt={large.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 80vw"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-0 right-0 aspect-[6/5] w-[58%] overflow-hidden rounded-md border-4 border-cream shadow-large md:w-1/2 md:border-8">
        <Image
          src={wide.src}
          alt={wide.alt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 30vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="absolute right-[6.7%] top-0 hidden aspect-square w-[31.7%] overflow-hidden rounded-full border-8 border-cream md:block">
        <Image
          src={detail.src}
          alt={detail.alt}
          fill
          sizes="190px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
