'use client'

import Link from 'next/link'

import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';

import heroImage from "@/assets/images/tulip.jpg";
import { faqCategories } from '@/data/faqs';
import { FAQItem } from '@/components/FAQItem';
import { WhatsAppCta } from '@/components/WhatsAppCta';
import Image from 'next/image';


export default function FAQs() {
  return (
    <>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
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
              Help Center
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              Find answers to common questions about GreenTulip Gardens
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="section-padding px-3 sm:px-4 bg-cream">
        <div className="container mx-auto max-w-4xl px-0 sm:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="font-heading text-2xl text-forest mb-6">
                {category.title}
              </h2>
              <div className="bg-background rounded-2xl px-4 py-2 sm:p-6 md:p-8">
                {category.questions.map((faq) => (
                  <FAQItem
                    key={faq.question}
                    question={faq.question}
                    answer={faq.answer}
                    spacious
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-4">
              Still Have Questions?
            </h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">
              Our team is here to help. Get in touch and we'll be happy to answer 
              any questions you have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link href="/book">Check Availability</Link>
              </Button>
              <WhatsAppCta size="lg" />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
