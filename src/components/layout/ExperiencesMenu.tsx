'use client'

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { bookHref } from "@/lib/event-types";
import { experienceMenu, noPackagesNote } from "@/lib/experience-menu";

const CLOSE_DELAY_MS = 200;
const PANEL_ID = "experiences-panel";

export function ExperiencesMenu({ active }: { active: boolean }) {
  const pathname = usePathname();
  // Open only on the page where it was opened, so it closes on navigation.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [everOpened, setEverOpened] = useState(false);
  const [activeSlug, setActiveSlug] = useState(experienceMenu[0]?.slug);
  const open = openPath === pathname;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLButtonElement>(null);
  const skipFocusOpen = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(() => {
    clearTimeout(closeTimer.current);
    setEverOpened(true);
    setOpenPath(pathname);
  }, [pathname]);
  const hide = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpenPath(null);
  }, []);
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenPath(null), CLOSE_DELAY_MS);
  };

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) hide();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, hide]);

  const current = experienceMenu.find((e) => e.slug === activeSlug) ?? experienceMenu[0];

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          hide();
          skipFocusOpen.current = true;
          chevronRef.current?.focus();
          skipFocusOpen.current = false;
        }
      }}
    >
      <div className="flex items-center">
        <Link
          href="/experiences"
          className={cn(
            "text-sm font-medium transition-colors duration-300 hover:text-gold-text",
            active ? "text-gold-text" : "text-foreground"
          )}
        >
          Experiences
        </Link>
        <button
          ref={chevronRef}
          type="button"
          aria-label="Show experiences"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          onClick={() => (open ? hide() : show())}
          onFocus={(e) => !skipFocusOpen.current && e.currentTarget.matches(":focus-visible") && show()}
          className="ml-0.5 rounded-sm p-1.5 text-foreground transition-colors hover:text-gold-text focus-visible:outline-2 focus-visible:outline-forest"
        >
          <LuChevronDown
            aria-hidden="true"
            className={cn("size-4 transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")}
          />
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-full">
        <div
          className={cn("container mx-auto px-4 pt-3 md:px-8", open && "pointer-events-auto")}
        >
          <div
            id={PANEL_ID}
            tabIndex={-1}
            className={cn(
              "mx-auto grid max-w-5xl grid-cols-9 gap-10 rounded-2xl bg-forest p-8 ring-1 ring-gold/30 text-cream shadow-large outline-hidden",
              "transition-all duration-200 motion-reduce:transition-none",
              open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
            )}
          >
            <div className="col-span-4 flex flex-col">
              <ul>
                {experienceMenu.map((experience) => (
                  <li
                    key={experience.slug}
                    onMouseEnter={() => setActiveSlug(experience.slug)}
                    onFocus={() => setActiveSlug(experience.slug)}
                    className={cn(
                      "border-l-2 py-2 pl-4 transition-colors motion-reduce:transition-none",
                      experience.slug === current?.slug ? "border-gold-on-dark" : "border-transparent"
                    )}
                  >
                    <Link
                      href={experience.href}
                      className="font-heading text-lg text-cream hover:text-gold-on-dark focus-visible:outline-2 focus-visible:outline-gold-on-dark"
                    >
                      {experience.title}
                    </Link>
                    {experience.packages.length > 0 ? (
                      <ul className="mt-0.5">
                        {experience.packages.map((pkg) => (
                          <li key={pkg.id}>
                            <Link
                              href={`/packages#${pkg.id}`}
                              className="inline-block py-0.5 text-sm text-gold-on-dark hover:underline focus-visible:outline-2 focus-visible:outline-gold-on-dark"
                            >
                              {pkg.name} · {pkg.capacity}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-0.5 py-0.5 text-sm text-cream/80">{noPackagesNote}</p>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-6 border-t border-cream/15 pt-4 pl-4 text-sm font-medium">
                <Link href="/experiences" className="flex items-center gap-1.5 text-gold-on-dark hover:underline focus-visible:outline-2 focus-visible:outline-gold-on-dark">
                  All experiences <LuArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/packages" className="flex items-center gap-1.5 text-gold-on-dark hover:underline focus-visible:outline-2 focus-visible:outline-gold-on-dark">
                  All packages <LuArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-5 ml-auto w-full max-w-lg">
              <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-forest-dark">
                {everOpened &&
                  experienceMenu.map((experience) =>
                    experience.image ? (
                      <Image
                        key={experience.slug}
                        src={experience.image.src}
                        alt={experience.slug === current?.slug ? experience.image.alt : ""}
                        aria-hidden={experience.slug !== current?.slug}
                        fill
                        sizes="40vw"
                        className={cn(
                          "object-cover transition-opacity duration-300 motion-reduce:transition-none",
                          experience.slug === current?.slug ? "opacity-100" : "opacity-0"
                        )}
                      />
                    ) : null
                  )}
              </div>
              {current && (
                <div className="mt-4 flex items-start justify-between gap-4">
                  <p className="min-h-12 text-sm leading-relaxed text-cream/90">{current.blurb}</p>
                  <Button variant="gold" size="sm" className="shrink-0" asChild>
                    <Link href={bookHref(current.slug)}>Check Availability</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
