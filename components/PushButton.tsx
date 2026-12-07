"use client";

import React from "react";
import Link from "next/link";
import { playSound } from "@/lib/audio";

export type ButtonVariant =
  | "sunny"
  | "sky"
  | "coral"
  | "mint"
  | "lavender"
  | "cream";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  sunny:
    "bg-[#FFD166] hover:bg-[#FFC642] text-slate-900 border-2 border-[#D97706] border-b-[6px] active:border-b-2",
  sky:
    "bg-[#38BDF8] hover:bg-[#22B1F3] text-slate-950 border-2 border-[#0284C7] border-b-[6px] active:border-b-2",
  coral:
    "bg-[#FF6B6B] hover:bg-[#FA5555] text-white border-2 border-[#DC2626] border-b-[6px] active:border-b-2",
  mint:
    "bg-[#10B981] hover:bg-[#0CA674] text-white border-2 border-[#047857] border-b-[6px] active:border-b-2",
  lavender:
    "bg-[#A78BFA] hover:bg-[#9575F8] text-white border-2 border-[#6D28D9] border-b-[6px] active:border-b-2",
  cream:
    "bg-white hover:bg-[#FFF8E7] text-slate-800 border-2 border-slate-300 border-b-[6px] active:border-b-2",
};

interface PushButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "md" | "lg" | "icon";
  silent?: boolean;
  children: React.ReactNode;
}

export function PushButton({
  variant = "sunny",
  size = "md",
  silent = false,
  className = "",
  onClick,
  children,
  ...rest
}: PushButtonProps) {
  const sizeClass =
    size === "lg"
      ? "min-h-[56px] px-7 py-3.5 text-lg md:text-xl rounded-3xl"
      : size === "icon"
        ? "min-w-[48px] min-h-[48px] p-3 rounded-2xl"
        : "min-h-[48px] px-5 py-2.5 text-base md:text-lg rounded-2xl";

  return (
    <button
      type="button"
      onClick={(e) => {
        if (!silent) playSound("pop");
        onClick?.(e);
      }}
      className={`push-btn inline-flex items-center justify-center gap-2.5 font-heading font-bold tracking-wide cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

interface PushLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function PushLink({
  href,
  variant = "sunny",
  size = "md",
  className = "",
  children,
  onClick,
}: PushLinkProps) {
  const sizeClass =
    size === "lg"
      ? "min-h-[56px] px-7 py-3.5 text-lg md:text-xl rounded-3xl"
      : "min-h-[48px] px-5 py-2.5 text-base md:text-lg rounded-2xl";

  return (
    <Link
      href={href}
      onClick={() => {
        playSound("pop");
        onClick?.();
      }}
      className={`push-btn inline-flex items-center justify-center gap-2.5 font-heading font-bold tracking-wide select-none ${VARIANT_CLASSES[variant]} ${sizeClass} ${className}`}
    >
      {children}
    </Link>
  );
}
