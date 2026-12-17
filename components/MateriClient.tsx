"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Star,
  ArrowRight,
  Sparkles,
  Music,
  VolumeX,
} from "lucide-react";
import { ENERGIES, EnergyId, EnergyItem } from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { EnergyImageSlot } from "@/components/EnergyImageSlot";
import { EnergyDetailModal } from "@/components/EnergyDetailModal";
import { playSound } from "@/lib/audio";

type FilterMode = "all" | "todo" | "done";

interface MateriClientProps {
  audioMap: Partial<Record<EnergyId, string>>;
}

const BACKSOUND_NORMAL_VOLUME = 0.22;
const BACKSOUND_DUCKED_VOLUME = 0.08;

export function MateriClient({ audioMap }: MateriClientProps) {
  const { progress, hydrated, masteredCount, toggleMasteredEnergy } =
    useProgress();
  const [selectedEnergy, setSelectedEnergy] = useState<EnergyItem | null>(null);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [backsoundEnabled, setBacksoundEnabled] = useState(true);
  const [backsoundPlaying, setBacksoundPlaying] = useState(false);

  const backsoundRef = useRef<HTMLAudioElement | null>(null);
  const backsoundEnabledRef = useRef(true);
  const mutedRef = useRef(progress.muted);

  useEffect(() => {
    backsoundEnabledRef.current = backsoundEnabled;
  }, [backsoundEnabled]);

  useEffect(() => {
    mutedRef.current = progress.muted;
  }, [progress.muted]);

  const tryPlayBacksound = useCallback(() => {
    const audio = backsoundRef.current;
    if (!audio || !backsoundEnabledRef.current || mutedRef.current) return;
    audio
      .play()
      .then(() => {
        setBacksoundPlaying(true);
      })
      .catch(() => {
        setBacksoundPlaying(false);
      });
  }, []);

  // Initialize & clean up backsound on /materi
  useEffect(() => {
    const audio = new Audio("/backsound/backsound.mp3");
    audio.loop = true;
    audio.volume = BACKSOUND_NORMAL_VOLUME;
    backsoundRef.current = audio;

    const handlePlay = () => setBacksoundPlaying(true);
    const handlePause = () => setBacksoundPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    if (backsoundEnabledRef.current && !mutedRef.current) {
      audio.play().catch(() => {
        // Browser blocked autoplay; will start on first user gesture
      });
    }

    const handleFirstGesture = () => {
      if (
        backsoundRef.current &&
        backsoundRef.current.paused &&
        backsoundEnabledRef.current &&
        !mutedRef.current
      ) {
        backsoundRef.current.play().catch(() => { });
      }
    };

    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audio.currentTime = 0;
      backsoundRef.current = null;
    };
  }, []);

  // React to global mute or backsound toggle
  useEffect(() => {
    const audio = backsoundRef.current;
    if (!audio) return;

    if (progress.muted || !backsoundEnabled) {
      audio.pause();
    } else {
      audio.play().catch(() => { });
    }
  }, [progress.muted, backsoundEnabled]);

  // Duck backsound volume while modal narration is speaking
  useEffect(() => {
    const handleNarrationState = (e: Event) => {
      const audio = backsoundRef.current;
      if (!audio) return;
      const detail = (e as CustomEvent<{ active: boolean }>).detail;
      audio.volume = detail?.active
        ? BACKSOUND_DUCKED_VOLUME
        : BACKSOUND_NORMAL_VOLUME;
    };

    window.addEventListener("energy-narration-change", handleNarrationState);
    return () => {
      window.removeEventListener(
        "energy-narration-change",
        handleNarrationState
      );
    };
  }, []);

  const handleToggleBacksound = () => {
    playSound("pop");
    setBacksoundEnabled((prev) => {
      const next = !prev;
      const audio = backsoundRef.current;
      if (audio) {
        if (next && !mutedRef.current) {
          audio.play().catch(() => { });
        } else {
          audio.pause();
        }
      }
      return next;
    });
  };

  const filteredEnergies = ENERGIES.filter((item) => {
    const mastered = hydrated && progress.masteredEnergies.includes(item.id);
    if (filter === "done") return mastered;
    if (filter === "todo") return !mastered;
    return true;
  });

  const handleOpenEnergy = (energy: EnergyItem) => {
    playSound("pop");
    tryPlayBacksound();
    setSelectedEnergy(energy);
  };

  const handleNavigateModal = (direction: "prev" | "next") => {
    if (!selectedEnergy) return;
    const idx = ENERGIES.findIndex((e) => e.id === selectedEnergy.id);
    const nextIdx =
      direction === "next"
        ? (idx + 1) % ENERGIES.length
        : (idx - 1 + ENERGIES.length) % ENERGIES.length;
    setSelectedEnergy(ENERGIES[nextIdx]);
  };

  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <section className="rounded-[2rem] bg-gradient-to-r from-[#E0F2FE] via-[#FFFDF7] to-[#FEF3C7] border-4 border-[#38BDF8] border-b-[8px] p-6 sm:p-8 clay-surface">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-sky-300 font-heading font-bold text-sky-900 text-sm">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>Modul IPA SD Kelas 3</span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900">
              Jelajahi 9 Jenis Energi di Sekitar Kita! ⚡
            </h1>
            <p className="text-lg font-semibold text-slate-700">
              Ketuk setiap kartu untuk melihat gambar 2D, mendengarkan suara, dan
              mengumpulkan semua <strong>9 Bintang Energi</strong>!
            </p>
          </div>

          {/* Progress Counter Card */}
          <div className="rounded-3xl bg-white border-2 border-amber-300 border-b-[6px] p-5 min-w-[260px] shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="font-heading font-bold text-slate-800 text-lg">
                Progres Materi
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF3C7] border border-amber-400 font-heading font-bold text-amber-900">
                <Star className="w-4 h-4 fill-[#F59E0B] text-[#D97706]" />
                {hydrated ? masteredCount : 0} / 9
              </span>
            </div>
            <div className="w-full h-5 rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${hydrated ? Math.round((masteredCount / 9) * 100) : 0}%`,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#10B981] to-[#FFD166]"
              />
            </div>
            {hydrated && masteredCount === 9 && (
              <p className="text-sm font-bold text-emerald-700 mt-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                <span>Luar biasa! Semua 9 energi dikuasai!</span>
              </p>
            )}
          </div>
        </div>

        {/* Filter Pills + Backsound Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {(
              [
                { id: "all", label: "Semua Energi (9)" },
                { id: "todo", label: "Belum Dipelajari" },
                { id: "done", label: "Sudah Paham ⭐" },
              ] as { id: FilterMode; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSound("pop");
                    tryPlayBacksound();
                    setFilter(tab.id);
                  }}
                  className={`push-btn min-h-[48px] px-5 py-2 rounded-2xl font-heading font-bold text-base border-2 cursor-pointer ${active
                      ? "bg-[#FFD166] border-[#D97706] border-b-4 text-slate-900"
                      : "bg-white border-slate-300 border-b-4 text-slate-700 hover:bg-amber-50"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleBacksound}
            disabled={progress.muted}
            title={
              progress.muted
                ? "Suara utama sedang dimatikan"
                : backsoundEnabled
                  ? "Klik untuk mematikan musik latar"
                  : "Klik untuk memutar musik latar"
            }
            className={`push-btn min-h-[48px] px-4 py-2 rounded-2xl font-heading font-bold text-base border-2 border-b-4 inline-flex items-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${backsoundEnabled && !progress.muted
                ? "bg-[#EDE9FE] border-[#7C3AED] text-[#5B21B6]"
                : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
              }`}
          >
            {backsoundEnabled && !progress.muted ? (
              <Music
                className={`w-5 h-5 ${backsoundPlaying ? "animate-pulse" : ""}`}
              />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
            <span>
              {progress.muted
                ? "Musik Latar: Mute"
                : backsoundEnabled
                  ? backsoundPlaying
                    ? "Musik Latar: Nyala 🎵"
                    : "Putar Musik Latar 🎵"
                  : "Musik Latar: Mati"}
            </span>
          </button>
        </div>
      </section>

      {/* BENTO GRID OF 9 ENERGIES */}
      {filteredEnergies.length === 0 ? (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-10 text-center space-y-3">
          <p className="text-5xl">🎉</p>
          <p className="font-heading font-bold text-2xl text-slate-800">
            {filter === "todo"
              ? "Hore! Semua 9 energi sudah kamu pelajari!"
              : "Belum ada energi yang ditandai paham. Yuk buka satu kartu!"}
          </p>
        </div>
      ) : (
        <section
          aria-label="Daftar 9 Jenis Energi"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {filteredEnergies.map((energy, index) => {
            const isMastered =
              hydrated && progress.masteredEnergies.includes(energy.id);
            const spanClass = filter === "all" ? energy.bentoClass : "";
            const hasRecording = Boolean(audioMap[energy.id] ?? energy.audio);

            return (
              <motion.button
                key={energy.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -7, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenEnergy(energy)}
                style={{
                  backgroundColor: energy.colors.cardBg,
                  borderColor: energy.colors.border,
                }}
                className={`group text-left rounded-[2rem] border-2 border-b-[8px] p-5 flex flex-col justify-between clay-surface cursor-pointer focus-visible:ring-4 focus-visible:ring-sky-400 ${spanClass}`}
              >
                <div>
                  {/* Top Pill Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      style={{
                        backgroundColor: energy.colors.badgeBg,
                        color: energy.colors.badgeText,
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-heading font-bold text-sm"
                    >
                      <span>{energy.emoji}</span>
                      <span>#{index + 1}</span>
                    </span>

                    {isMastered ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#10B981] text-white font-heading font-bold text-xs shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Paham ⭐</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-slate-600 font-heading font-bold text-xs">
                        Pelajari
                      </span>
                    )}
                  </div>

                  {/* Image Slot */}
                  <div
                    style={{
                      backgroundColor: energy.colors.bgSoft,
                      borderColor: energy.colors.accent,
                    }}
                    className={`rounded-3xl border-2 overflow-hidden mb-4 ${spanClass.includes("lg:col-span-2")
                        ? "aspect-[16/10]"
                        : "aspect-[4/3]"
                      }`}
                  >
                    <EnergyImageSlot
                      src={energy.image}
                      alt={energy.name}
                      emojiFallback={energy.emoji}
                      aspect={spanClass.includes("lg:col-span-2") ? "video" : "4/3"}
                      bgColor={energy.colors.bgSoft}
                      imgClassName="group-hover:scale-105"
                    />
                  </div>

                  {/* Title & Tagline */}
                  <h2 className="font-heading font-bold text-2xl text-slate-900">
                    {energy.name}
                  </h2>
                  <p className="text-base font-semibold text-slate-700 mt-1 line-clamp-2">
                    {energy.tagline}
                  </p>
                </div>

                {/* Card Footer CTA */}
                <div className="pt-4 mt-2 flex items-center justify-between">
                  <span
                    style={{ color: energy.colors.badgeText }}
                    className="font-heading font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Buka Kartu 2D</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {hasRecording ? "🎙️ Suara Rekaman" : "🔊 Ada Suara"}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </section>
      )}

      {/* Energy Detail Modal */}
      <EnergyDetailModal
        energy={selectedEnergy}
        audioSrc={
          selectedEnergy
            ? audioMap[selectedEnergy.id] ?? selectedEnergy.audio
            : undefined
        }
        isMastered={
          selectedEnergy
            ? hydrated && progress.masteredEnergies.includes(selectedEnergy.id)
            : false
        }
        onClose={() => setSelectedEnergy(null)}
        onMaster={(item) => toggleMasteredEnergy(item.id)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
