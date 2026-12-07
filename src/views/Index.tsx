'use client'

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { ArchHero } from "@/components/media/ArchHero";
import { ExperienceCard } from "@/components/media/ExperienceCard";
import { FullBleedBand } from "@/components/media/FullBleedBand";
import { PhotoCollage } from "@/components/media/PhotoCollage";
import { SwipeStrip } from "@/components/media/SwipeStrip";
import { bookHref } from "@/lib/event-types";
import heroImage from "@/assets/images/ceremony-tent-hedge.jpg";
import bandImage from "@/assets/images/driveway-terraced-garden.jpg";
import collageLarge from "@/assets/images/grounds2.jpeg";
import collageWide from "@/assets/images/river.jpg";
import collageDetail from "@/assets/images/tulip.jpg";
import companyData from "@/data/company.json";
import experiencesData from "@/data/experiences.json";

const { experiences } = experiencesData;

const testimonials = [
  {
    quote:
      "GreenTulip Gardens made our wedding day absolutely magical. The setting was breathtaking and the team was incredibly professional.",
    author: "Sarah & James",
    event: "Wedding Ceremony",
  },
  {
    quote:
      "Our corporate retreat was a huge success. The peaceful environment helped our team reconnect and recharge.",
    author: "Michael K.",
    event: "Team Building Event",
  },
  {
    quote:
      "The perfect backdrop for our photoshoot. The gardens are stunning and the staff went above and beyond.",
    author: "Diana M.",
    event: "Professional Photoshoot",
  },
];

export default function Index() {
  const { company } = companyData;

  return (
    <>
      <ArchHero
        eyebrow="Garden Venue in Meru, Kenya"
        title="A Riverside Garden Venue in Meru"
        text="GreenTulip Gardens is in Nkubu, Meru County. Lawns, hedged gardens and mature trees beside a river, for weddings, picnics, meetings and overnight stays."
        image={heroImage}
        imageAlt="Ceremony tent set up beside a clipped hedge"
        actions={
          <>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref()}>Check Availability</Link>
            </Button>
            <WhatsAppCta variant="forest-outline" />
          </>
        }
      />

      {/* Introduction Section */}
      <section className="bg-cream pb-16 pt-4 md:pb-24 lg:pb-32">
        <div className="container mx-auto grid items-center gap-12 px-5 md:px-8 xl:px-24 lg:grid-cols-2 lg:gap-20">
          <PhotoCollage
            large={{ src: collageLarge, alt: "Lawn path between clipped hedges" }}
            wide={{ src: collageWide, alt: "The river running past the property" }}
            detail={{ src: collageDetail, alt: "A pink garden flower" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-forest mb-6">
              Welcome to GreenTulip Gardens
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Over 5 acres of lawns, hedged gardens and tall trees, with a
              river along the property and plenty of birdsong. Host up to 500
              guests outdoors, stay overnight in one of eight cottages, or
              just come for the day.
            </p>
          </motion.div>
        </div>
      </section>

      <FullBleedBand
        src={bandImage}
        alt="Driveway beside the terraced garden"
        eyebrow="Nkubu, Meru County"
        line="Over 5 acres of lawns, hedges and trees, with a river along the edge."
      />

      {/* Experiences Section */}
      <section className="bg-secondary py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-5 md:px-8 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="text-gold-text font-semibold tracking-[0.18em] uppercase text-xs md:text-sm mb-3">
                What We Offer
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-forest">
                What You Can Do Here
              </h2>
            </div>
            <Link
              href="/experiences"
              className="font-semibold text-sm text-gold-text hover:text-forest transition-colors"
            >
              All experiences
            </Link>
          </motion.div>

          <SwipeStrip
            label="Experiences"
            gridClassName="md:grid-cols-3 lg:grid-cols-5"
          >
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience.title}
                href={experience.href}
                title={experience.title}
                blurb={experience.blurb}
              />
            ))}
          </SwipeStrip>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-forest py-24 md:py-32">
        <div className="container mx-auto px-5 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6">
              Planning an Event or a Stay?
            </h2>
            <p className="text-cream/80 text-lg mb-8">
              Tell us the date and how many guests. We reply within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link href={bookHref()}>Check Availability</Link>
              </Button>
              <WhatsAppCta />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold-text font-medium tracking-widest uppercase text-sm mb-3">
              Testimonials
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-forest">
              What Our Guests Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-secondary rounded-2xl p-8"
              >
                <div className="text-gold-text text-4xl font-heading mb-4">"</div>
                <p className="text-foreground mb-6 italic">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-semibold text-forest">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Preview */}
      <section className="section-padding bg-forest text-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold-on-dark font-medium tracking-widest uppercase text-sm mb-3">
                Find Us
              </p>
              <h2 className="font-heading text-3xl md:text-4xl text-cream mb-6">
                Find Us in Nkubu
              </h2>
              <p className="text-cream/80 text-lg mb-6">
                GreenTulip Gardens is in Nkubu, a short drive from Meru Town.
                There is parking on site for guests.
              </p>
              <Button variant="gold" size="lg" asChild>
                <a href={company.address.location} target="_blank" rel="noopener noreferrer">Get Directions</a>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-forest-light/30 rounded-2xl aspect-video overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.816866666446!2d37.63956147547471!3d-0.04890969995060542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18278ba0abdd1051%3A0x3b481d7a43899438!2sThe%20GreenTulip%20Gardens!5e0!3m2!1sen!2ske!4v1766129578159!5m2!1sen!2ske"
                className="block h-full w-full border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GreenTulip Gardens Location"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
