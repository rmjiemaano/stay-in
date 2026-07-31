"use client";

import { motion, type Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { BUSINESS } from "@/lib/constants";
import { Heart, Home, Users, Star } from "lucide-react";

const stats = [
  { icon: Home, value: "4", label: "Room Types", suffix: "" },
  { icon: Users, value: "500+", label: "Happy Guests", suffix: "" },
  { icon: Star, value: "5", label: "Star Experience", suffix: "" },
  { icon: Heart, value: "100%", label: "Filipino Hospitality", suffix: "" },
];

const statVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function About() {
  return (
    <section id="about" className="bg-stone-900 py-20 text-white sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <FadeInSection>
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">
              About Us
            </span>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
              A Place to Feel
              <br />
              <span className="text-brand-accent">At Home</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone-300">
              <p>
                Hello, I&apos;m <strong className="text-white">{BUSINESS.owner}</strong>,
                welcome to Stay-In. What started as a simple idea, to create a
                cozy space where travelers could truly relax, has grown into
                something we&apos;re incredibly proud of.
              </p>
              <p>
                Every corner of Stay-In was designed with one thing in mind:
                your comfort. From the crisp mountain air to the warm Filipino
                hospitality, we want you to feel like this is your home away
                from home. Because while you&apos;re here, it is.
              </p>
              <p>
                Whether you&apos;re escaping the city for a weekend, bringing
                the whole barkada for a getaway, or just passing through,
                we&apos;d love to have you. Our doors are always open.
              </p>
              <p className="font-heading text-xl font-semibold text-brand-accent">
                See you soon! ☀️
              </p>
            </div>
          </FadeInSection>

          {/* Image + Stats column */}
          <div className="space-y-8">
            {/* Owner/stay photo */}
            <FadeInSection delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80"
                  alt="Cozy living area at Stay-In with warm Filipino hospitality"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-sm font-medium text-white/70">
                    {BUSINESS.owner}, Owner
                  </p>
                </div>
              </div>
            </FadeInSection>

            {/* Stats */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    variants={statVariants}
                    className="rounded-2xl border border-stone-700 bg-stone-800/50 p-4 text-center backdrop-blur-sm"
                  >
                    <Icon
                      size={24}
                      className="mx-auto mb-2 text-brand-accent"
                    />
                    <p className="font-heading text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs text-stone-400">{stat.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
