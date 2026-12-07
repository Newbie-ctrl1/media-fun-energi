"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function FloatingBackground() {
  const { scrollY } = useScroll();
  const ySlow = useTransform(scrollY, [0, 1200], [0, -80]);
  const yMedium = useTransform(scrollY, [0, 1200], [0, -140]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top Left Soft Cloud */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute -top-6 left-[4%] w-44 h-24 opacity-60 animate-float-slow hidden sm:block"
      >
        <div className="relative w-full h-full">
          <div className="absolute bottom-0 left-4 w-36 h-14 rounded-full bg-white/90 shadow-sm border border-sky-100" />
          <div className="absolute bottom-5 left-8 w-16 h-16 rounded-full bg-white/90" />
          <div className="absolute bottom-4 right-8 w-14 h-14 rounded-full bg-white/90" />
        </div>
      </motion.div>

      {/* Top Right Sunny Glow Orb */}
      <motion.div
        style={{ y: yMedium }}
        className="absolute top-24 right-[5%] w-20 h-20 rounded-full bg-[#FFD166]/35 blur-[1px] border-2 border-[#FFD166]/40 animate-float-delayed hidden md:flex items-center justify-center text-3xl"
      >
        ✨
      </motion.div>

      {/* Mid Left Lavender Bubble */}
      <motion.div
        style={{ y: yMedium }}
        className="absolute top-[48%] -left-6 w-24 h-24 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/30 animate-float-delayed hidden lg:block"
      />

      {/* Mid Right Mint Star Bubble */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute top-[62%] right-[3%] w-16 h-16 rounded-3xl rotate-12 bg-[#10B981]/15 border-2 border-[#10B981]/25 animate-float-slow hidden lg:flex items-center justify-center text-2xl"
      >
        ⚡
      </motion.div>
    </div>
  );
}
