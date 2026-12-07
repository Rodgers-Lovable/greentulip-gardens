import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SwipeStripProps {
  label: string;
  children: ReactNode;
  /** Grid classes used from md up. */
  gridClassName?: string;
  className?: string;
}

export function SwipeStrip({ label, children, gridClassName, className }: SwipeStripProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "[&>*]:shrink-0 [&>*]:basis-4/5 [&>*]:snap-start",
        "md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:[&>*]:basis-auto",
        gridClassName,
        className
      )}
    >
      {children}
    </div>
  );
}
