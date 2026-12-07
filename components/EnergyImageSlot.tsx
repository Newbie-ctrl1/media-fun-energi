"use client";

import React, { useState } from "react";

interface EnergyImageSlotProps {
  src: string;
  alt: string;
  emojiFallback?: string;
  aspect?: "video" | "square" | "4/3";
  bgColor?: string;
  className?: string;
  imgClassName?: string;
}

export function EnergyImageSlot({
  src,
  alt,
  emojiFallback = "⚡",
  aspect = "square",
  bgColor = "#FFFDF7",
  className = "",
  imgClassName = "",
}: EnergyImageSlotProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === "video"
      ? "aspect-video"
      : aspect === "4/3"
        ? "aspect-[4/3]"
        : "aspect-square";

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
          <span className="text-6xl drop-shadow-sm">{emojiFallback}</span>
        </div>
      )}
    </div>
  );
}
