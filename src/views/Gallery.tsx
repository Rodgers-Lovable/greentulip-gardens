'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';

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
  { id: 4, category: 'Picnics & Day Outs', title: 'Refreshment Bar', image: refreshmentBarImage, alt: 'Refreshment bar with juice and fruit cups on a red carpet' },
  { id: 5, category: 'Nature & Grounds', title: 'Lawn Path and Hedges', image: grounds2Image, alt: 'Curved lawn path between trimmed hedges and a flower bed' },
  { id: 6, category: 'Nature & Grounds', title: 'The River', image: riverImage, alt: 'Rocky stream running through the woods' },
  { id: 7, category: 'Nature & Grounds', title: 'Driveway and Terraced Garden', image: drivewayImage, alt: 'Dirt driveway beside a trimmed hedge and a terraced garden' },
  { id: 8, category: 'Accommodation', title: 'Cottage Exterior', image: cottagesLawnImage, alt: 'Row of cottages with a stepping-stone lawn' },
  { id: 9, category: 'Accommodation', title: 'Cottage Garden', image: cottageGardenImage, alt: 'Cottage behind a red-leaf shrub and carved stone wall' },
  { id: 10, category: 'Accommodation', title: 'Cottage Interior', image: roomSafariImage, alt: 'Bedroom with a double bed and safari painting' },
  { id: 11, category: 'Accommodation', title: 'Cottage Front', image: accommodation2Image, alt: 'Cottage entrance behind a carved stone wall' },
  { id: 12, category: 'Accommodation', title: 'Cottage Bedroom', image: room1Image, alt: 'Guest bedroom with a safari painting' },
  { id: 14, category: 'Nature & Grounds', title: 'Cycad and Terraced Hedges', image: image4, alt: 'Cycad and pink flowers in front of terraced hedges and a lawn' },
  { id: 15, category: 'Accommodation', title: 'Dining Room', image: loungeImage, alt: 'Indoor dining room with stone walls, wooden chairs and set tables' },
  { id: 16, category: 'Nature & Grounds', title: 'Garden Flower', image: tulipImage, alt: 'Pink flower with raindrops in a garden bed' },
  { id: 17, category: 'Nature & Grounds', title: 'Terraced Lawns', image: groundsImage, alt: 'Terraced lawns with trimmed hedges' },
  { id: 18, category: 'Nature & Grounds', title: 'Formal Garden', image: grounds1Image, alt: 'Formal garden bed with red-leaf plants inside trimmed hedges' },
  { id: 19, category: 'Nature & Grounds', title: 'Hedge Garden', image: image3, alt: 'Hedge-lined garden with banana trees' },
  { id: 20, category: 'Nature & Grounds', title: 'Open Lawn', image: image5, alt: 'Open lawn beside a tall hedge' },
];

const visibleCategories = categories.filter(
  (category) => category === 'All' || galleryItems.some((item) => item.category === category),
);

type GalleryItem = (typeof galleryItems)[number];

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

interface LightboxProps {
  item: GalleryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  canNavigate: boolean;
}

function Lightbox({ item, onClose, onPrev, onNext, canNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const handlers = useRef({ onClose, onPrev, onNext, canNavigate });

  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext, canNavigate };
  });

  const trapTab = useCallback((e: KeyboardEvent) => {
    const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    } else if (!dialogRef.current?.contains(document.activeElement)) {
      e.preventDefault();
      first?.focus();
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose();
      else if (e.key === 'ArrowLeft' && handlers.current.canNavigate) handlers.current.onPrev();
      else if (e.key === 'ArrowRight' && handlers.current.canNavigate) handlers.current.onNext();
      else if (e.key === 'Tab') trapTab(e);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [trapTab]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-forest-dark/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close image viewer"
        className="absolute top-6 right-6 p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"
        onClick={onClose}
      >
        <LuX className="h-6 w-6 text-cream" aria-hidden="true" />
      </button>
      {canNavigate && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
          >
            <LuChevronLeft className="h-6 w-6 text-cream" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
          >
            <LuChevronRight className="h-6 w-6 text-cream" aria-hidden="true" />
          </button>
        </>
      )}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={item.image}
          alt={item.alt}
          sizes="(min-width: 896px) 896px, 100vw"
          className="w-full h-auto rounded-2xl"
        />
        <div className="mt-4 text-center">
          <p className="text-gold font-medium">{item.category}</p>
          <p id={titleId} className="text-cream font-heading text-2xl">{item.title}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const triggerRef = useRef<HTMLElement | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (item: GalleryItem, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    triggerRef.current?.focus();
  };

  const step = (direction: 1 | -1) => {
    if (!selectedImage) return;
    const index = filteredItems.findIndex((item) => item.id === selectedImage.id);
    const next = filteredItems[(index + direction + filteredItems.length) % filteredItems.length];
    if (next) setSelectedImage(next);
  };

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
              Photos
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Our Gallery
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              Ceremonies, cottages, lawns and gardens at GreenTulip Gardens
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding px-3 sm:px-4 bg-cream">
        <div className="container mx-auto px-0 sm:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {visibleCategories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'gold' : 'secondary'}
                size="sm"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4"
          >
            <AnimatePresence>
              {filteredItems.map((item, index) => {
                const isFeature = index % 3 === 0;
                return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={isFeature ? 'group col-span-2 md:col-span-1' : 'group'}
                >
                  <button
                    type="button"
                    className={`relative block w-full md:aspect-square rounded-xl overflow-hidden text-left cursor-pointer ${isFeature ? 'aspect-[4/3]' : 'aspect-square'}`}
                    aria-label={`View larger: ${item.title}`}
                    aria-haspopup="dialog"
                    onClick={(e) => openLightbox(item, e.currentTarget)}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      sizes={`(min-width: 1024px) 25vw, (min-width: 768px) 33vw, ${isFeature ? '100vw' : '50vw'}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/60 transition-colors duration-300 flex items-end">
                      <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-gold text-xs font-medium">{item.category}</p>
                        <p className="text-cream font-heading text-lg">{item.title}</p>
                      </div>
                    </div>
                  </button>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            item={selectedImage}
            onClose={closeLightbox}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
            canNavigate={filteredItems.length > 1}
          />
        )}
      </AnimatePresence>
    </>
  );
}
