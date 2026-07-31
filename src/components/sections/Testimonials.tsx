"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { testimonials } from "@/data/testimonials";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonials.length;

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current],
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <Container>
        <FadeInSection>
          <SectionHeading
            eyebrow="Testimonials"
            heading="What Our Guests Say"
            subtitle="Don't just take our word for it. Hear from the travelers who have
              stayed with us and loved every moment."
          />
        </FadeInSection>

        {/* Carousel */}
        <div
          className="relative mx-auto max-w-3xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Quote icon */}
          <Quote
            size={48}
            className="mx-auto mb-6 text-brand-accent/30"
            strokeWidth={1.5}
          />

          {/* Slides */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-center"
              >
                {/* Stars */}
                <div className="mb-6 flex justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < t.rating
                          ? "fill-brand-accent text-brand-accent"
                          : "text-stone-300"
                      }
                    />
                  ))}
                </div>

                {/* Review text */}
                <blockquote className="mb-8 text-xl leading-relaxed text-stone-700 sm:text-2xl">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                {/* Guest info */}
                <div className="flex items-center justify-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatarUrl}
                    alt={t.guestName}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-accent/30"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-stone-900">
                      {t.guestName}
                    </p>
                    <p className="text-sm text-stone-500">
                      {t.location} &middot; {t.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 rounded-xl bg-white p-2.5 text-stone-600 shadow-md transition-all hover:bg-stone-50 hover:text-stone-900 hover:shadow-lg sm:-translate-x-6"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 rounded-xl bg-white p-2.5 text-stone-600 shadow-md transition-all hover:bg-stone-50 hover:text-stone-900 hover:shadow-lg sm:translate-x-6"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dot indicators */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-brand-accent"
                    : "w-2.5 bg-stone-300 hover:bg-stone-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
