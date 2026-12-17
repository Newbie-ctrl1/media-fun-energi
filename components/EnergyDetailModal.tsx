"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Volume2,
  Square,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { EnergyId, EnergyItem } from "@/lib/energy-data";
import { EnergyImageSlot } from "@/components/EnergyImageSlot";
import { PushButton } from "@/components/PushButton";
import { playSound, playEnergyNarration, stopSpeaking } from "@/lib/audio";
import { fireCelebrationConfetti } from "@/lib/confetti";

interface EnergyDetailModalProps {
  energy: EnergyItem | null;
  audioSrc?: string;
  isMastered: boolean;
  onClose: () => void;
  onMaster: (energy: EnergyItem) => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export function EnergyDetailModal({
  energy,
  audioSrc,
  isMastered,
  onClose,
  onMaster,
  onNavigate,
}: EnergyDetailModalProps) {
  const [speakingEnergyId, setSpeakingEnergyId] = useState<EnergyId | null>(null);
  const isSpeaking = energy !== null && speakingEnergyId === energy.id;

  useEffect(() => {
    stopSpeaking();
    return () => stopSpeaking();
  }, [energy?.id]);

  useEffect(() => {
    if (!energy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSpeaking();
        setSpeakingEnergyId(null);
        onClose();
      } else if (e.key === "ArrowRight") {
        stopSpeaking();
        setSpeakingEnergyId(null);
        onNavigate("next");
      } else if (e.key === "ArrowLeft") {
        stopSpeaking();
        setSpeakingEnergyId(null);
        onNavigate("prev");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      stopSpeaking();
    };
  }, [energy, onClose, onNavigate]);

  const handleToggleSpeech = () => {
    if (!energy) return;
    if (isSpeaking) {
      stopSpeaking();
      setSpeakingEnergyId(null);
      return;
    }

    const currentId = energy.id;
    playSound("pop");
    const ok = playEnergyNarration(audioSrc ?? energy.audio, energy.speechText, {
      onStart: () => setSpeakingEnergyId(currentId),
      onEnd: () => setSpeakingEnergyId(null),
      onError: () => setSpeakingEnergyId(null),
    });
    if (!ok) {
      setSpeakingEnergyId(null);
    }
  };

  const handleMasterClick = () => {
    if (!energy) return;
    if (!isMastered) {
      playSound("chime");
      fireCelebrationConfetti([energy.colors.accent, "#FFD166", "#10B981"]);
    } else {
      playSound("pop");
    }
    onMaster(energy);
  };

  return (
    <AnimatePresence>
      {energy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/55 backdrop-blur-sm"
          onClick={() => {
            stopSpeaking();
            setSpeakingEnergyId(null);
            onClose();
          }}
        >
          <motion.div
            key={energy.id}
            initial={{ scale: 0.9, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            style={{ borderColor: energy.colors.border }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF7] border-4 border-b-[10px] shadow-2xl p-5 sm:p-8"
          >
            {/* Top Bar inside Modal */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div
                style={{
                  backgroundColor: energy.colors.badgeBg,
                  color: energy.colors.badgeText,
                }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-heading font-bold text-sm sm:text-base"
              >
                <span className="text-xl">{energy.emoji}</span>
                <span>Kartu Pengetahuan Energi</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound("pop");
                    stopSpeaking();
                    setSpeakingEnergyId(null);
                    onNavigate("prev");
                  }}
                  aria-label="Energi Sebelumnya"
                  className="push-btn min-w-[48px] min-h-[48px] rounded-2xl bg-white border-2 border-slate-300 border-b-4 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound("pop");
                    stopSpeaking();
                    setSpeakingEnergyId(null);
                    onNavigate("next");
                  }}
                  aria-label="Energi Berikutnya"
                  className="push-btn min-w-[48px] min-h-[48px] rounded-2xl bg-white border-2 border-slate-300 border-b-4 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound("pop");
                    stopSpeaking();
                    setSpeakingEnergyId(null);
                    onClose();
                  }}
                  aria-label="Tutup Detail"
                  className="push-btn min-w-[48px] min-h-[48px] rounded-2xl bg-[#FF6B6B] border-2 border-[#DC2626] border-b-4 flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Image + Audio Column */}
              <div className="md:col-span-5 space-y-4">
                <div
                  style={{
                    backgroundColor: energy.colors.bgSoft,
                    borderColor: energy.colors.border,
                  }}
                  className="rounded-3xl border-3 border-b-[8px] p-3 shadow-sm"
                >
                  <EnergyImageSlot
                    src={energy.image}
                    alt={energy.name}
                    emojiFallback={energy.emoji}
                    aspect="square"
                    bgColor={energy.colors.bgSoft}
                    className="rounded-2xl"
                  />
                </div>

                {/* Read Aloud Button */}
                <PushButton
                  variant={isSpeaking ? "coral" : "sky"}
                  size="lg"
                  silent
                  onClick={handleToggleSpeech}
                  className="w-full"
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-5 h-5 fill-current" />
                      <span>Hentikan Suara ⏹️</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-6 h-6" />
                      <span>Bacakan Suara 🔊</span>
                    </>
                  )}
                </PushButton>
              </div>

              {/* Text & Examples Column */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900">
                    {energy.name}
                  </h2>
                  <p className="text-lg font-bold text-slate-600 mt-1">
                    {energy.tagline}
                  </p>
                </div>

                {/* Contoh Sehari-hari */}
                <div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                    🌟 Contoh di Sekitar Kita
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {energy.examples.map((ex) => (
                      <div
                        key={ex.label}
                        className="rounded-2xl bg-white border-2 border-slate-200 border-b-4 p-3.5 flex items-start gap-3"
                      >
                        <span className="text-3xl shrink-0">{ex.emoji}</span>
                        <div>
                          <p className="font-heading font-bold text-slate-900 text-base leading-tight">
                            {ex.label}
                          </p>
                          <p className="text-sm font-semibold text-slate-600 mt-0.5">
                            {ex.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aku Sudah Paham! CTA */}
                <div className="pt-2">
                  {isMastered ? (
                    <div className="rounded-3xl bg-[#D1FAE5] border-2 border-[#059669] border-b-[5px] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#10B981] text-white flex items-center justify-center">
                          <Star className="w-7 h-7 fill-current" />
                        </div>
                        <div>
                          <p className="font-heading font-bold text-xl text-emerald-950">
                            Hebat! Kamu Sudah Paham ⭐
                          </p>
                          <p className="text-sm font-bold text-emerald-800">
                            +1 Bintang sudah masuk ke koleksimu!
                          </p>
                        </div>
                      </div>
                      <PushButton
                        variant="sunny"
                        onClick={() => {
                          stopSpeaking();
                          setSpeakingEnergyId(null);
                          onNavigate("next");
                        }}
                      >
                        <span>Energi Berikutnya →</span>
                      </PushButton>
                    </div>
                  ) : (
                    <PushButton
                      variant="mint"
                      size="lg"
                      silent
                      onClick={handleMasterClick}
                      className="w-full text-xl"
                    >
                      <Star className="w-6 h-6 fill-[#FFD166] text-[#FFD166]" />
                      <span>Aku Sudah Paham! (+1 Bintang)</span>
                    </PushButton>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
