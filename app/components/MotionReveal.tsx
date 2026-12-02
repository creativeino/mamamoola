"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type VariantType = "fade-up" | "fade-left" | "fade-right" | "zoom-in";

const VARIANTS: Record<VariantType, { x?: number; y?: number; scale?: number }> = {
  "fade-up": { y: 32 },
  "fade-left": { x: 36 },
  "fade-right": { x: -36 },
  "zoom-in": { scale: 0.94 },
};

export function MotionReveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: VariantType;
  delay?: number;
  className?: string;
}) {
  const from = VARIANTS[variant];
  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
