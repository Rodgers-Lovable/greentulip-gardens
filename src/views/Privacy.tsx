import { Reveal } from '@/components/Reveal'
import companyData from "@/data/company.json";

export default function Privacy() {
  const { company } = companyData;

  return (
    <>

      <div className="pt-33 pb-16 bg-cream">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <Reveal eager>
            <h1 className="font-heading text-4xl md:text-5xl text-forest mb-6">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: 27 December 2026
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Introduction
                </h2>
                <p className="text-muted-foreground mb-4">
                  GreenTulip Gardens ("we," "our," or "us") respects your
                  privacy and is committed to protecting your personal
                  information. This Privacy Policy explains how we collect, use,
                  and safeguard your information when you visit our website or
                  use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Information We Collect
                </h2>
                <p className="text-muted-foreground mb-4">
                  We may collect the following types of information:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground *:not-first:mb-0 *:not-first:mt-2">
                  <li>
                    Personal information (name, email, phone number) provided
                    through our booking forms
                  </li>
                  <li>Event details and preferences you share with us</li>
                  <li>Communications and correspondence you send to us</li>
                  <li>
                    Website usage data collected through cookies and analytics
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  How We Use Your Information
                </h2>
                <p className="text-muted-foreground mb-4">
                  We use your information to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground *:not-first:mb-0 *:not-first:mt-2">
                  <li>Process and respond to your booking enquiries</li>
                  <li>Communicate with you about your event or reservation</li>
                  <li>Improve our services and website experience</li>
                  <li>
                    Send you promotional materials (only with your consent)
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Offers by Email
                </h2>
                <p className="text-muted-foreground mb-4">
                  When you send a booking enquiry you may see a box asking
                  whether you want offers and event news by email. It starts
                  unticked, and your enquiry works the same either way.
                </p>
                <p className="text-muted-foreground mb-4">
                  If you tick it, we add you to our mailing list so we can
                  invite you back. We save your name, email address, the type of
                  event, the date you asked for, and when you agreed and to what
                  wording. Your phone number, budget and message are not added
                  to the list. The list is stored by Resend, the service we use
                  to send email.
                </p>
                <p className="text-muted-foreground mb-4">
                  Every offer email has an unsubscribe link. To have your details
                  deleted from the list, email us at {company.contact.email}.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Data Security
                </h2>
                <p className="text-muted-foreground mb-4">
                  We implement appropriate security measures to protect your
                  personal information. However, no method of transmission over
                  the internet is 100% secure, and we cannot guarantee absolute
                  security.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Your Rights
                </h2>
                <p className="text-muted-foreground mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground *:not-first:mb-0 *:not-first:mt-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-heading text-2xl text-forest mb-4">
                  Contact Us
                </h2>
                <p className="text-muted-foreground">
                  If you have any questions about this Privacy Policy, please
                  contact us at:
                  <br />
                  Email: {company.contact.email}
                  <br />
                  Phone: {company.contact.phone}
                </p>
              </section>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
