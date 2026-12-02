"use client";

import { motion } from "framer-motion";

const FLOATING_MONEY = [
  { label: "+£50", delay: 0, right: -10, top: "22%" },
  { label: "+£100", delay: 1.4, right: 12, top: "48%" },
  { label: "+£25", delay: 2.8, right: -6, top: "70%" },
];

export function HeroPhone3D() {
  return (
    <div
      className="relative w-[170px] sm:w-[225px] md:w-[250px] select-none"
      style={{ perspective: "1200px" }}
    >
      <div className="hero-phone-3d relative overflow-hidden rounded-[34px]">
        <img
          src="/images/hero-family-gifts-screen.png"
          alt="Mama Moola family gifts screen"
          className="w-full h-auto block drop-shadow-[18px_28px_40px_rgba(20,23,58,0.45)]"
        />
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[34px]">
          <div className="hero-phone-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        </div>
      </div>

      {FLOATING_MONEY.map((item) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 14, scale: 0.85 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [14, -6, -18, -30],
            scale: [0.85, 1.05, 1, 0.92],
          }}
          transition={{
            duration: 3.4,
            delay: item.delay,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeOut",
          }}
          style={{ top: item.top, right: item.right }}
          className="pointer-events-none absolute z-20 rounded-full bg-[#C6F24E] px-2.5 py-1 text-[12px] font-black text-[#14173A] shadow-[0_8px_20px_rgba(20,23,58,0.3)] ring-2 ring-white/60"
        >
          {item.label}
        </motion.div>
      ))}
    </div>
  );
}
