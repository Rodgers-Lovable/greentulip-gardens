'use client'

import { PageHeader } from "@/components/media/PageHeader";
import { motion } from "framer-motion";
import { LuMapPin, LuCar, LuClock, LuPhone } from 'react-icons/lu';

import { Button } from "@/components/ui/button";

import companyData from "@/data/company.json";

const directions = [
  {
    from: "Meru Town",
    distance: "15 km",
    time: "20 minutes",
    description:
      "Head south on the Meru-Nanyuki Highway. Take the Nkubu turn-off and follow signs to GreenTulip Gardens.",
  },
  {
    from: "Nairobi",
    distance: "230 km",
    time: "4 hours",
    description:
      "Take the A2 Highway through Thika and Embu. Continue to Meru Town, then proceed to Nkubu.",
  },
  {
    from: "Nanyuki",
    distance: "50 km",
    time: "1 hour",
    description:
      "Drive east on the Nanyuki-Meru Road through the Mount Kenya region to Nkubu.",
  },
];

export default function Location() {
  const { company } = companyData;

  return (
    <>

      <PageHeader
        eyebrow="Find Us"
        title="Location & Directions"
        text="Nkubu, Meru County, with directions from the main highways"
      />

      {/* Map Section */}
      <section className="section-padding pt-4 md:pt-6 lg:pt-8 bg-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl text-forest mb-6">
                Our Address
              </h2>
              <div className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                  <LuMapPin className="h-6 w-6 text-forest" />
                </div>
                <div>
                  <p className="text-lg text-forest font-medium">
                    {company.name}
                  </p>
                  <p className="text-muted-foreground">Nkubu, Meru County</p>
                  <p className="text-muted-foreground">
                    {company.address.country}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center">
                    <LuCar className="h-6 w-6 text-forest" />
                  </div>
                  <div>
                    <p className="text-forest font-medium">Ample Parking</p>
                    <p className="text-muted-foreground text-sm">
                      Free parking for all guests
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center">
                    <LuClock className="h-6 w-6 text-forest" />
                  </div>
                  <div>
                    <p className="text-forest font-medium">Operating Hours</p>
                    <p className="text-muted-foreground text-sm">
                      Open daily, 7:00 AM - 10:00 PM
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Events: By appointment
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center">
                    <LuPhone className="h-6 w-6 text-forest" />
                  </div>

                  <div>
                    <p className="text-forest font-medium">
                      Need Help Finding Us?
                    </p>
                    <div className="flex">
                      <a
                        href={`tel:${company.contact.phone}`}
                        className="text-gold-text text-sm hover:underline"
                      >
                        Call {company.contact.phone}
                      </a>
                      <p>{", "}</p>
                      <a
                        href={`tel:${company.contact.phone1}`}
                        className="text-gold-text text-sm hover:underline"
                      >
                        Call {company.contact.phone1}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <Button variant="gold" asChild>
                  <a
                    href={company.address.location}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-large aspect-video"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.816866666446!2d37.63956147547471!3d-0.04890969995060542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18278ba0abdd1051%3A0x3b481d7a43899438!2sThe%20GreenTulip%20Gardens!5e0!3m2!1sen!2ske!4v1766129578159!5m2!1sen!2ske"
                className="block h-full w-full border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GreenTulip Gardens Location"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Directions Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-forest mb-4">
              How to Get Here
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Directions from major towns in the region
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {directions.map((route, index) => (
              <motion.div
                key={route.from}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream rounded-2xl p-8"
              >
                <h3 className="font-heading text-xl text-forest mb-4">
                  From {route.from}
                </h3>
                <div className="flex gap-6 mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm">Distance</p>
                    <p className="text-gold-text font-semibold">{route.distance}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Drive Time</p>
                    <p className="text-gold-text font-semibold">{route.time}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  {route.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-forest text-cream">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-8">
              Visitor Amenities
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                "Free Parking",
                "Wheelchair Accessible",
                "Restroom Facilities",
                "Security On-Site",
              ].map((amenity) => (
                <div
                  key={amenity}
                  className="bg-cream/10 rounded-xl p-4 text-center"
                >
                  <p className="font-medium">{amenity}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
