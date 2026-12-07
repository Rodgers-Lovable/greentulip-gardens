'use client'

import Link from 'next/link'
import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { bookHref } from '@/lib/event-types';
import { cn } from '@/lib/utils';
import heroImage from '@/assets/images/ceremony-tent-hedge.jpg';
import introImage from '@/assets/images/ceremony-tent-palms.jpg';
import weddingImg1 from '@/assets/images/ceremony-tent-hedge.jpg';
import weddingImg2 from '@/assets/images/reception-tent-table.jpg';
import weddingImg3 from '@/assets/images/ceremony-tent-palms.jpg';
import weddingImg4 from '@/assets/images/refreshment-bar.jpg';
import weddingImg5 from '@/assets/images/image_2.jpg';
import weddingImg6 from '@/assets/images/tulip.jpg';
import cottagesImage from '@/assets/images/cottages-front-lawn.jpg';
import riverImage from '@/assets/images/river.jpg';
import roomImage from '@/assets/images/room-safari-painting.jpg';
import { FAQItem } from '@/components/FAQItem';
import { DayTimeline, type TimelineStep } from '@/components/media/DayTimeline';
import { ArchHero } from '@/components/media/ArchHero';
import { KeylineImage } from '@/components/media/KeylineImage';
import Image from 'next/image';

const galleryImages = [
  { src: weddingImg1, alt: 'Garden ceremony tent with white chairs beside a hedge' },
  { src: weddingImg2, alt: 'Reception tent with long table and gold chairs' },
  { src: weddingImg3, alt: 'Ceremony setup under the palm trees' },
  { src: weddingImg4, alt: 'Refreshment bar with juice and fruit cups' },
  { src: weddingImg5, alt: 'Formal garden with flower beds and trimmed hedges' },
  { src: weddingImg6, alt: 'Pink flower in a garden bed' },
];

const daySteps: TimelineStep[] = [
  {
    label: 'Morning',
    title: 'Get ready in the cottages',
    text: 'Book cottages for the couple and family so everyone dresses on site.',
    image: cottagesImage,
    alt: 'Cottages behind the front lawn',
  },
  {
    label: 'Midday',
    title: 'Ceremony on the lawn',
    text: 'Up to 500 guests outdoors. Tents are on hire if you want cover.',
    image: weddingImg3,
    alt: 'Ceremony tent among palms',
  },
  {
    label: 'Afternoon',
    title: 'Photos by the hedges and river',
    text: "Several backdrops within a short walk, so the couple isn't away for long.",
    image: riverImage,
    alt: 'The river along the property',
  },
  {
    label: 'Evening',
    title: 'Reception in a tent or indoors',
    text: 'Bring your own caterer, decorator and DJ. Alcohol is allowed, including your own.',
    image: weddingImg2,
    alt: 'Reception table set under a tent',
  },
  {
    label: 'Next morning',
    title: 'Breakfast before checkout',
    text: 'Choose bed and breakfast when you book. Check-out is by 10 AM.',
    image: roomImage,
    alt: 'Cottage bedroom with a double bed and safari painting',
  },
];

const features = [
  'Multiple ceremony locations',
  'Indoor and outdoor reception areas',
  'Bridal suite with preparation area',
  'Groom\'s preparation room',
  'Ample guest parking',
  'On-site coordination support',
  'Customizable decor options',
  'Garden photo opportunities',
];

const faqs = [
  {
    question: 'How far in advance should I book for a wedding?',
    answer: 'We recommend booking at least 6-12 months in advance for weddings, especially for peak season dates (April-August and November-December). Popular dates fill up quickly.',
  },
  {
    question: 'Can I bring my own caterer and decorator?',
    answer: 'Yes. Outside caterers, decorators and DJs or entertainment are all allowed. We also have a list of trusted partners we can recommend if you need suggestions.',
  },
  {
    question: 'What is the maximum capacity for a wedding?',
    answer: 'Our venue can accommodate weddings of up to 500 guests. For larger events, please contact us to discuss customized arrangements.',
  },
  {
    question: 'Do you have backup plans for rain?',
    answer: 'Yes. Tents are available on hire for outdoor ceremonies, and we have an indoor space as well.',
  },
  {
    question: 'Can we visit the venue before booking?',
    answer: 'Absolutely! We encourage couples to schedule a site visit. This helps you visualize your big day and allows us to understand your vision better.',
  },
];

export default function Weddings() {
  return (
    <>

      <ArchHero
        eyebrow="Weddings"
        title="Weddings & Ceremonies"
        text="Garden ceremonies and receptions in Nkubu, Meru County, for up to 500 guests."
        image={heroImage}
        imageAlt="Garden ceremony tent with white chairs beside a hedge"
        actions={
          <>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("weddings")}>Check Availability</Link>
            </Button>
            <WhatsAppCta variant="forest-outline" />
          </>
        }
      />

      {/* Features */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl md:text-4xl text-forest mb-6">
                A Garden Wedding Venue in Meru
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Hold the ceremony on the lawn and the reception in a tent or indoors. The
                hedged gardens, tall trees and river give you plenty of places for photos.
                You can bring your own caterer, decorator and DJ, and alcohol is allowed,
                including bring-your-own.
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
              <KeylineImage src={introImage} sizes="(min-width: 1024px) 50vw, 100vw" alt="Ceremony chairs under the palm trees" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Day timeline */}
      <section className="bg-cream px-5 pb-16 md:px-8 md:pb-24 lg:px-16 lg:pb-32">
        <div className="container mx-auto px-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 max-w-2xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-text md:text-sm">
              Weddings
            </p>
            <h2 className="mb-3 font-heading text-3xl text-forest md:text-4xl lg:text-5xl">
              How a wedding day here can run
            </h2>
            <p className="text-lg text-muted-foreground">
              An example, not a fixed schedule. You set the times.
            </p>
          </motion.div>
          <DayTimeline steps={daySteps} />
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Wedding Venue Gallery</h2>
            <p className="text-muted-foreground">Ceremony and reception spaces</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'overflow-hidden rounded-md',
                  index === 0 && 'md:col-span-2 md:row-span-2'
                )}
              >
                <Image
                  src={image.src}
                  sizes={index === 0 ? '(min-width: 768px) 67vw, 50vw' : '(min-width: 768px) 33vw, 50vw'}
                  alt={image.alt}
                  className={cn(
                    'w-full object-cover hover:scale-105 transition-transform duration-500',
                    index === 0 ? 'h-64 md:h-full' : 'h-48 md:h-64'
                  )}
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
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Wedding FAQs</h2>
            <p className="text-muted-foreground">Common questions about hosting your wedding at GreenTulip Gardens</p>
          </motion.div>
          <div className="bg-cream rounded-2xl p-6 md:p-8">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">
              Ready to Plan Your Wedding?
            </h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Tell us your date and guest numbers. We reply within 24 hours.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("weddings")}>Check Availability</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
