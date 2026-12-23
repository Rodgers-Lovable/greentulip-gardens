'use client'

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LuMenu, LuX, LuPhone, LuChevronDown } from 'react-icons/lu';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import companyLogo from "@/assets/logo-trimmed.png";
import { TopBar } from "./TopBar";
import { ExperiencesMenu } from "./ExperiencesMenu";
import { FairyLights } from "@/components/seasons/FairyLights";
import { HeaderTrim } from "@/components/seasons/HeaderTrim";
import { experienceMenu, noPackagesNote } from "@/lib/experience-menu";
import companyData from "../../data/company.json";

const navigation: { name: string; href: string; menu?: boolean }[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experiences", href: "/experiences", menu: true },
  { name: "Gallery", href: "/gallery" },
  { name: "Location", href: "/location" },
  { name: "FAQs", href: "/faqs" },
];

export function Header() {
  const { company } = companyData;
  const pathname = usePathname();

  // Menu counts as open only on the page where it was opened, so it closes on navigation.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const isMobileMenuOpen = menuOpenPath === pathname;
  const [mobileExpPath, setMobileExpPath] = useState<string | null>(null);
  const isMobileExpOpen = mobileExpPath === pathname;
  const experiencesActive = pathname.startsWith("/experiences");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md shadow-soft"
    >
      <TopBar />
      <nav className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0 py-1">
            <Image
              src={companyLogo}
              alt="GreenTulip Gardens home"
              priority
              className="h-11 w-auto md:h-14"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navigation.map((item) =>
              item.menu ? (
                <ExperiencesMenu key={item.name} active={experiencesActive} />
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-300 hover:text-gold-text",
                    pathname === item.href ? "text-gold-text" : "text-foreground"
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <Button variant="gold" size="default" asChild>
              <Link href="/book">Check Availability</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMenuOpenPath(isMobileMenuOpen ? null : pathname)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <LuX className="h-6 w-6 text-forest" />
            ) : (
              <LuMenu className="h-6 w-6 text-forest" />
            )}
          </button>
        </div>
      </nav>
      <FairyLights />
      <HeaderTrim />

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        inert={!isMobileMenuOpen}
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-cream shadow-large transition-all duration-300 overflow-y-auto",
          isMobileMenuOpen ? "max-h-[calc(100dvh-6.25rem)] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container mx-auto px-4 py-6 space-y-4">
          {navigation.map((item) =>
            item.menu ? (
              <div key={item.name} className="border-b border-sage/30">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className={cn(
                      "block flex-1 py-3 text-lg font-medium transition-colors",
                      experiencesActive ? "text-gold-text" : "text-forest hover:text-gold-text"
                    )}
                  >
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    aria-label="Show experiences"
                    aria-expanded={isMobileExpOpen}
                    aria-controls="mobile-experiences"
                    onClick={() => setMobileExpPath(isMobileExpOpen ? null : pathname)}
                    className="p-3 text-forest"
                  >
                    <LuChevronDown
                      aria-hidden="true"
                      className={cn("size-5 transition-transform duration-200 motion-reduce:transition-none", isMobileExpOpen && "rotate-180")}
                    />
                  </button>
                </div>
                <div id="mobile-experiences" hidden={!isMobileExpOpen} className="space-y-3 pb-4 pl-2">
                  {experienceMenu.map((experience) => (
                    <div key={experience.slug}>
                      <Link href={experience.href} className="block py-1.5 font-medium text-forest hover:text-gold-text">
                        {experience.title}
                      </Link>
                      {experience.packages.length > 0 ? (
                        experience.packages.map((pkg) => (
                          <Link
                            key={pkg.id}
                            href={`/packages#${pkg.id}`}
                            className="block py-1.5 pl-4 text-sm text-gold-text hover:underline"
                          >
                            {pkg.name} · {pkg.capacity}
                          </Link>
                        ))
                      ) : (
                        <p className="py-1.5 pl-4 text-sm text-muted-foreground">{noPackagesNote}</p>
                      )}
                    </div>
                  ))}
                  <div className="flex gap-6 pt-2 text-sm font-medium">
                    <Link href="/experiences" className="py-1.5 text-forest underline-offset-4 hover:underline">
                      All experiences
                    </Link>
                    <Link href="/packages" className="py-1.5 text-forest underline-offset-4 hover:underline">
                      All packages
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "block py-3 text-lg font-medium border-b border-sage/30 transition-colors",
                  pathname === item.href
                    ? "text-gold-text"
                    : "text-forest hover:text-gold-text"
                )}
              >
                {item.name}
              </Link>
            )
          )}
          <div className="pt-4 space-y-3">
            <a
              href={`tel:${company.contact.phone}`}
              className="flex items-center gap-2 text-forest font-medium"
            >
              <LuPhone className="h-5 w-5" />
              {company.contact.phone}
            </a>
            <Button variant="gold" size="lg" className="w-full" asChild>
              <Link href="/book">Check Availability</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
