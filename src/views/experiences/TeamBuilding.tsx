'use client'

import Link from 'next/link'
import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import { bookHref } from '@/lib/event-types';
import heroImage from '@/assets/images/handshake.jpg';
import introImage from '@/assets/images/lounge.jpeg';
import teamImg1 from '@/assets/images/image_4.jpg';
import teamImg2 from '@/assets/images/image_5.jpg';
import teamImg3 from '@/assets/images/grounds.jpeg';
import teamImg4 from '@/assets/images/lounge.jpeg';
import { FAQItem } from '@/components/FAQItem';
import { ArchHero } from '@/components/media/ArchHero';
import { KeylineImage } from '@/components/media/KeylineImage';
import Image from 'next/image';

const galleryImages = [
  { src: teamImg1, alt: 'Cycad and trimmed hedges in the garden' },
  { src: teamImg2, alt: 'Open lawn beside a tall hedge' },
  { src: teamImg3, alt: 'Terraced lawns with trimmed hedges' },
  { src: teamImg4, alt: 'Indoor dining room with stone walls and wooden chairs' },
];

const features = [
  'Conference facilities',
  'Outdoor activity spaces',
  'Breakout areas',
  'AV equipment support',
  'Catering coordination',
  'Accommodation available',
  'Team activity planning',
  'Flexible scheduling',
];

const faqs = [
  {
    question: 'What team building activities can be arranged?',
    answer: 'We can help coordinate various activities including outdoor games, team challenges, nature walks, and workshop sessions. We work with activity providers to customize programs for your team.',
  },
  {
    question: 'Is there conference equipment available?',
    answer: 'We have an indoor hall for conferences and meetings. We can provide basic AV equipment including projectors and sound systems. For specialized requirements, please let us know in advance.',
  },
  {
    question: 'Can you arrange catering for our team?',
    answer: 'Absolutely! We work with trusted caterers who can provide everything from coffee breaks to full meals. Vegetarian and special dietary options are available.',
  },
  {
    question: 'What is the capacity for corporate events?',
    answer: 'We can accommodate groups from 10 to 200 participants depending on the event format. Contact us to discuss your specific requirements.',
  },
];

export default function TeamBuilding() {
  return (
    <>

      <ArchHero
        eyebrow="Corporate"
        title="Team Building & Retreats"
        text="Meetings, workshops and team days at a riverside garden venue, for groups of up to 200."
        image={heroImage}
        imageAlt="Two people shaking hands"
        actions={
          <>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("team-building")}>Check Availability</Link>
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
                Meetings and Team Days in Nkubu
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Run sessions in the indoor hall, which has projectors and sound, then
                take the group out to the lawns. Security is on site around the clock and
                there is parking for everyone. Guests who need a bed can stay in our
                cottages.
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
              <KeylineImage src={introImage} sizes="(min-width: 1024px) 50vw, 100vw" alt="Indoor dining room with stone walls and wooden chairs" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Team Building Spaces</h2>
            <p className="text-muted-foreground">The grounds and indoor spaces</p>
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
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Corporate FAQs</h2>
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
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">Plan Your Retreat</h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Tell us your group size and dates. We reply within 24 hours.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref("team-building")}>Check Availability</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
