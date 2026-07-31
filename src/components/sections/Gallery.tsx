"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    alt: "Stay-In exterior building surrounded by lush greenery",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    alt: "Cozy room interior with warm lighting and mountain view",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
    alt: "Spacious room with queen bed and private balcony",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    alt: "Family room with bunk bed and play area",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
    alt: "Outdoor lounge area with mountain panorama",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
    alt: "Bonfire area with seating under the stars",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    alt: "Air-conditioned room interior with fresh modern design",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    alt: "Scenic mountain view from the property",
    span: "md:col-span-2",
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goTo = (index: number) => setSelectedIndex(index);
  const close = () => setSelectedIndex(null);

  const goNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryImages.length);
  };

  const goPrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <Container>
        <FadeInSection>
          <SectionHeading
            eyebrow="Photo Gallery"
            heading="Take a Look Around"
            subtitle="Cozy interiors, fresh mountain views, and spaces designed for
              comfort. Click any photo to see it full size."
          />
        </FadeInSection>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.1 }}
          className="grid auto-rows-[200px] gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {galleryImages.map((img, i) => (
            <motion.button
              key={i}
              variants={itemVariants}
              onClick={() => goTo(i)}
              className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border-0 bg-transparent p-0 text-left ${img.span}`}
              aria-label={`View ${img.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay with zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-stone-900/0 transition-all duration-300 group-hover:bg-stone-900/30">
                <ZoomIn
                  size={32}
                  className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            >
              {/* Close button */}
              <button
                onClick={close}
                className="absolute right-4 top-4 z-10 rounded-xl bg-white/10 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>

              {/* Prev */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-white/10 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:left-6"
                aria-label="Previous photo"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              {/* Image */}
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] max-w-5xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  className="max-h-[85vh] w-full rounded-2xl object-contain"
                />
                {/* Caption */}
                <p className="mt-3 text-center text-sm text-white/70">
                  {galleryImages[selectedIndex].alt}
                </p>
              </motion.div>

              {/* Next */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-white/10 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-6"
                aria-label="Next photo"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Dot counter */}
              <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                {galleryImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(i);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === selectedIndex
                        ? "w-6 bg-white"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                    aria-label={`View photo ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
