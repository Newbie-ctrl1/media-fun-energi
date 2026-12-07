"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  BookOpen,
  PlayCircle,
  HelpCircle,
  Gamepad2,
  Star,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { FloatingBackground } from "@/components/FloatingBackground";
import { playSound } from "@/lib/audio";

const NAV_ITEMS = [
  { href: "/", label: "Beranda", icon: Home, activeBg: "bg-[#FFD166] border-[#D97706] text-slate-900" },
  { href: "/materi", label: "Materi", icon: BookOpen, activeBg: "bg-[#38BDF8] border-[#0284C7] text-slate-950" },
  { href: "/video", label: "Video", icon: PlayCircle, activeBg: "bg-[#FF6B6B] border-[#DC2626] text-white" },
  { href: "/kuis", label: "Kuis", icon: HelpCircle, activeBg: "bg-[#10B981] border-[#047857] text-white" },
  { href: "/game", label: "Game", icon: Gamepad2, activeBg: "bg-[#A78BFA] border-[#6D28D9] text-white" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { progress, hydrated, masteredCount, totalStars, toggleMute, resetProgress } =
    useProgress();

  const handleNavClick = () => {
    playSound("pop");
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackground />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-md border-2 border-amber-200/80 border-b-[5px] px-3 sm:px-5 py-2.5 shadow-sm flex items-center justify-between gap-3">
          {/* Logo */}
          <Link
            href="/"
            onClick={handleNavClick}
            className="flex items-center gap-2.5 min-h-[48px] group shrink-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#FFD166] border-2 border-[#D97706] border-b-4 flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <div className="leading-tight hidden sm:block">
              <span className="font-heading font-bold text-lg md:text-xl text-slate-900 block">
                Dunia Energi
              </span>
              <span className="text-xs font-bold text-amber-700 tracking-wide uppercase">
                SD Kelas 3
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-1.5 bg-amber-50/80 p-1.5 rounded-2xl border border-amber-200/70"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`push-btn min-h-[48px] px-4 py-2 rounded-2xl font-heading font-bold text-base inline-flex items-center gap-2 border-2 transition-all ${
                    isActive
                      ? `${item.activeBg} border-b-4 shadow-sm`
                      : "bg-transparent border-transparent text-slate-700 hover:bg-white hover:border-slate-200"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Status: Star Counter + Audio Mute */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/materi"
              onClick={handleNavClick}
              title="Progres Bintang & Materi"
              className="push-btn min-h-[48px] px-3.5 py-2 rounded-2xl bg-[#FEF3C7] hover:bg-[#FDE68A] border-2 border-[#F59E0B] border-b-4 flex items-center gap-2 font-heading font-bold text-amber-950"
            >
              <Star className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
              <span className="text-base sm:text-lg tabular-nums">
                {hydrated ? totalStars : 0}
              </span>
              <span className="hidden lg:inline text-sm font-sans font-extrabold text-amber-800 bg-white/80 px-2 py-0.5 rounded-xl">
                {hydrated ? masteredCount : 0}/9 Energi
              </span>
            </Link>

            <button
              type="button"
              onClick={() => {
                toggleMute();
                if (progress.muted) {
                  setTimeout(() => playSound("pop"), 30);
                }
              }}
              aria-label={progress.muted ? "Nyalakan Suara" : "Matikan Suara"}
              title={progress.muted ? "Suara Mati (Klik untuk nyalakan)" : "Suara Aktif (Klik untuk matikan)"}
              className={`push-btn min-w-[48px] min-h-[48px] rounded-2xl border-2 border-b-4 flex items-center justify-center cursor-pointer ${
                progress.muted
                  ? "bg-slate-200 border-slate-400 text-slate-600"
                  : "bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]"
              }`}
            >
              {progress.muted ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content with Smooth Transitions */}
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
          className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-28 md:pb-12"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative z-10 hidden md:block border-t-2 border-amber-200/70 bg-white/60 backdrop-blur-sm py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2 font-semibold">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>
              Petualangan Energi di Sekitar Kita — Media Pembelajaran Interaktif SD Kelas 3
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              playSound("pop");
              if (
                window.confirm(
                  "Apakah kamu ingin mengulang semua bintang dan progres belajar dari awal?"
                )
              ) {
                resetProgress();
              }
            }}
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-coral-600 font-bold cursor-pointer px-3 py-1.5 rounded-xl hover:bg-rose-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Progres</span>
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi Bawah"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-t-2 border-amber-200 px-2 py-2 shadow-[0_-8px_24px_rgba(15,23,42,0.08)]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`min-h-[52px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-xs font-heading font-bold transition-all ${
                  isActive
                    ? `${item.activeBg} border-2 border-b-4 shadow-sm`
                    : "text-slate-600 hover:bg-amber-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
