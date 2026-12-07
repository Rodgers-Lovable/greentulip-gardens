'use client'

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LuMenu, LuX, LuPhone } from 'react-icons/lu';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import companyLogo from "@/assets/logo.png";
import companyData from "../../data/company.json";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experiences", href: "/experiences" },
  { name: "Packages", href: "/packages" },
  { name: "Gallery", href: "/gallery" },
  { name: "Location", href: "/location" },
  { name: "FAQs", href: "/faqs" },
];

const subscribeToScroll = (callback: () => void) => {
  window.addEventListener("scroll", callback);
  return () => window.removeEventListener("scroll", callback);
};
const getIsScrolled = () => window.scrollY > 20;
const getServerIsScrolled = () => false;

export function Header() {
  const { company } = companyData;
  const pathname = usePathname();

  const isScrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, getServerIsScrolled);
  // Menu counts as open only on the page where it was opened, so it closes on navigation.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const isMobileMenuOpen = menuOpenPath === pathname;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-cream/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <nav className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" aria-hidden="true" tabIndex={-1}>
            <Image src={companyLogo} width={110} alt="" className="h-auto" />
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <span
              className={cn(
                "font-heading text-2xl font-semibold transition-colors duration-300",
                isScrolled ? "text-forest" : "text-cream"
              )}
            >
              {company.firstName}
            </span>
            <span
              className={cn(
                "hidden sm:inline lg:hidden xl:inline font-heading text-lg transition-colors duration-300",
                isScrolled ? "text-forest-light" : "text-cream/80"
              )}
            >
              {company.lastName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-300",
                  isScrolled ? "hover:text-gold-text" : "hover:text-gold",
                  pathname === item.href
                    ? isScrolled
                      ? "text-gold-text"
                      : "text-gold"
                    : isScrolled
                    ? "text-foreground"
                    : "text-cream/90"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <a
              href={`tel:${company.contact.phone}`}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors",
                isScrolled
                  ? "text-forest hover:text-gold-text"
                  : "text-cream hover:text-gold"
              )}
            >
              <LuPhone className="h-4 w-4" />
              <span className="hidden xl:inline">{company.contact.phone}</span>
            </a>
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
              <LuX className={cn("h-6 w-6", isScrolled ? "text-forest" : "text-cream")} />
            ) : (
              <LuMenu className={cn("h-6 w-6", isScrolled ? "text-forest" : "text-cream")} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        inert={!isMobileMenuOpen}
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-cream shadow-large transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container mx-auto px-4 py-6 space-y-4">
          {navigation.map((item) => (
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
          ))}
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
