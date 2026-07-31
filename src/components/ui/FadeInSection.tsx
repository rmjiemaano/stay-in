"use client";

import { motion, useReducedMotion } from "framer-motion";

type FadeInSectionProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "none";
  duration?: number;
};

export function FadeInSection({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.6,
}: FadeInSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const yOffset = direction === "none" ? 0 : direction === "up" ? 40 : -40;

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: yOffset }
      }
      whileInView={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
