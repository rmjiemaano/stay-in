"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { Button } from "@/components/ui/Button";
import { LazyImage } from "@/components/ui/LazyImage";
import { rooms, type Room } from "@/data/rooms";
import { formatPHP } from "@/lib/utils";
import { Users, Bed, Maximize2, X, ChevronLeft, ChevronRight, Check } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const openRoom = (room: Room) => {
    setImageIndex(0);
    setSelectedRoom(room);
  };

  const closeRoom = () => setSelectedRoom(null);

  const scrollToContact = () => {
    setSelectedRoom(null);
    setTimeout(() => {
      const el = document.querySelector("#contact");
      el?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  const nextImage = (total: number) => {
    setImageIndex((prev) => (prev + 1) % total);
  };

  const prevImage = (total: number) => {
    setImageIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section id="rooms" className="py-20 sm:py-28">
      <Container>
        <FadeInSection>
          <SectionHeading
            eyebrow="Our Rooms"
            heading="Find Your Perfect Stay"
            subtitle="From cozy budget rooms to spacious group stays, every room is
              designed for comfort with air conditioning, hot showers, and
              that home-away-from-home feel."
          />
        </FadeInSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {rooms.map((room) => (
            <motion.div key={room.id} variants={cardVariants}>
              <button
                onClick={() => openRoom(room)}
                className="group/card flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <LazyImage
                    src={room.images[0].src}
                    alt={room.images[0].alt}
                    width={600}
                    height={450}
                    fill
                    containerClassName="h-full w-full"
                  />
                  {room.featured && (
                    <div className="absolute left-4 top-4">
                      <Badge variant="accent">Popular</Badge>
                    </div>
                  )}
                  {/* Image count badge */}
                  {room.images.length > 1 && (
                    <div className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      +{room.images.length} photos
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Name + Tagline */}
                  <div className="mb-2">
                    <h3 className="font-heading text-xl font-bold text-stone-900">
                      {room.name}
                    </h3>
                    <p className="text-sm text-stone-500">{room.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="mb-4 text-sm leading-relaxed text-stone-600 line-clamp-3">
                    {room.description}
                  </p>

                  {/* Quick Info */}
                  <div className="mb-4 flex flex-wrap gap-3 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5">
                      <Users size={14} />
                      Up to {room.capacity} persons
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5">
                      <Bed size={14} />
                      {room.bedType}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5">
                      <Maximize2 size={14} />
                      {room.size}
                    </span>
                  </div>

                  {/* Price + CTA */}
                  <div className="mt-auto flex items-end justify-between gap-4 border-t border-stone-100 pt-4">
                    <div>
                      <p className="text-2xl font-bold text-stone-900">
                        {formatPHP(room.pricePerNight)}
                      </p>
                      <p className="text-xs text-stone-500">
                        per night, good for {room.capacity} persons
                      </p>
                    </div>
                    <span className="rounded-xl bg-brand-accent px-4 py-2 text-sm font-semibold text-stone-900 shadow-md transition-all hover:bg-brand-accent-light hover:shadow-xl">
                      View Room
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Room Detail Modal */}
        <AnimatePresence>
          {selectedRoom && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeRoom}
              className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 py-12 backdrop-blur-sm sm:items-center sm:py-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
              >
                {/* Close button */}
                <button
                  onClick={closeRoom}
                  className="absolute right-4 top-4 z-10 rounded-xl bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>

                {/* Image Gallery */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 sm:aspect-[16/9]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={imageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedRoom.images[imageIndex].src}
                        alt={selectedRoom.images[imageIndex].alt}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Image nav arrows */}
                  {selectedRoom.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          prevImage(selectedRoom.images.length);
                        }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-xl bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          nextImage(selectedRoom.images.length);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                        aria-label="Next photo"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  {/* Image counter */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {imageIndex + 1} / {selectedRoom.images.length}
                  </div>
                </div>

                {/* Room Details */}
                <div className="p-6 sm:p-8">
                  {/* Name + Badge */}
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-stone-900 sm:text-3xl">
                        {selectedRoom.name}
                      </h3>
                      <p className="text-stone-500">{selectedRoom.tagline}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-stone-900">
                        {formatPHP(selectedRoom.pricePerNight)}
                      </p>
                      <p className="text-xs text-stone-500">
                        per night, good for {selectedRoom.capacity} persons
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-6 leading-relaxed text-stone-600">
                    {selectedRoom.description}
                  </p>

                  {/* Quick Info Pills */}
                  <div className="mb-6 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700">
                      <Users size={16} />
                      Up to {selectedRoom.capacity} persons
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700">
                      <Bed size={16} />
                      {selectedRoom.bedType}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700">
                      <Maximize2 size={16} />
                      {selectedRoom.size}
                    </span>
                  </div>

                  {/* Amenities */}
                  <div className="mb-8">
                    <h4 className="mb-3 font-semibold text-stone-900">
                      Room Amenities
                    </h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {selectedRoom.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="flex items-center gap-2 text-sm text-stone-600"
                        >
                          <Check size={16} className="shrink-0 text-brand-accent" />
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button size="lg" className="w-full sm:w-auto" onClick={scrollToContact}>
                    Book This Room
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
