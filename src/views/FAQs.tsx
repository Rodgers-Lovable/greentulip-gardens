import { PageHeader } from "@/components/media/PageHeader";
import Link from 'next/link'

import { Reveal } from '@/components/Reveal'

import { Button } from '@/components/ui/button';

import { faqCategories } from '@/data/faqs';
import { FAQItem } from '@/components/FAQItem';
import { WhatsAppCta } from '@/components/WhatsAppCta';


export default function FAQs() {
  return (
    <>

      <PageHeader
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        text="Find answers to common questions about GreenTulip Gardens"
      />

      {/* FAQs Section */}
      <section className="section-padding pt-4 md:pt-6 lg:pt-8 px-3 sm:px-4 bg-cream">
        <div className="container mx-auto max-w-4xl px-0 sm:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <Reveal key={category.title} delay={categoryIndex * 0.1} className="mb-12">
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-forest text-cream">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <Reveal>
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
          </Reveal>
        </div>
      </section>
    </>
  );
}
