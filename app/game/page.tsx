"use client";

import React from "react";
import { Gamepad2, Puzzle } from "lucide-react";
import { MatchEnergyGame } from "@/components/games/MatchEnergyGame";

export default function GamePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-[2rem] bg-gradient-to-r from-[#EDE9FE] via-[#FFFDF7] to-[#E0F2FE] border-4 border-[#A78BFA] border-b-[8px] p-6 sm:p-8 clay-surface flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-purple-300 font-heading font-bold text-purple-900 text-sm">
            <Gamepad2 className="w-4 h-4 text-purple-600" />
            <span>Arena Mini-Game Edukasi</span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900">
            Belajar Sambil Bermain! 🎮
          </h1>
          <p className="text-lg font-semibold text-slate-700">
            Cocokkan benda-benda di sekitar kita dengan jenis energinya untuk meraih bintang!
          </p>
        </div>

        <div className="min-h-[56px] px-5 py-3 rounded-2xl bg-[#FFD166] border-2 border-[#D97706] border-b-[6px] font-heading font-bold text-lg text-slate-900 inline-flex items-center gap-2.5 self-start lg:self-auto">
          <Puzzle className="w-5 h-5" />
          <span>Cocokkan Energi</span>
        </div>
      </section>

      {/* Active Mini-Game */}
      <MatchEnergyGame />
    </div>
  );
}
