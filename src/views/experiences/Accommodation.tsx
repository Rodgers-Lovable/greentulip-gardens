'use client'

import { useState } from 'react';
import Link from 'next/link'
import { motion } from 'framer-motion';
import { Building, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QuoteModal } from '@/components/QuoteModal';
import { cn } from '@/lib/utils';
import heroImage from '@/assets/images/cottages-front-lawn.jpg';
import introImage from '@/assets/images/room-safari-painting.jpg';
import accomImg1 from '@/assets/images/cottages-front-lawn.jpg';
import accomImg2 from '@/assets/images/room-safari-painting.jpg';
import accomImg3 from '@/assets/images/cottage-garden-wall.jpg';
import accomImg4 from '@/assets/images/accomodation1.jpeg';
import accomImg5 from '@/assets/images/accomodation2.jpeg';
import accomImg6 from '@/assets/images/room.jpeg';
import { FAQItem } from '@/components/FAQItem';
import Image from 'next/image';

const galleryImages = [
  { src: accomImg1, alt: 'Row of cottages with a stepping-stone lawn' },
  { src: accomImg2, alt: 'Bedroom with a double bed and safari painting' },
  { src: accomImg3, alt: 'Cottage behind a carved stone garden wall' },
  { src: accomImg4, alt: 'Cottage front with stepping-stone lawn' },
  { src: accomImg5, alt: 'Cottage entrance behind a carved stone wall' },
  { src: accomImg6, alt: 'Double bed with dark headboard and safari painting' },
];

const features = [
  "Comfortable cottages",
  "En-suite bathrooms",
  "Garden views",
  "Bed only or bed and breakfast",
  "Free Wi-Fi",
  "24-hour security",
  "Hot shower and TV",
  "Mosquito nets",
  "Tea and coffee in the room",
  "Parking on site",
  "Wake up to birdsong",
];

const faqs = [
  {
    question: "What types of accommodation do you offer?",
    answer:
      "We have 8 cottages, numbered 1 to 8. They are all the same. Each has a double bed, a single bed and a private bathroom.",
  },
  {
    question: "What is in the cottages?",
    answer:
      "Each cottage has a hot shower, Wi-Fi, a TV and mosquito nets. There is a water heater (kettle) with tea and coffee sachets. Parking is available on site.",
  },
  {
    question: "Are children and pets allowed?",
    answer:
      "Yes. Children of any age are welcome, and pets are allowed too.",
  },
  {
    question: "Is smoking allowed?",
    answer: "We have a designated smoking area. Please smoke there.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in is from 12:00 noon and check-out is by 10:00 AM. There is no minimum stay.",
  },
  {
    question: "Is breakfast included?",
    answer:
      "You can choose bed only or bed and breakfast when you book.",
  },
  {
    question: "How much is a cottage per night?",
    answer:
      "We do not publish rates. Call or WhatsApp us and we will confirm the price for your dates and the bed only or bed and breakfast option.",
  },
  {
    question: "Can I book accommodation for my wedding guests?",
    answer:
      "Yes. Your guests can stay in our cottages. Contact us to arrange the bookings.",
  },
];

export default function Accommodation() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>

      <section className="relative min-h-[70vh] flex items-center justify-center">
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
            <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building className="h-8 w-8 text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Accommodation
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto mb-8">
              Extend your stay and wake up surrounded by nature. Our charming
              cottages offer comfort and tranquility in the heart of Meru.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="hero"
                size="xl"
                onClick={() => setIsQuoteModalOpen(true)}
              >
                Request a Quote
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link href="/book">Book Now</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl md:text-4xl text-forest mb-6">
                Stay in Nature's Embrace
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our cottages offer a peaceful retreat where you can unwind after
                your event or simply enjoy a getaway. Each accommodation is
                designed to blend comfort with the natural beauty of our
                surroundings.
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Image
                src={introImage}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Guest bedroom with a safari painting"
                className="rounded-2xl shadow-large"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">Accommodation Gallery</h2>
            <p className="text-muted-foreground">View our comfortable cottages</p>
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
                  'overflow-hidden rounded-xl',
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">
              Accommodation FAQs
            </h2>
          </motion.div>
          <div className="bg-cream rounded-2xl p-6 md:p-8">
            {faqs.map((faq) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">
              Book Your Stay
            </h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Experience the serenity of GreenTulip Gardens.
            </p>
            <Button
              variant="gold"
              size="xl"
              onClick={() => setIsQuoteModalOpen(true)}
            >
              Request a Quote
            </Button>
          </motion.div>
        </div>
      </section>

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        eventType="Accommodation"
      />
    </>
  );
}
