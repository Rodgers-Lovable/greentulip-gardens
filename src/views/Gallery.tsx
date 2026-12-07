'use client'

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';

import heroImage from "@/assets/images/reception-tent-table.jpg";
import ceremonyHedgeImage from "@/assets/images/ceremony-tent-hedge.jpg";
import ceremonyPalmsImage from "@/assets/images/ceremony-tent-palms.jpg";
import refreshmentBarImage from "@/assets/images/refreshment-bar.jpg";
import cottagesLawnImage from "@/assets/images/cottages-front-lawn.jpg";
import cottageGardenImage from "@/assets/images/cottage-garden-wall.jpg";
import roomSafariImage from "@/assets/images/room-safari-painting.jpg";
import drivewayImage from "@/assets/images/driveway-terraced-garden.jpg";
import groundsImage from "@/assets/images/grounds.jpeg";
import grounds1Image from "@/assets/images/grounds1.jpeg";
import grounds2Image from "@/assets/images/grounds2.jpeg";
import tulipImage from "@/assets/images/tulip.jpg";
import riverImage from "@/assets/images/river.jpg";
import handshakeImage from "@/assets/images/handshake.jpg";
import loungeImage from "@/assets/images/lounge.jpeg";
import image3 from "@/assets/images/image_3.jpg";
import image4 from "@/assets/images/image_4.jpg";
import image5 from "@/assets/images/image_5.jpg";
import accommodation2Image from "@/assets/images/accomodation2.jpeg";
import room1Image from "@/assets/images/room1.jpeg";

const categories = [
  'All',
  'Weddings',
  'Picnics & Day Outs',
  'Accommodation',
  'Team Building',
  'Nature & Grounds',
];

const galleryItems = [
  { id: 1, category: 'Weddings', title: 'Garden Wedding Ceremony', image: ceremonyHedgeImage, alt: 'Ceremony tent with white chairs beside a hedge' },
  { id: 2, category: 'Weddings', title: 'Reception Setup', image: heroImage, alt: 'Reception tent with a long table and gold chairs' },
  { id: 3, category: 'Weddings', title: 'Ceremony Under the Palms', image: ceremonyPalmsImage, alt: 'Ceremony chairs under the palm trees' },
  { id: 4, category: 'Weddings', title: 'Refreshment Bar', image: refreshmentBarImage, alt: 'Refreshment bar with juice and fruit cups on a red carpet' },
  { id: 5, category: 'Picnics & Day Outs', title: 'Family Picnic', image: grounds2Image, alt: 'Curved lawn path between trimmed hedges' },
  { id: 6, category: 'Picnics & Day Outs', title: 'Riverside Picnic Spot', image: riverImage, alt: 'Rocky stream running through the woods' },
  { id: 7, category: 'Nature & Grounds', title: 'Garden Pathway', image: drivewayImage, alt: 'Dirt driveway beside manicured hedges and a terraced garden' },
  { id: 8, category: 'Accommodation', title: 'Cottage Exterior', image: cottagesLawnImage, alt: 'Row of cottages with a stepping-stone lawn' },
  { id: 9, category: 'Accommodation', title: 'Cottage Garden', image: cottageGardenImage, alt: 'Cottage behind a red-leaf shrub and carved stone wall' },
  { id: 10, category: 'Accommodation', title: 'Room Interior', image: roomSafariImage, alt: 'Bedroom with a double bed and safari painting' },
  { id: 11, category: 'Accommodation', title: 'Cottages from Above', image: accommodation2Image, alt: 'Cottage entrance behind a carved stone wall' },
  { id: 12, category: 'Accommodation', title: 'Guest Room', image: room1Image, alt: 'Guest bedroom with a safari painting' },
  { id: 13, category: 'Team Building', title: 'Corporate Retreat', image: handshakeImage, alt: 'Two people shaking hands' },
  { id: 14, category: 'Team Building', title: 'Outdoor Workshop', image: image4, alt: 'Cycad and trimmed hedges in the garden' },
  { id: 15, category: 'Team Building', title: 'Dining Lounge', image: loungeImage, alt: 'Dining lounge with stone walls and wooden chairs' },
  { id: 16, category: 'Nature & Grounds', title: 'Flower Gardens', image: tulipImage, alt: 'Tulip gardens in bloom' },
  { id: 17, category: 'Nature & Grounds', title: 'Terraced Lawns', image: groundsImage, alt: 'Terraced lawns with trimmed hedges' },
  { id: 18, category: 'Nature & Grounds', title: 'Formal Garden', image: grounds1Image, alt: 'Formal garden bed with trimmed hedges' },
  { id: 19, category: 'Nature & Grounds', title: 'Hedge Garden', image: image3, alt: 'Hedge-lined garden with banana trees' },
  { id: 20, category: 'Nature & Grounds', title: 'Open Lawn', image: image5, alt: 'Open lawn beside a tall hedge' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage.src})` }}
        >
          <div className="absolute inset-0 bg-forest-dark/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Visual Journey
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Our Gallery
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              Explore the beauty of GreenTulip Gardens through our collection of 
              memorable moments and stunning landscapes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'gold' : 'secondary'}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(item)}
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden">
                    <img
                      src={item.image.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/60 transition-colors duration-300 flex items-end">
                      <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-gold text-xs font-medium">{item.category}</p>
                        <p className="text-cream font-heading text-lg">{item.title}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-forest-dark/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6 text-cream" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.image.src}
                alt={selectedImage.alt}
                className="w-full rounded-2xl"
              />
              <div className="mt-4 text-center">
                <p className="text-gold font-medium">{selectedImage.category}</p>
                <p className="text-cream font-heading text-2xl">{selectedImage.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
