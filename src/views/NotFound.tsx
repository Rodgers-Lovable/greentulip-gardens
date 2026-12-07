import Link from "next/link";
import { NotFoundLogger } from "@/components/NotFoundLogger";
import { Reveal } from '@/components/Reveal'
import { LuHouse, LuCalendar, LuCompass } from 'react-icons/lu';
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <>
      <NotFoundLogger />
      <div className="min-h-[80vh] flex items-center justify-center bg-linear-to-b from-background to-secondary/30 px-4">
        <div className="text-center max-w-xl mx-auto">
          {/* Decorative leaf element */}
          <Reveal eager from="pop" duration={0.6} className="mb-8">
            <svg
              viewBox="0 0 100 100"
              className="w-24 h-24 mx-auto text-primary/20"
              fill="currentColor"
            >
              <path d="M50 10 C30 30, 20 50, 25 75 C30 85, 40 90, 50 90 C60 90, 70 85, 75 75 C80 50, 70 30, 50 10 Z M50 25 C45 40, 42 55, 45 70 M50 25 C55 40, 58 55, 55 70" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    fill="none"
                    className="text-primary/30"
              />
              <path d="M50 25 L50 80" stroke="currentColor" strokeWidth="1.5" className="text-primary/40" />
            </svg>
          </Reveal>

          {/* Main Heading */}
          <Reveal eager as="h1" delay={0.2} duration={0.5} className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight md:leading-none">
            You've stepped off the garden path
          </Reveal>

          {/* Supporting Text */}
          <Reveal eager as="p" delay={0.3} duration={0.5} className="text-muted-foreground text-lg md:text-xl mb-10 max-w-md mx-auto leading-relaxed md:leading-7">
            The page you're looking for doesn't exist, but you're still welcome here.
          </Reveal>

          {/* CTAs */}
          <Reveal eager delay={0.4} duration={0.5} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary CTA */}
            <Button asChild variant="gold" size="lg" className="min-w-[180px]">
              <Link href="/">
                <LuHouse className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>

            {/* Secondary CTAs */}
            <Button asChild variant="forest-outline" size="lg" className="min-w-[180px]">
              <Link href="/book">
                <LuCalendar className="w-4 h-4 mr-2" />
                Check Availability
              </Link>
            </Button>

            <Button asChild variant="ghost" size="lg" className="text-primary hover:text-primary/80">
              <Link href="/experiences">
                <LuCompass className="w-4 h-4 mr-2" />
                Explore Experiences
              </Link>
            </Button>
          </Reveal>

          {/* Subtle decorative line */}
          <Reveal eager from="grow" delay={0.6} duration={0.8} className="mt-16 w-24 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent mx-auto" />
        </div>
      </div>
    </>
  );
};

export default NotFound;
