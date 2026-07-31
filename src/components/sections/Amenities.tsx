"use client";

import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ThermometerSnowflake,
  Wifi,
  Tv,
  ShowerHead,
  BedSingle,
  Toilet,
  Flower2,
  Mountain,
  Flame,
  Car,
  CookingPot,
  ConciergeBell,
  Sparkles,
  Shirt,
  Map,
  Coffee,
  ChefHat,
  Wine,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { amenityGroups, type AmenityCategory } from "@/data/amenities";

// Map string icon names → Lucide components
const iconMap: Record<string, LucideIcon> = {
  "thermometer-snowflake": ThermometerSnowflake,
  wifi: Wifi,
  tv: Tv,
  "shower-head": ShowerHead,
  "bed-single": BedSingle,
  toilet: Toilet,
  "flower-2": Flower2,
  mountain: Mountain,
  flame: Flame,
  car: Car,
  "cooking-pot": CookingPot,
  "concierge-bell": ConciergeBell,
  sparkles: Sparkles,
  shirt: Shirt,
  map: Map,
  coffee: Coffee,
  "chef-hat": ChefHat,
  wine: Wine,
};

const categoryAccentColors: Record<AmenityCategory, string> = {
  "room-comforts": "bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white",
  outdoor: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
  services: "bg-purple-100 text-purple-700 group-hover:bg-purple-600 group-hover:text-white",
  "kitchen-dining": "bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white",
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export function Amenities() {
  return (
    <section id="amenities" className="bg-stone-50 py-20 sm:py-28">
      <Container>
        <FadeInSection>
          <SectionHeading
            eyebrow="Amenities & Features"
            heading="Everything You Need for a Great Stay"
            subtitle="From clean comfort rooms to an outdoor kitchen, we have thought of
              every detail so you can just show up and relax."
          />
        </FadeInSection>

        <div className="space-y-20">
          {amenityGroups.map((group) => (
            <div key={group.category}>
              {/* Category label */}
              <FadeInSection>
                <div className="mb-8">
                  <h3 className="font-heading text-2xl font-bold text-stone-900">
                    {group.label}
                  </h3>
                  <p className="mt-1 text-stone-500">{group.description}</p>
                </div>
              </FadeInSection>

              {/* Amenity cards grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {group.items.map((item) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <motion.div
                      key={item.id}
                      variants={cardVariants}
                      className="group flex gap-4 rounded-2xl bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md"
                    >
                      {/* Icon */}
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${categoryAccentColors[item.category]}`}
                      >
                        {Icon && <Icon size={20} />}
                      </span>

                      {/* Text */}
                      <div>
                        <h4 className="font-semibold text-stone-900">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-stone-500">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
