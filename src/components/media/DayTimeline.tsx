import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

export interface TimelineStep {
  label: string;
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
}

interface DayTimelineProps {
  steps: TimelineStep[];
}

export function DayTimeline({ steps }: DayTimelineProps) {
  return (
    <ol className="ml-2 border-l-2 border-border md:ml-40">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.label} className={cn("relative pl-6 md:pl-10", !isLast && "pb-10 md:pb-8")}>
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[9px] top-0.5 size-4 rounded-full border-[3px] border-cream md:top-1/2 md:-translate-y-1/2",
                isLast ? "bg-gold" : "bg-forest"
              )}
            />
            <div className="md:flex md:items-center md:gap-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-text md:absolute md:right-full md:top-1/2 md:mb-0 md:mr-12 md:w-32 md:-translate-y-1/2 md:text-right md:text-[13px] md:leading-4">
                {step.label}
              </p>
              <div className="relative mb-4 aspect-[5/3] overflow-hidden rounded-md md:mb-0 md:h-44 md:w-72 md:shrink-0 md:aspect-auto">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 768px) 288px, calc(100vw - 64px)"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-forest md:text-2xl">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
