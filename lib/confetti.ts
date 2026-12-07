"use client";

import confetti from "canvas-confetti";

export function fireCelebrationConfetti(colors?: string[]) {
  if (typeof window === "undefined") return;
  const palette = colors ?? [
    "#FFD166",
    "#38BDF8",
    "#FF6B6B",
    "#10B981",
    "#A78BFA",
  ];

  confetti({
    particleCount: 70,
    spread: 75,
    origin: { y: 0.62 },
    colors: palette,
  });
}

export function fireBigVictoryConfetti() {
  if (typeof window === "undefined") return;
  const palette = ["#FFD166", "#38BDF8", "#FF6B6B", "#10B981", "#A78BFA"];

  confetti({
    particleCount: 80,
    angle: 60,
    spread: 60,
    origin: { x: 0.1, y: 0.65 },
    colors: palette,
  });
  confetti({
    particleCount: 80,
    angle: 120,
    spread: 60,
    origin: { x: 0.9, y: 0.65 },
    colors: palette,
  });
}
