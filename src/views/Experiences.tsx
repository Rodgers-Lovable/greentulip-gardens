'use client'

import Link from 'next/link'

import { motion } from "framer-motion";
import { LuArrowRight } from 'react-icons/lu';

import { Button } from "@/components/ui/button";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { bookHref, type EventTypeSlug } from "@/lib/event-types";

import { ArchImage } from "@/components/media/ArchImage";
import { ExperienceCard } from "@/components/media/ExperienceCard";
import { KeylineImage } from "@/components/media/KeylineImage";
import { PageHeader } from "@/components/media/PageHeader";
import { SwipeStrip } from "@/components/media/SwipeStrip";
import { experienceImages } from "@/data/experienceImages";
import experiencesData from "@/data/experiences.json";

export default function Experiences() {
  const { experiences } = experiencesData;

  return (
    <>

      <PageHeader
        eyebrow="What We Offer"
        title="Our Experiences"
        text="Weddings, day outs, cottage stays, corporate events and shoots, all in one garden in Nkubu."
      />

      {/* Experience cards */}
      <section className="bg-cream pb-12 pt-4 md:pb-16">
        <div className="container mx-auto px-5 md:px-8 xl:px-24">
          <SwipeStrip label="Experiences" gridClassName="md:grid-cols-3 lg:grid-cols-5">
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

      {/* Experiences List */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="space-y-16">
            {experiences.map((experience, index) => {
              const image = experienceImages[experience.href];
              return (
              <motion.div
                key={experience.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="block text-gold-text text-sm font-medium mb-3">
                    {experience.capacity}
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">
                    {experience.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {experience.blurb}
                  </p>
                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {experience.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="gold" asChild>
                      <Link href={experience.href}>
                        Learn More
                        <LuArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="forest-outline" asChild>
                      <Link href={bookHref(experience.href.split("/").pop() as EventTypeSlug)}>
                        Check Availability
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  {image &&
                    (index % 2 === 0 ? (
                      <ArchImage
                        src={image.src}
                        alt={image.alt}
                        sizes="(min-width: 1024px) 400px, 100vw"
                        keyline
                        className="mx-auto w-full max-w-sm"
                        aspectClassName="aspect-[4/5]"
                      />
                    ) : (
                      <KeylineImage
                        src={image.src}
                        alt={image.alt}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                    ))}
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-6">
              Ready to Plan Your Experience?
            </h2>
            <p className="text-cream/80 text-lg mb-8">
              Tell us what you have in mind and we'll reply within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild>
                <Link href={bookHref()}>Check Availability</Link>
              </Button>
              <WhatsAppCta />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
