'use client'

import Link from 'next/link'
import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { bookHref } from '@/lib/event-types';
import heroImage from '@/assets/images/grounds1.jpeg';
import introImage from '@/assets/images/refreshment-bar.jpg';
import picnicImg1 from '@/assets/images/refreshment-bar.jpg';
import picnicImg2 from '@/assets/images/grounds.jpeg';
import picnicImg3 from '@/assets/images/river.jpg';
import picnicImg4 from '@/assets/images/image_3.jpg';
import { FAQItem } from '@/components/FAQItem';
import { Polaroid } from '@/components/media/Polaroid';
import { ArchHero } from '@/components/media/ArchHero';
import { KeylineImage } from '@/components/media/KeylineImage';
import Image from 'next/image';

const galleryImages = [
  { src: picnicImg1, alt: 'Refreshment bar with juice and fruit cups', caption: 'Refreshment bar' },
  { src: picnicImg2, alt: 'Terraced lawns with trimmed hedges', caption: 'Terraced lawns' },
  { src: picnicImg3, alt: 'Rocky stream running through the woods', caption: 'The stream' },
  { src: picnicImg4, alt: 'Hedge-lined garden with banana trees', caption: 'Hedged garden' },
];

const features = [
  'Scenic picnic spots',
  'Shaded seating areas',
  'Garden walking paths',
  'Children\'s play area',
  'Clean restroom facilities',
  'Parking included',
  'Bring your own food allowed',
  'Photography friendly',
];

const faqs = [
  {
    question: 'Can we bring our own food and drinks?',
    answer: 'Yes, you are welcome to bring your own food and drinks for your picnic. We also have options to arrange catering if you prefer.',
  },
  {
    question: 'Is there a minimum group size for picnics?',
    answer: 'No minimum! We welcome individuals, couples, families, and groups of all sizes for day visits and picnics.',
  },
  {
    question: 'Are there activities for children?',
    answer: 'Yes, we have designated play areas safe for children. The gardens also offer plenty of space for kids to explore and play.',
  },
  {
    question: 'What should we bring for a picnic?',
    answer: 'We recommend bringing a picnic blanket, food, drinks, sunscreen, and comfortable walking shoes. We provide seating areas and restrooms.',
  },
];

export default function Picnics() {
  return (
    <>

      <ArchHero
        eyebrow="Picnics"
        title="Picnics & Day Outs"
        text="A day on the lawns, under the trees and near the river. Families, birthday groups and friends are all welcome."
        image={heroImage}
        imageAlt="Formal garden bed with red-leaf plants inside trimmed hedges"
        actions={
          <>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("picnics")}>Check Availability</Link>
            </Button>
            <WhatsAppCta variant="forest-outline" />
          </>
        }
      />

      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl md:text-4xl text-forest mb-6">
                A Day Out in the Gardens
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Bring a blanket, your own food and drinks, and settle anywhere on the
                lawns. There are walking paths, shaded seating, a children's play area
                and clean toilets, with parking on site.
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <LuCheck className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <KeylineImage src={introImage} sizes="(min-width: 1024px) 50vw, 100vw" alt="Refreshment bar with juice and fruit cups on a red carpet" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Picnic Spaces Gallery</h2>
            <p className="text-muted-foreground">Lawns, hedged gardens and the river</p>
          </motion.div>
          <div className="flex flex-col gap-8 md:hidden">
            {galleryImages.map((image, index) => (
              <Polaroid
                key={image.alt}
                src={image.src}
                alt={image.alt}
                caption={image.caption}
                sizes="(min-width: 768px) 25vw, 90vw"
                tilt={index % 2 === 0 ? -2 : 2}
                className={index % 2 === 0 ? 'mr-6 sm:mr-12' : 'ml-6 sm:ml-12'}
              />
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="overflow-hidden rounded-md"
              >
                <Image
                  src={image.src}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  alt={image.alt}
                  className="w-full object-cover hover:scale-105 transition-transform duration-500 h-48 md:h-64"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Picnic FAQs</h2>
          </motion.div>
          <div className="bg-cream rounded-2xl p-6 md:p-8">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">Plan Your Day Out</h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Book your visit to GreenTulip Gardens today.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("picnics")}>Check Availability</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
