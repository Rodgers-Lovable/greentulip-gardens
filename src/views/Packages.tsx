import { PageHeader } from "@/components/media/PageHeader";
import Link from 'next/link';
import { Reveal } from '@/components/Reveal'
import { LuCheck } from 'react-icons/lu';

import { Button } from '@/components/ui/button';
import { bookHref } from '@/lib/event-types';
import { packages } from '@/data/packages';


export default function Packages() {
  return (
    <>

      <PageHeader
        eyebrow="Tailored For You"
        title="Packages & Experiences"
        text="Five starting points for planning. Tell us what you need and we'll adjust it."
      />

      {/* Packages Grid */}
      <section className="section-padding pt-4 md:pt-6 lg:pt-8 bg-cream">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Reveal key={pkg.id} id={pkg.id} delay={index * 0.1} className={`rounded-2xl p-8 ${
                  pkg.featured
                    ? 'bg-forest text-cream ring-4 ring-gold'
                    : 'bg-background shadow-soft'
                }`}>
                {pkg.featured && (
                  <span className="inline-block bg-gold text-forest-dark text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className={`font-heading text-2xl mb-2 ${
                  pkg.featured ? 'text-cream' : 'text-forest'
                }`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${
                  pkg.featured ? 'text-cream/70' : 'text-muted-foreground'
                }`}>
                  {pkg.ideal}
                </p>
                <p className={`font-semibold mb-6 ${
                  pkg.featured ? 'text-gold-on-dark' : 'text-gold-text'
                }`}>
                  {pkg.capacity}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <LuCheck className={`h-5 w-5 shrink-0 mt-0.5 ${
                        pkg.featured ? 'text-gold-on-dark' : 'text-forest'
                      }`} />
                      <span className={`text-sm ${
                        pkg.featured ? 'text-cream/90' : 'text-foreground'
                      }`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={pkg.featured ? 'gold' : 'forest-outline'}
                  className="w-full"
                  asChild
                >
                  <Link href={bookHref(pkg.type)}>Check Availability</Link>
                </Button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Packages */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <Reveal className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">
              Need Something Different?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Every package can be adjusted. Tell us what you have in mind and
              we'll work from there.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link href={bookHref('other')}>Check Availability</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
