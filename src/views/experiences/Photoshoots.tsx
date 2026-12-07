'use client'

import Link from 'next/link'
import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { bookHref } from '@/lib/event-types';
import heroImage from '@/assets/images/tulip.jpg';
import introImage from '@/assets/images/driveway-terraced-garden.jpg';
import photoImg1 from '@/assets/images/image_6.jpg';
import photoImg2 from '@/assets/images/image_7.jpg';
import photoImg3 from '@/assets/images/grounds2.jpeg';
import photoImg4 from '@/assets/images/driveway-terraced-garden.jpg';
import { FAQItem } from '@/components/FAQItem';
import { ArchHero } from '@/components/media/ArchHero';
import { KeylineImage } from '@/components/media/KeylineImage';
import Image from 'next/image';

const galleryImages = [
  { src: photoImg1, alt: 'Terraced formal garden with red steps and trimmed hedges' },
  { src: photoImg2, alt: 'Red foliage beside golden hedges' },
  { src: photoImg3, alt: 'Curved lawn path between trimmed hedges' },
  { src: photoImg4, alt: 'Driveway beside a hedge and the terraced formal garden' },
];

const features = [
  'Diverse natural backdrops',
  'Golden hour lighting',
  'Changing rooms available',
  'Multiple scenic locations',
  'Vehicle access for equipment',
  'Power supply on-site',
  'Flexible scheduling',
  'All production sizes welcome',
];

const faqs = [
  {
    question: 'What types of photoshoots can be done here?',
    answer: 'Our venue suits portraits, engagement shoots, pre-wedding photography, fashion shoots, product photography, music videos, and film productions.',
  },
  {
    question: 'Can I bring a large production crew?',
    answer: 'Yes, we can accommodate productions of all sizes. For larger crews, please contact us to discuss logistics, parking, and power requirements.',
  },
  {
    question: 'Are there changing facilities available?',
    answer: 'Yes, we have changing rooms and prep areas available for models and talent. Please let us know your needs when booking.',
  },
  {
    question: 'What are the best times for photography here?',
    answer: 'The golden hours (early morning and late afternoon) offer beautiful lighting. We can help you plan your shoot for optimal natural light.',
  },
];

export default function Photoshoots() {
  return (
    <>

      <ArchHero
        eyebrow="Photoshoots"
        title="Photoshoots & Filming"
        text="Hedged gardens, open lawns, flower beds and a river, with vehicle access for your equipment."
        image={heroImage}
        imageAlt="Pink flower in a garden bed"
        actions={
          <>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("photoshoots")}>Check Availability</Link>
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
                Places to Shoot
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                The grounds have clipped hedges, terraced lawns, flower beds, tall trees
                and a river, so one location gives you several different looks. Early
                morning and late afternoon give the softest light. Tell us your crew size
                and schedule when you enquire.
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
              <KeylineImage src={introImage} sizes="(min-width: 1024px) 50vw, 100vw" alt="Driveway beside a hedge and the terraced formal garden" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Photography Locations</h2>
            <p className="text-muted-foreground">Backdrops across the grounds</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Production FAQs</h2>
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
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">Book Your Shoot</h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Tell us what you are shooting and when. We reply within 24 hours.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("photoshoots")}>Check Availability</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
