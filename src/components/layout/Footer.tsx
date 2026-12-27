import Link from "next/link";
import Image from "next/image";
import {
  LuMapPin,
  LuPhone,
  LuMail,
  LuClock,
  LuFacebook,
  LuInstagram,
} from "react-icons/lu";
import { FaGoogle } from "react-icons/fa";
import companyLogo from "@/assets/logo-trimmed.png";
import { REVIEW_PATH, reviewsEnabled } from "@/config/reviews";
import { umamiEvents } from "@/config/umami";
import { formatPhone } from "@/lib/phone";
import companyData from "@/data/company.json";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Experiences", href: "/experiences" },
  { name: "Packages", href: "/packages" },
  { name: "Gallery", href: "/gallery" },
  { name: "Check Availability", href: "/book" },
];

const experiences = [
  { name: "Weddings & Ceremonies", href: "/experiences/weddings" },
  { name: "Picnics & Day Outs", href: "/experiences/picnics" },
  { name: "Accommodation", href: "/experiences/accommodation" },
  { name: "Team Building", href: "/experiences/team-building" },
  { name: "Photoshoots", href: "/experiences/photoshoots" },
];

const legal = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "FAQs", href: "/faqs" },
];

const developerMessage =
  "Hi, I came across GreenTulip Gardens and I'm interested in web development services too. Could you please provide more information? Thank you!";

export function Footer() {
  const { company, developer } = companyData;

  return (
    <footer className="bg-forest text-cream">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              <Link
                href="/"
                tabIndex={-1}
                aria-hidden="true"
                className="size-20 shrink-0 rounded-xl bg-cream p-2"
              >
                <Image
                  src={companyLogo}
                  alt=""
                  className="size-full object-contain"
                />
              </Link>
              <div>
                <h3 className="font-heading text-2xl font-semibold">
                  <Link href="/">{company.name}</Link>
                </h3>
                <p className="text-cream/70 mt-1">{company.address.full}</p>
              </div>
            </div>
            <p className="text-cream/80 text-sm leading-relaxed">
              A riverside garden venue with eight cottages in Nkubu, Meru
              County. We host weddings, picnics, corporate events and
              photoshoots.
            </p>
            <div className="flex gap-4">
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-cream/10 rounded-full hover:bg-gold hover:text-forest-dark transition-colors"
                aria-label="Facebook"
              >
                <LuFacebook className="h-5 w-5" />
              </a>
              <a
                href={company.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-cream/10 rounded-full hover:bg-gold hover:text-forest-dark transition-colors"
                aria-label="Instagram"
              >
                <LuInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-gold-on-dark transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Experiences
            </h4>
            <ul className="space-y-3">
              {experiences.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-gold-on-dark transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <LuMapPin className="h-5 w-5 text-gold-on-dark shrink-0 mt-0.5" />
                <span className="text-cream/80 text-sm">
                  {company.name}
                  <br />
                  {company.address.town}, {company.address.city}
                  <br />
                  {company.address.country}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <LuPhone className="h-5 w-5 text-gold-on-dark shrink-0 mt-0.5" />
                <div className="flex min-w-0 flex-col gap-1">
                  {[company.contact.phone, company.contact.phone1].map(
                    (phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="text-cream/80 hover:text-gold-on-dark transition-colors text-sm"
                      >
                        {formatPhone(phone)}
                      </a>
                    ),
                  )}
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-center gap-3 text-cream/80 hover:text-gold-on-dark transition-colors text-sm"
                >
                  <LuMail className="h-5 w-5 text-gold-on-dark shrink-0" />
                  <span className="min-w-0 break-all">
                    {company.contact.email}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <LuClock className="h-5 w-5 text-gold-on-dark shrink-0 mt-0.5" />
                <span className="text-cream/80 text-sm">
                  Open daily, 7:00 AM - 10:00 PM
                  <br />
                  Events: By Appointment
                </span>
              </li>
              {reviewsEnabled && (
                <li>
                  <a
                    href={REVIEW_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event={umamiEvents.REVIEW_CLICK}
                    className="flex items-center gap-3 text-cream/80 hover:text-gold-on-dark transition-colors text-sm"
                  >
                    <FaGoogle
                      aria-hidden="true"
                      className="h-5 w-5 text-gold-on-dark shrink-0"
                    />
                    Leave us a Google review
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 py-4 pr-20 md:px-24 lg:pl-8 2xl:pr-8">
          <div className="flex flex-col lg:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-cream/70 text-xs">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-x-6">
              {legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="py-1 text-cream/70 hover:text-gold-on-dark transition-colors text-xs"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <p className="text-cream/70 text-xs">
              Developed & Maintained by{" "}
              <a
                className="underline text-secondary"
                href={`https://wa.me/${developer.contact.phone}?text=${encodeURIComponent(developerMessage)}`}
              >
                {developer.lastName}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
