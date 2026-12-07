"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  BatteryCharging,
  Volume2,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  Star,
} from "lucide-react";
import { QUIZ_QUESTIONS, getEnergyById } from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { EnergyImageSlot } from "@/components/EnergyImageSlot";
import { PushButton, PushLink } from "@/components/PushButton";
import { playSound, speakIndonesian, stopSpeaking } from "@/lib/audio";
import { fireBigVictoryConfetti, fireCelebrationConfetti } from "@/lib/confetti";

export default function KuisPage() {
  const { progress, hydrated, recordQuizScore } = useProgress();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIdx];
  const energy = getEnergyById(question.energyId);
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const progressPercent = finished
    ? 100
    : Math.round(((currentIdx + (answered ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (idx: number) => {
    if (answered) return;
    setSelectedOption(idx);
    stopSpeaking();

    if (idx === question.correctIndex) {
      setScore((prev) => prev + 1);
      playSound("chime");
      fireCelebrationConfetti([energy.colors.accent, "#10B981", "#FFD166"]);
    } else {
      playSound("boing");
    }
  };

  const handleNext = () => {
    playSound("pop");
    stopSpeaking();
    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      recordQuizScore(score);
      if (score >= 6) {
        playSound("fanfare");
        fireBigVictoryConfetti();
      } else {
        playSound("chime");
      }
    }
  };

  const handleRestart = () => {
    playSound("pop");
    stopSpeaking();
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getBadgeInfo = (finalScore: number) => {
    if (finalScore >= 9) {
      return {
        title: "Juara Energi Super! 🏆",
        subtitle: "Luar biasa! Kamu menguasai hampir semua jenis energi!",
        emoji: "🏆",
        bg: "from-[#FEF3C7] to-[#D1FAE5]",
        border: "#D97706",
      };
    }
    if (finalScore >= 6) {
      return {
        title: "Kapten Energi Hebat! 🚀",
        subtitle: "Kerja bagus! Pengetahuan energimu semakin keren!",
        emoji: "🚀",
        bg: "from-[#E0F2FE] to-[#EDE9FE]",
        border: "#0284C7",
      };
    }
    return {
      title: "Penjelajah Energi Cilik! 🌟",
      subtitle: "Semangat terus! Yuk baca lagi materinya lalu coba kuis lagi!",
      emoji: "🌟",
      bg: "from-[#FFE4E6] to-[#FEF3C7]",
      border: "#DC2626",
    };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header + Rocket Battery Progress Bar */}
      <section className="rounded-[2rem] bg-white border-4 border-[#10B981] border-b-[8px] p-5 sm:p-7 clay-surface space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900">
              Kuis Roket Energi! 🚀
            </h1>
            <p className="text-base font-bold text-slate-600">
              Jawab 10 soal bergambar untuk mengisi penuh baterai roketmu!
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-300 font-heading font-bold text-emerald-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Skor Terbaik: {hydrated ? progress.quizBestScore : 0}/10</span>
          </div>
        </div>

        {/* Rocket / Battery Progress Meter */}
        <div className="rounded-2xl bg-slate-100 border-2 border-slate-300 p-3">
          <div className="flex items-center justify-between text-sm font-heading font-bold text-slate-700 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <BatteryCharging className="w-5 h-5 text-emerald-600" />
              <span>
                {finished
                  ? "Misi Selesai!"
                  : `Soal ${currentIdx + 1} dari ${totalQuestions}`}
              </span>
            </span>
            <span>Skor Saat Ini: {score} ⭐</span>
          </div>

          <div className="relative h-7 rounded-full bg-white border-2 border-slate-300 overflow-visible flex items-center px-1">
            <motion.div
              animate={{ width: `${Math.max(progressPercent, 6)}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="h-4 rounded-full bg-gradient-to-r from-[#FFD166] via-[#10B981] to-[#38BDF8]"
            />
            <motion.div
              animate={{ left: `calc(${Math.min(progressPercent, 94)}% - 12px)` }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="absolute -top-2.5 w-10 h-10 rounded-full bg-[#FF6B6B] border-2 border-[#DC2626] shadow-md flex items-center justify-center text-white"
            >
              <Rocket className="w-5 h-5 rotate-45" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quiz Content or Final Score Card */}
      {finished ? (
        <motion.section
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          style={{ borderColor: getBadgeInfo(score).border }}
          className={`rounded-[2.2rem] bg-gradient-to-br ${
            getBadgeInfo(score).bg
          } border-4 border-b-[10px] p-7 sm:p-10 text-center space-y-6 clay-surface`}
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-28 h-28 mx-auto rounded-3xl bg-white border-4 border-amber-400 shadow-lg flex items-center justify-center text-6xl"
          >
            {getBadgeInfo(score).emoji}
          </motion.div>

          <div className="space-y-2">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border-2 border-amber-300 font-heading font-bold text-amber-900">
              Lencana Penghargaan Diraih!
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900">
              {getBadgeInfo(score).title}
            </h2>
            <p className="text-lg sm:text-xl font-bold text-slate-700 max-w-lg mx-auto">
              {getBadgeInfo(score).subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-4 px-7 py-4 rounded-3xl bg-white border-2 border-slate-200 border-b-[6px]">
            <div className="text-left">
              <p className="text-sm font-bold text-slate-500">Skor Akhir</p>
              <p className="font-heading font-bold text-3xl text-slate-900">
                {score} / {totalQuestions} Benar
              </p>
            </div>
            <div className="h-10 w-0.5 bg-slate-200" />
            <div className="flex items-center gap-1.5 font-heading font-bold text-2xl text-amber-600">
              <Star className="w-7 h-7 fill-[#F59E0B] text-[#D97706]" />
              <span>+{Math.floor(score / 2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <PushButton variant="sunny" size="lg" onClick={handleRestart}>
              <RotateCcw className="w-5 h-5" />
              <span>Main Kuis Lagi</span>
            </PushButton>
            <PushLink href="/game" variant="lavender" size="lg">
              <span>Main Mini-Game 🎮</span>
            </PushLink>
          </div>
        </motion.section>
      ) : (
        <AnimatePresence mode="wait">
          <motion.section
            key={question.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="rounded-[2.2rem] bg-white border-4 border-slate-200 border-b-[10px] p-5 sm:p-8 clay-surface space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Visual Picture Clue */}
              <div className="md:col-span-5">
                <div
                  style={{
                    backgroundColor: energy.colors.bgSoft,
                    borderColor: energy.colors.border,
                  }}
                  className="rounded-3xl border-3 border-b-[7px] p-3"
                >
                  <EnergyImageSlot
                    src={question.image}
                    alt={`Petunjuk Soal ${question.id}`}
                    emojiFallback={energy.emoji}
                    aspect="square"
                    bgColor={energy.colors.bgSoft}
                    className="rounded-2xl"
                  />
                </div>
              </div>

              {/* Question & Read Aloud */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 font-heading font-bold text-amber-900 text-sm">
                    Pertanyaan #{question.id}
                  </span>
                  <PushButton
                    variant="sky"
                    silent
                    onClick={() => {
                      playSound("pop");
                      speakIndonesian(question.question);
                    }}
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>Bacakan Soal 🔊</span>
                  </PushButton>
                </div>

                <h2 className="font-heading font-bold text-2xl sm:text-[1.7rem] text-slate-900 leading-snug">
                  {question.question}
                </h2>

                {/* 4 Options */}
                <div className="grid grid-cols-1 gap-3 pt-1">
                  {question.options.map((opt, idx) => {
                    const letter = ["A", "B", "C", "D"][idx];
                    const isThisSelected = selectedOption === idx;
                    const isThisCorrect = idx === question.correctIndex;

                    let btnClass =
                      "bg-[#FFFDF7] hover:bg-amber-50 border-slate-300 text-slate-900";

                    if (answered) {
                      if (isThisCorrect) {
                        btnClass =
                          "bg-[#D1FAE5] border-[#059669] text-emerald-950";
                      } else if (isThisSelected && !isThisCorrect) {
                        btnClass = "bg-[#FFE4E6] border-[#DC2626] text-rose-950";
                      } else {
                        btnClass =
                          "bg-slate-50 border-slate-200 text-slate-400 opacity-75";
                      }
                    }

                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        disabled={answered}
                        whileHover={!answered ? { scale: 1.015 } : {}}
                        whileTap={!answered ? { scale: 0.985 } : {}}
                        animate={
                          answered && isThisSelected && !isThisCorrect
                            ? { x: [0, -8, 8, -6, 6, 0] }
                            : {}
                        }
                        onClick={() => handleSelectOption(idx)}
                        className={`push-btn w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 border-b-[5px] text-left flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnClass}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-white border-2 border-current/25 flex items-center justify-center font-heading font-bold text-base shrink-0">
                            {letter}
                          </span>
                          <span className="font-heading font-bold text-lg leading-snug">
                            {opt}
                          </span>
                        </div>

                        {answered && isThisCorrect && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                        )}
                        {answered && isThisSelected && !isThisCorrect && (
                          <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Instant Feedback Banner */}
            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-3xl border-2 border-b-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isCorrect
                      ? "bg-[#D1FAE5] border-[#059669] text-emerald-950"
                      : "bg-[#FFE4E6] border-[#DC2626] text-rose-950"
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-heading font-bold text-xl">
                      {isCorrect
                        ? "🎉 Benar Sekali! Hebat!"
                        : "💡 Hampir Tepat! Ayo Lihat Penjelasannya:"}
                    </p>
                    <p className="text-base sm:text-lg font-semibold">
                      {question.explanation}
                    </p>
                  </div>

                  <PushButton
                    variant={isCorrect ? "mint" : "sunny"}
                    size="lg"
                    silent
                    onClick={handleNext}
                    className="shrink-0"
                  >
                    <span>
                      {currentIdx + 1 < totalQuestions
                        ? "Soal Berikutnya"
                        : "Lihat Skor Akhir"}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </PushButton>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </AnimatePresence>
      )}
    </div>
  );
}
