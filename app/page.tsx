"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Star,
  BookOpen,
  PlayCircle,
  HelpCircle,
  Gamepad2,
  Sparkles,
  Volume2,
  ArrowRight,
  Trophy,
} from "lucide-react";
import { ENERGIES } from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { PushButton, PushLink } from "@/components/PushButton";
import { EnergyImageSlot } from "@/components/EnergyImageSlot";
import { playSound, speakIndonesian } from "@/lib/audio";

export default function HomePage() {
  const { progress, hydrated, masteredCount, totalStars } = useProgress();
  const [factIndex, setFactIndex] = useState(0);

  const activeFactEnergy = ENERGIES[factIndex % ENERGIES.length];
  const progressPercent = Math.round((masteredCount / ENERGIES.length) * 100);

  const handleNextFact = () => {
    playSound("pop");
    setFactIndex((prev) => (prev + 1) % ENERGIES.length);
  };

  return (
    <div className="space-y-8 md:space-y-10">
      {/* HERO SECTION (Full-bleed rounded clay stage) */}
      <section className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-[#FEF3C7] via-[#FFFDF7] to-[#E0F2FE] border-4 border-amber-300 border-b-[10px] p-5 sm:p-8 lg:p-12 clay-surface">
        {/* Decorative floating blobs */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#FFD166]/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-10 w-64 h-64 rounded-full bg-[#38BDF8]/25 blur-2xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-amber-300 shadow-sm font-heading font-bold text-amber-800 text-sm sm:text-base"
            >
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Halo Petualang Kelas 3 SD! 👋</span>
            </motion.div>

            <motion.h1
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.05 }}
              className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] text-slate-900"
            >
              Petualangan{" "}
              <span className="inline-block px-3 py-0.5 rounded-2xl bg-[#FFD166] border-2 border-[#D97706] text-slate-900 -rotate-1">
                Energi
              </span>{" "}
              di Sekitar Kita!
            </motion.h1>

            <motion.p
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12 }}
              className="text-lg sm:text-xl text-slate-700 font-semibold max-w-xl mx-auto lg:mx-0"
            >
              Yuk jelajahi <strong>9 jenis energi</strong> hebat di dunia kita!
              Dengarkan ceritanya, tonton video seru, jawab kuis roket, dan
              kumpulkan bintang juara!
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.18 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <PushLink href="/materi" variant="coral" size="lg">
                <Rocket className="w-6 h-6" />
                <span>Mulai Petualangan!</span>
              </PushLink>
              <PushLink href="/game" variant="sky" size="lg">
                <Gamepad2 className="w-6 h-6" />
                <span>Main Game Seru</span>
              </PushLink>
            </motion.div>

            {/* Progress Tracker Card */}
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.24 }}
              className="mt-4 rounded-3xl bg-white/95 border-2 border-amber-300 border-b-[5px] p-4 sm:p-5 shadow-sm text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FEF3C7] border-2 border-[#F59E0B] flex items-center justify-center">
                    <Star className="w-6 h-6 fill-[#F59E0B] text-[#D97706]" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 text-base sm:text-lg leading-tight">
                      {hydrated
                        ? `${masteredCount} dari 9 Energi Dikuasai ⭐`
                        : "0 dari 9 Energi Dikuasai ⭐"}
                    </p>
                    <p className="text-sm font-bold text-slate-500">
                      Total Bintangmu: {hydrated ? totalStars : 0} Bintang
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-heading font-bold text-sm">
                  {hydrated ? progressPercent : 0}% Selesai
                </span>
              </div>

              {/* Segmented 9-Energy Progress Bar */}
              <div className="grid grid-cols-9 gap-1.5 mt-3">
                {ENERGIES.map((energy) => {
                  const done =
                    hydrated && progress.masteredEnergies.includes(energy.id);
                  return (
                    <div
                      key={energy.id}
                      title={`${energy.name}${done ? " (Sudah Dikuasai)" : ""}`}
                      style={{
                        backgroundColor: done ? energy.colors.accent : "#E2E8F0",
                        borderColor: done ? energy.colors.border : "#CBD5E1",
                      }}
                      className="h-4 sm:h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center text-[10px]"
                    />
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right 16:9 Mascot 3D Slot */}
          <div className="lg:col-span-6 relative">
            <motion.div
              whileHover={{ scale: 1.02, rotate: 0.6 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative rounded-[2rem] bg-white p-3 border-4 border-[#38BDF8] border-b-[10px] shadow-xl"
            >
              <EnergyImageSlot
                src="/images/hero-mascot.png"
                alt="Maskot Cilik Petualangan Energi di Sekitar Kita"
                aspect="video"
                emojiFallback="🧑‍🚀⚡"
                className="rounded-[1.4rem]"
              />

              {/* Floating Tactile Sticker Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
                className="absolute -top-4 -left-3 sm:-left-5 px-4 py-2 rounded-2xl bg-[#FFD166] border-2 border-[#D97706] border-b-4 shadow-md font-heading font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5"
              >
                <span>☀️</span>
                <span>9 Jenis Energi</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.6 }}
                className="absolute -bottom-4 -right-2 sm:-right-4 px-4 py-2 rounded-2xl bg-[#10B981] border-2 border-[#047857] border-b-4 shadow-md font-heading font-bold text-white text-sm sm:text-base flex items-center gap-1.5"
              >
                <Trophy className="w-5 h-5" />
                <span>Skor Kuis: {hydrated ? progress.quizBestScore : 0}/10</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BENTO EXPLORATION MENU */}
      <section aria-labelledby="peta-petualangan" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="peta-petualangan"
            className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-2.5"
          >
            <span>🗺️</span>
            <span>Pilih Zona Petualanganmu!</span>
          </h2>
          <p className="text-base font-bold text-slate-600">
            Klik kartu mana saja untuk langsung belajar & bermain
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Zone 1: Materi */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-3xl bg-[#E0F2FE] border-2 border-[#0284C7] border-b-[8px] p-6 flex flex-col justify-between clay-surface"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#38BDF8] border-2 border-[#0284C7] flex items-center justify-center text-white shadow-sm">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900">
                1. Materi 9 Energi
              </h3>
              <p className="text-slate-700 font-semibold text-base">
                Pelajari Energi Gerak, Cahaya, Panas, Bunyi, Listrik, Kimia,
                Elastis, Gravitasi, hingga Nuklir!
              </p>
            </div>
            <div className="pt-5">
              <PushLink href="/materi" variant="sky" className="w-full justify-between">
                <span>Buka Materi</span>
                <ArrowRight className="w-5 h-5" />
              </PushLink>
            </div>
          </motion.div>

          {/* Zone 2: Video */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-3xl bg-[#FFE4E6] border-2 border-[#DC2626] border-b-[8px] p-6 flex flex-col justify-between clay-surface"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FF6B6B] border-2 border-[#DC2626] flex items-center justify-center text-white shadow-sm">
                <PlayCircle className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900">
                2. Bioskop Energi
              </h3>
              <p className="text-slate-700 font-semibold text-base">
                Tonton video pembelajaran petualangan energi & guru bisa sematkan
                video YouTube pilihan!
              </p>
            </div>
            <div className="pt-5">
              <PushLink href="/video" variant="coral" className="w-full justify-between">
                <span>Tonton Video</span>
                <ArrowRight className="w-5 h-5" />
              </PushLink>
            </div>
          </motion.div>

          {/* Zone 3: Kuis */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-3xl bg-[#D1FAE5] border-2 border-[#047857] border-b-[8px] p-6 flex flex-col justify-between clay-surface"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#10B981] border-2 border-[#047857] flex items-center justify-center text-white shadow-sm">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900">
                3. Kuis Roket Energi
              </h3>
              <p className="text-slate-700 font-semibold text-base">
                10 soal bergambar yang seru! Jawab benar untuk menerbangkan roket
                dan raih Lencana Juara!
              </p>
            </div>
            <div className="pt-5">
              <PushLink href="/kuis" variant="mint" className="w-full justify-between">
                <span>Ikuti Kuis</span>
                <ArrowRight className="w-5 h-5" />
              </PushLink>
            </div>
          </motion.div>

          {/* Zone 4: Game */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-3xl bg-[#EDE9FE] border-2 border-[#6D28D9] border-b-[8px] p-6 flex flex-col justify-between clay-surface"
          >
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#A78BFA] border-2 border-[#6D28D9] flex items-center justify-center text-white shadow-sm">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900">
                4. Mini-Game Seru
              </h3>
              <p className="text-slate-700 font-semibold text-base">
                Mainkan <strong>Cocokkan Energi</strong> untuk memasangkan benda
                dengan jenis energinya!
              </p>
            </div>
            <div className="pt-5">
              <PushLink href="/game" variant="lavender" className="w-full justify-between">
                <span>Main Sekarang</span>
                <ArrowRight className="w-5 h-5" />
              </PushLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE FUN FACT WIDGET */}
      <section className="rounded-[2rem] bg-white border-2 border-amber-300 border-b-[8px] p-6 sm:p-8 clay-surface">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 flex justify-center">
            <motion.div
              key={activeFactEnergy.id}
              initial={{ scale: 0.85, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              style={{
                backgroundColor: activeFactEnergy.colors.bgSoft,
                borderColor: activeFactEnergy.colors.border,
              }}
              className="w-40 h-40 rounded-3xl border-2 border-b-6 p-2 shadow-sm overflow-hidden"
            >
              <EnergyImageSlot
                src={activeFactEnergy.image}
                alt={activeFactEnergy.name}
                emojiFallback={activeFactEnergy.emoji}
                bgColor={activeFactEnergy.colors.bgSoft}
                className="rounded-2xl"
              />
            </motion.div>
          </div>

          <div className="md:col-span-9 space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-heading font-bold text-sm">
              <span>💡 Tahukah Kamu? — {activeFactEnergy.name}</span>
            </div>
            <p className="text-xl sm:text-2xl font-heading font-semibold text-slate-800 leading-snug">
              &ldquo;{activeFactEnergy.funFact}&rdquo;
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <PushButton variant="sunny" onClick={handleNextFact}>
                <Sparkles className="w-5 h-5" />
                <span>Fakta Energi Lainnya!</span>
              </PushButton>
              <PushButton
                variant="cream"
                onClick={() =>
                  speakIndonesian(
                    `Tahukah kamu tentang ${activeFactEnergy.name}? ${activeFactEnergy.funFact}`
                  )
                }
              >
                <Volume2 className="w-5 h-5 text-[#0284C7]" />
                <span>Bacakan Fakta 🔊</span>
              </PushButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
