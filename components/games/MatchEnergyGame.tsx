"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCcw, Sparkles, Trophy, Hand } from "lucide-react";
import {
  MATCH_GAME_PAIRS,
  MatchGamePair,
  getEnergyById,
} from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { PushButton } from "@/components/PushButton";
import { playSound } from "@/lib/audio";
import { fireBigVictoryConfetti, fireCelebrationConfetti } from "@/lib/confetti";

function seededShuffle<T>(items: T[], seedValue: number): T[] {
  const arr = [...items];
  let s = seedValue >>> 0;
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function MatchEnergyGame() {
  const { progress, hydrated, recordMatchScore } = useProgress();
  const [seed, setSeed] = useState(1);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [draggedObjectId, setDraggedObjectId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "good" | "bad";
    text: string;
  } | null>(null);

  const shuffledObjects = useMemo(
    () => seededShuffle(MATCH_GAME_PAIRS, seed * 7919 + 17),
    [seed]
  );

  const shuffledTargets = useMemo(
    () => seededShuffle(MATCH_GAME_PAIRS, seed * 6271 + 53),
    [seed]
  );

  const isCompleted = matchedIds.length === MATCH_GAME_PAIRS.length;
  const accuracyScore = Math.max(1, MATCH_GAME_PAIRS.length - mistakes);

  const attemptPair = (objId: string, targetPair: MatchGamePair) => {
    if (matchedIds.includes(targetPair.id)) return;
    const objPair = MATCH_GAME_PAIRS.find((p) => p.id === objId);
    if (!objPair) return;

    if (objPair.energyId === targetPair.energyId) {
      const nextMatched = [...matchedIds, targetPair.id];
      setMatchedIds(nextMatched);
      setSelectedObjectId(null);
      setDraggedObjectId(null);
      setFeedback({
        type: "good",
        text: `Tepat! ${objPair.objectName} memakai ${targetPair.energyName}!`,
      });

      if (nextMatched.length === MATCH_GAME_PAIRS.length) {
        const finalScore = Math.max(1, MATCH_GAME_PAIRS.length - mistakes);
        recordMatchScore(finalScore);
        playSound("fanfare");
        fireBigVictoryConfetti();
      } else {
        playSound("chime");
        fireCelebrationConfetti();
      }
    } else {
      setMistakes((m) => m + 1);
      playSound("boing");
      setFeedback({
        type: "bad",
        text: `Belum pas! Petunjuk untuk ${objPair.objectName}: ${objPair.hint}.`,
      });
    }
  };

  const handleReset = () => {
    playSound("pop");
    setSeed((s) => s + 1);
    setSelectedObjectId(null);
    setDraggedObjectId(null);
    setMatchedIds([]);
    setMistakes(0);
    setFeedback(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Status Bar */}
      <div className="rounded-3xl bg-white border-2 border-[#0284C7] border-b-[6px] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-heading font-bold text-2xl text-slate-900 flex items-center gap-2">
            <span>🧩 Cocokkan Energi</span>
          </h2>
          <p className="text-base font-semibold text-slate-600 flex items-center gap-1.5">
            <Hand className="w-4 h-4 text-sky-600 shrink-0" />
            <span>
              Seret (drag) atau ketuk benda di kiri, lalu pasangkan ke jenis
              energinya di kanan!
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="px-4 py-2 rounded-2xl bg-sky-100 border-2 border-sky-300 font-heading font-bold text-sky-900">
            Cocok: {matchedIds.length} / {MATCH_GAME_PAIRS.length}
          </span>
          <span className="px-4 py-2 rounded-2xl bg-amber-100 border-2 border-amber-300 font-heading font-bold text-amber-900 inline-flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>Terbaik: {hydrated ? progress.matchBestScore : 0}/9</span>
          </span>
          <PushButton variant="cream" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
            <span>Acak Ulang</span>
          </PushButton>
        </div>
      </div>

      {/* Feedback Toast */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={feedback.text}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl border-2 p-4 font-heading font-bold text-lg text-center ${
              feedback.type === "good"
                ? "bg-[#D1FAE5] border-[#059669] text-emerald-950"
                : "bg-[#FFE4E6] border-[#DC2626] text-rose-950"
            }`}
          >
            {feedback.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Card OR Matching Board */}
      {isCompleted ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-[2rem] bg-gradient-to-br from-[#D1FAE5] via-[#FFFDF7] to-[#FEF3C7] border-4 border-[#10B981] border-b-[10px] p-8 text-center space-y-5 clay-surface"
        >
          <div className="text-6xl">🎉🏆</div>
          <h3 className="font-heading font-bold text-3xl text-slate-900">
            Hebat! Semua Benda Berhasil Dipasangkan!
          </h3>
          <p className="text-lg font-bold text-slate-700">
            Skor Ketepatanmu: <strong>{accuracyScore} / 9</strong> (Salah{" "}
            {mistakes} kali)
          </p>
          <PushButton variant="mint" size="lg" onClick={handleReset}>
            <Sparkles className="w-5 h-5" />
            <span>Mainkan Ronde Baru!</span>
          </PushButton>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Everyday Objects */}
          <div className="rounded-3xl bg-amber-50/70 border-2 border-amber-200 p-4 sm:p-5 space-y-3">
            <h3 className="font-heading font-bold text-xl text-amber-950 text-center">
              1. Pilih atau Seret Benda
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
              {shuffledObjects.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedObjectId === item.id;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    draggable={!isMatched}
                    onDragStart={() => {
                      setDraggedObjectId(item.id);
                      setSelectedObjectId(item.id);
                    }}
                    whileHover={!isMatched ? { scale: 1.02 } : {}}
                    whileTap={!isMatched ? { scale: 0.98 } : {}}
                    disabled={isMatched}
                    onClick={() => {
                      if (isMatched) return;
                      playSound("pop");
                      setSelectedObjectId(isSelected ? null : item.id);
                    }}
                    className={`push-btn min-h-[58px] px-4 py-3 rounded-2xl border-2 border-b-4 flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${
                      isMatched
                        ? "bg-emerald-100 border-emerald-300 text-emerald-800 opacity-60 cursor-default"
                        : isSelected
                          ? "bg-[#FFD166] border-[#D97706] text-slate-900 ring-4 ring-amber-300/60"
                          : "bg-white border-slate-300 text-slate-900 hover:bg-amber-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{item.objectEmoji}</span>
                      <span className="font-heading font-bold text-lg">
                        {item.objectName}
                      </span>
                    </div>
                    {isMatched ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    ) : (
                      <span className="text-xs font-extrabold uppercase text-slate-400">
                        {isSelected ? "Dipilih!" : "Pilih"}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Energy Drop/Click Targets */}
          <div className="rounded-3xl bg-sky-50/70 border-2 border-sky-200 p-4 sm:p-5 space-y-3">
            <h3 className="font-heading font-bold text-xl text-sky-950 text-center">
              2. Pasangkan ke Jenis Energinya
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
              {shuffledTargets.map((target) => {
                const energy = getEnergyById(target.energyId);
                const isMatched = matchedIds.includes(target.id);

                return (
                  <motion.button
                    key={target.id}
                    type="button"
                    disabled={isMatched}
                    onDragOver={(e) => {
                      if (!isMatched) e.preventDefault();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedObjectId) {
                        attemptPair(draggedObjectId, target);
                      }
                    }}
                    onClick={() => {
                      if (!isMatched && selectedObjectId) {
                        attemptPair(selectedObjectId, target);
                      } else if (!selectedObjectId && !isMatched) {
                        playSound("pop");
                        setFeedback({
                          type: "bad",
                          text: "Pilih benda di sebelah kiri dulu ya, baru klik jenis energinya!",
                        });
                      }
                    }}
                    whileHover={!isMatched ? { scale: 1.02 } : {}}
                    style={{
                      backgroundColor: isMatched
                        ? "#D1FAE5"
                        : energy.colors.cardBg,
                      borderColor: isMatched
                        ? "#059669"
                        : energy.colors.border,
                    }}
                    className={`push-btn min-h-[58px] px-4 py-3 rounded-2xl border-2 border-b-4 flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${
                      selectedObjectId && !isMatched
                        ? "ring-2 ring-sky-400/50"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{energy.emoji}</span>
                      <span className="font-heading font-bold text-lg text-slate-900">
                        {target.energyName}
                      </span>
                    </div>

                    {isMatched ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white font-heading font-bold text-xs">
                        <span>{target.objectEmoji}</span>
                        <span>Cocok!</span>
                      </span>
                    ) : (
                      <span className="text-xs font-extrabold text-slate-500">
                        Lepas / Klik
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
