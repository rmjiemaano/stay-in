"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { formatPhone } from "@/lib/utils";
import { Phone, ChevronDown, ChevronUp } from "lucide-react";

export function BookingCTA() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Show after user scrolls past hero
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  // Don't show until user has scrolled past most of the hero
  if (!hasScrolled) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center">
      {/* Small pull tab (visible when bar is hidden) */}
      <AnimatePresence>
        {!isVisible && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => setIsVisible(true)}
            className="pointer-events-auto mb-0 flex items-center gap-2 rounded-t-2xl bg-brand-accent px-5 py-2.5 text-sm font-semibold text-stone-900 shadow-lg transition-colors hover:bg-brand-accent-light"
            aria-label="Show booking bar"
          >
            <ChevronUp size={18} />
            Book a Room
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main booking bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="pointer-events-auto w-full border-t border-stone-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:px-6"
          >
            <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
              {/* Hide button */}
              <button
                onClick={() => setIsVisible(false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
                aria-label="Hide booking bar"
              >
                <ChevronDown size={20} />
              </button>

              {/* Phone info */}
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-2.5 text-stone-700 transition-colors hover:text-brand-primary"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                  <Phone size={18} />
                </span>
                <div className="hidden sm:block">
                  <p className="text-xs text-stone-500">Call Us</p>
                  <p className="text-sm font-semibold">
                    {formatPhone(BUSINESS.phone)}
                  </p>
                </div>
              </a>

              {/* Book Now CTA */}
              <Button size="sm" onClick={scrollToContact}>
                Book Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
