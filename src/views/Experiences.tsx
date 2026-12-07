'use client'

import Link from 'next/link'
import { useState } from "react";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  TreePine,
  Building,
  Users,
  Camera,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { QuoteModal } from "@/components/QuoteModal";

import heroImage from "@/assets/images/ceremony-tent-hedge.jpg";
import weddingsCardImage from "@/assets/images/ceremony-tent-palms.jpg";
import picnicsCardImage from "@/assets/images/refreshment-bar.jpg";
import accommodationCardImage from "@/assets/images/cottages-front-lawn.jpg";
import teamBuildingCardImage from "@/assets/images/handshake.jpg";
import photoshootsCardImage from "@/assets/images/tulip.jpg";
import experiencesData from "@/data/experiences.json";
import Image, { type StaticImageData } from 'next/image';

const cardImages: Record<string, StaticImageData> = {
  "/experiences/weddings": weddingsCardImage,
  "/experiences/picnics": picnicsCardImage,
  "/experiences/accommodation": accommodationCardImage,
  "/experiences/team-building": teamBuildingCardImage,
  "/experiences/photoshoots": photoshootsCardImage,
};

const cardImageAlts: Record<string, string> = {
  "/experiences/weddings": "Ceremony chairs under the palm trees",
  "/experiences/picnics": "Refreshment bar with juice and fruit cups on a red carpet",
  "/experiences/accommodation": "Row of cottages with a stepping-stone lawn",
  "/experiences/team-building": "Two people shaking hands",
  "/experiences/photoshoots": "Tulip gardens in bloom",
};

export default function Experiences() {
  const { experiences } = experiencesData;

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image src={heroImage} alt="" fill sizes="100vw" className="object-cover object-center" preload />
          <div className="absolute inset-0 bg-forest-dark/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              What We Offer
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Our Experiences
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              From dream weddings to peaceful retreats, discover the perfect
              experience for your next celebration at GreenTulip Gardens
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experiences List */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="space-y-16">
            {experiences.map((experience, index) => (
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
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center">
                      {/* {<experience.icon className="h-6 w-6 text-forest" />} */}
                    </div>
                    <span className="text-gold-text text-sm font-medium">
                      {experience.capacity}
                    </span>
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">
                    {experience.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {experience.description}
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
                  <div className="flex gap-4">
                    <Button variant="gold" asChild>
                      <Link href={experience.href}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="forest-outline"
                      onClick={() => setIsQuoteModalOpen(true)}
                    >
                      Request Quote
                    </Button>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="bg-secondary rounded-2xl aspect-[4/3] overflow-hidden">
                    <Image
                      src={cardImages[experience.href] ?? heroImage}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      alt={cardImageAlts[experience.href] ?? experience.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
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
              Contact us today to discuss your requirements and receive a
              personalized quote for your event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild>
                <Link href="/book">Book Now</Link>
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                onClick={() => setIsQuoteModalOpen(true)}
              >
                Request a Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
