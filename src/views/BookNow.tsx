import { LuPhone, LuMail, LuClock, LuMapPin } from 'react-icons/lu';
import { FaWhatsapp } from "react-icons/fa";
import { PageHeader } from "@/components/media/PageHeader";
import { Reveal } from "@/components/Reveal";
import { BookingForm } from "@/components/BookingForm";
import { GoogleReviewCta } from "@/components/GoogleReviewCta";
import { Button } from "@/components/ui/button";
import { reviewsEnabled } from "@/config/reviews";
import { umamiEvents } from "@/config/umami";
import companyData from "@/data/company.json";
import type { EventType } from "@/lib/event-types";
import { whatsappUrl } from "@/lib/whatsapp";

export default function BookNow({
  initialEventType = "",
  offersEnabled = false,
}: {
  initialEventType?: EventType | "";
  offersEnabled?: boolean;
}) {
  const { company } = companyData;

  return (
    <>
      <PageHeader
        eyebrow="Start Planning"
        title="Book With Us"
        text="Fill in the form below and we'll reply within 24 hours."
      />

      {/* Booking Form Section */}
      <section className="section-padding pt-4 md:pt-6 lg:pt-8 px-3 sm:px-4 bg-cream">
        <div className="container mx-auto max-w-6xl px-0 sm:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <Reveal className="lg:col-span-2">
              <BookingForm initialEventType={initialEventType} offersEnabled={offersEnabled} />
            </Reveal>

            {/* Contact Info Sidebar */}
            <Reveal delay={0.2} className="space-y-8">
              {/* Quick Contact */}
              <div className="bg-forest rounded-2xl p-5 sm:p-8 text-cream">
                <h3 className="font-heading text-xl mb-6">Quick Contact</h3>
                <ul className="space-y-5">
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                      <LuPhone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-cream/70 text-sm">Call Us</p>
                      <a
                        href={`tel:${company.contact.phone}`}
                        className="hover:text-gold-on-dark transition-colors"
                        data-umami-event={umamiEvents.PHONE_CLICK}
 data-umami-event-contact_type="phone"
                      >
                        <p className="font-medium">{company.contact.phone}</p>
                      </a>
                    </div>
                  </li>
                  <li>
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 hover:text-gold-on-dark transition-colors"
                      data-umami-event={umamiEvents.WHATSAPP_CLICK}
 data-umami-event-contact_type="whatsapp"
                    >
                      <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                        <FaWhatsapp className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-cream/70 text-sm">WhatsApp</p>
                        <p className="font-medium">{company.contact.phone}</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${company.contact.email}`}
                      className="flex items-center gap-4 hover:text-gold-on-dark transition-colors"
                      data-umami-event={umamiEvents.EMAIL_CLICK}
 data-umami-event-contact_type="email"
                    >
                      <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                        <LuMail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-cream/70 text-sm">Email</p>
                        <p className="font-medium text-sm">
                          info@greentulip.co.ke
                        </p>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Operating Hours */}
              <div className="bg-secondary rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <LuClock className="h-5 w-5 text-gold-text" />
                  <h3 className="font-heading text-xl text-forest">
                    Operating Hours
                  </h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Daily</span>
                    <span className="text-forest font-medium">
                      7:00 AM - 10:00 PM
                    </span>
                  </li>
                  <br />
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Events</span>
                    <span className="text-forest font-medium">
                      By Appointment
                    </span>
                  </li>
                </ul>
              </div>

              {/* Location */}
              <div className="bg-secondary rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <LuMapPin className="h-5 w-5 text-gold-text" />
                  <h3 className="font-heading text-xl text-forest">Location</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  {company.name}
                  <br />
                  {company.address.town}, {company.address.city}
                  <br />
                  {company.address.country}
                </p>
                <Button variant="forest-outline" size="sm" asChild>
                  <a
                    href={company.address.location}
                    target="_blank"
                    data-umami-event={umamiEvents.DIRECTIONS_CLICK}
 data-umami-event-contact_type="directions"
                  >
                    Get Directions
                  </a>
                </Button>
              </div>

              {/* Response Time */}
              <div className="bg-gold/10 border border-gold/30 rounded-2xl p-6 text-center">
                <p className="text-forest font-medium">
                  We typically respond to enquiries within{" "}
                  <span className="text-gold-text font-semibold">24 hours</span>
                </p>
              </div>

              {reviewsEnabled && (
                <div className="bg-gold/10 border border-gold/30 rounded-2xl p-6 text-center">
                  <h3 className="font-heading text-xl text-forest mb-2">Visited us before?</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    We welcome an honest review from every guest.
                  </p>
                  <GoogleReviewCta size="sm">Tell us about your visit</GoogleReviewCta>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
