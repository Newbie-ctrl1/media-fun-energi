"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Film,
  Tv,
  CheckCircle2,
  Volume2,
  Trash2,
  Sparkles,
  Link2,
} from "lucide-react";
import { VIDEO_LESSONS, getEnergyById } from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { PushButton } from "@/components/PushButton";
import { EnergyImageSlot } from "@/components/EnergyImageSlot";
import { playSound, speakIndonesian, stopSpeaking } from "@/lib/audio";

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace("/", "").slice(0, 11);
      return id.length === 11 ? id : null;
    }
    if (url.searchParams.has("v")) {
      const id = url.searchParams.get("v")?.slice(0, 11) ?? "";
      return id.length === 11 ? id : null;
    }
    const embedMatch = url.pathname.match(/\/(embed|shorts)\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[2];
  } catch {
    return null;
  }
  return null;
}

export default function VideoPage() {
  const {
    progress,
    hydrated,
    markVideoWatched,
    setCustomYouTubeUrl,
  } = useProgress();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [selectedId, setSelectedId] = useState(VIDEO_LESSONS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [draftUrls, setDraftUrls] = useState<Record<string, string>>({});
  const [youtubeError, setYoutubeError] = useState("");
  const [voiceActive, setVoiceActive] = useState(true);

  const activeLesson =
    VIDEO_LESSONS.find((v) => v.id === selectedId) ?? VIDEO_LESSONS[0];
  const activeEnergy = getEnergyById(activeLesson.energyId);

  const savedCustomUrl = hydrated
    ? progress.customYouTubeUrls[activeLesson.id] ?? ""
    : "";
  const customYouTubeId = extractYouTubeId(savedCustomUrl);
  const youtubeInput = draftUrls[activeLesson.id] ?? savedCustomUrl;
  const isLocalVideo = Boolean(activeLesson.localVideoSrc) && !customYouTubeId;

  const handleSelectLesson = (lessonId: string) => {
    playSound("pop");
    stopSpeaking();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedId(lessonId);
    setIsPlaying(false);
    setSceneIndex(0);
    setYoutubeError("");
  };

  // Animated Storyboard player timer (only when neither YouTube nor local MP4)
  useEffect(() => {
    if (!isPlaying || customYouTubeId || activeLesson.localVideoSrc) return;

    const scene = activeLesson.storyboardScenes[sceneIndex];
    if (voiceActive && scene) {
      speakIndonesian(`${scene.title}. ${scene.caption}`);
    }

    const timer = setTimeout(() => {
      if (sceneIndex < activeLesson.storyboardScenes.length - 1) {
        setSceneIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        playSound("chime");
        markVideoWatched(activeLesson.id);
      }
    }, 4800);

    return () => clearTimeout(timer);
  }, [
    isPlaying,
    sceneIndex,
    customYouTubeId,
    activeLesson,
    voiceActive,
    markVideoWatched,
  ]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleTogglePlay = () => {
    if (customYouTubeId) return;
    playSound("pop");

    if (isLocalVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
        markVideoWatched(activeLesson.id);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      stopSpeaking();
    } else {
      if (sceneIndex >= activeLesson.storyboardScenes.length - 1) {
        setSceneIndex(0);
      }
      setIsPlaying(true);
      markVideoWatched(activeLesson.id);
    }
  };

  const handleRestart = () => {
    playSound("pop");
    stopSpeaking();

    if (isLocalVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
      markVideoWatched(activeLesson.id);
      return;
    }

    setSceneIndex(0);
    setIsPlaying(true);
    markVideoWatched(activeLesson.id);
  };

  const handleSaveYouTube = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(youtubeInput);
    if (!id) {
      playSound("boing");
      setYoutubeError(
        "Tautan YouTube belum tepat. Contoh: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      );
      return;
    }
    playSound("chime");
    setYoutubeError("");
    setCustomYouTubeUrl(activeLesson.id, youtubeInput.trim());
    markVideoWatched(activeLesson.id);
    setIsPlaying(false);
    stopSpeaking();
  };

  const handleRemoveYouTube = () => {
    playSound("pop");
    setCustomYouTubeUrl(activeLesson.id, "");
    setDraftUrls((prev) => ({ ...prev, [activeLesson.id]: "" }));
    setYoutubeError("");
  };

  const currentScene = activeLesson.storyboardScenes[sceneIndex];
  const progressPercent = Math.round(
    ((sceneIndex + 1) / activeLesson.storyboardScenes.length) * 100
  );

  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <section className="rounded-[2rem] bg-gradient-to-r from-[#FFE4E6] via-[#FFFDF7] to-[#FEF3C7] border-4 border-[#FF6B6B] border-b-[8px] p-6 sm:p-8 clay-surface flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-rose-300 font-heading font-bold text-rose-800 text-sm">
            <Film className="w-4 h-4 text-rose-500" />
            <span>Bioskop Mini Dunia Energi</span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900">
            Video Pembelajaran Seru! 🎬
          </h1>
          <p className="text-lg font-semibold text-slate-700">
            Pilih video dari daftar putar, tekan <strong>Putar Video</strong>,
            dan tonton ceritanya!
          </p>
        </div>

        <PushButton
          variant={teacherOpen ? "sunny" : "cream"}
          onClick={() => setTeacherOpen((v) => !v)}
        >
          <Tv className="w-5 h-5 text-red-600" />
          <span>Mode Guru: Sematkan YouTube</span>
        </PushButton>
      </section>

      {/* Teacher YouTube Embed Drawer */}
      <AnimatePresence>
        {teacherOpen && (
          <motion.section
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form
              onSubmit={handleSaveYouTube}
              className="rounded-3xl bg-amber-50 border-2 border-amber-400 border-b-[6px] p-5 sm:p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading font-bold text-xl text-amber-950 flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-amber-700" />
                  <span>
                    Sematkan Video YouTube untuk: {activeLesson.title}
                  </span>
                </h2>
                {customYouTubeId && (
                  <button
                    type="button"
                    onClick={handleRemoveYouTube}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 font-bold text-sm cursor-pointer hover:bg-rose-200"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Kembali ke Video Bawaan</span>
                  </button>
                )}
              </div>
              <p className="text-base font-semibold text-amber-900">
                Bapak/Ibu Guru dapat menempelkan tautan video YouTube edukasi
                anak di sini (tersimpan otomatis di browser ini).
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  value={youtubeInput}
                  onChange={(e) =>
                    setDraftUrls((prev) => ({
                      ...prev,
                      [activeLesson.id]: e.target.value,
                    }))
                  }
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-300 text-slate-900 font-semibold focus:border-sky-500"
                />
                <PushButton type="submit" variant="mint" silent>
                  <span>Simpan & Tampilkan</span>
                </PushButton>
              </div>
              {youtubeError && (
                <p className="text-sm font-bold text-rose-700">{youtubeError}</p>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Main Cinema Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Cinema Player */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-[2.2rem] bg-slate-900 border-4 border-slate-800 border-b-[10px] p-4 sm:p-5 shadow-2xl">
            {/* Screen Bezel */}
            <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-slate-950 border-2 border-slate-700">
              {customYouTubeId ? (
                <iframe
                  title={activeLesson.title}
                  src={`https://www.youtube-nocookie.com/embed/${customYouTubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : activeLesson.localVideoSrc ? (
                <video
                  ref={videoRef}
                  key={activeLesson.localVideoSrc}
                  src={activeLesson.localVideoSrc}
                  poster="/images/hero-mascot.png"
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => {
                    setIsPlaying(true);
                    markVideoWatched(activeLesson.id);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    playSound("chime");
                    markVideoWatched(activeLesson.id);
                  }}
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <div
                  style={{ backgroundColor: activeEnergy.colors.bgSoft }}
                  className="w-full h-full relative flex flex-col justify-between p-5 sm:p-8"
                >
                  {/* Animated Backdrop */}
                  <div className="flex items-center justify-between gap-2 z-10">
                    <span
                      style={{
                        backgroundColor: activeEnergy.colors.badgeBg,
                        color: activeEnergy.colors.badgeText,
                      }}
                      className="px-3.5 py-1 rounded-full font-heading font-bold text-sm shadow-sm"
                    >
                      {activeEnergy.emoji} {activeEnergy.name}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/90 text-slate-800 font-heading font-bold text-xs sm:text-sm">
                      Adegan {sceneIndex + 1} /{" "}
                      {activeLesson.storyboardScenes.length}
                    </span>
                  </div>

                  {/* Center Animated Storyboard Stage */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeLesson.id}-${sceneIndex}`}
                      initial={{ opacity: 0, scale: 0.92, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.04, y: -10 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      className="my-auto flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 text-center sm:text-left z-10"
                    >
                      <motion.div
                        animate={
                          isPlaying
                            ? { y: [0, -10, 0], rotate: [0, 3, -3, 0] }
                            : {}
                        }
                        transition={{ repeat: Infinity, duration: 2.6 }}
                        style={{ borderColor: activeEnergy.colors.border }}
                        className="w-28 h-28 sm:w-44 sm:h-44 rounded-3xl bg-white border-4 border-b-[8px] p-2 shadow-lg shrink-0 overflow-hidden"
                      >
                        <EnergyImageSlot
                          src={activeEnergy.image}
                          alt={activeEnergy.name}
                          emojiFallback={currentScene.emoji}
                          bgColor="#FFFFFF"
                          className="rounded-2xl"
                        />
                      </motion.div>

                      <div className="max-w-md space-y-2 bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border-2 border-white shadow-md">
                        <div className="text-3xl sm:text-4xl">
                          {currentScene.emoji}
                        </div>
                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900">
                          {currentScene.title}
                        </h3>
                        <p className="text-base sm:text-lg font-bold text-slate-700 leading-snug">
                          {currentScene.caption}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Scene Indicator Dots */}
                  <div className="flex items-center justify-center gap-2 z-10">
                    {activeLesson.storyboardScenes.map((sc, idx) => (
                      <button
                        key={sc.title}
                        type="button"
                        onClick={() => {
                          playSound("pop");
                          setSceneIndex(idx);
                        }}
                        aria-label={`Pilih Adegan ${idx + 1}`}
                        className={`h-3 rounded-full transition-all cursor-pointer ${
                          idx === sceneIndex
                            ? "w-10 bg-slate-900"
                            : "w-3 bg-slate-900/30 hover:bg-slate-900/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Big Kid-Friendly Cinema Controls */}
            {!customYouTubeId && (
              <div className="mt-4 space-y-3">
                {/* Progress Bar (for storyboard scenes) */}
                {!isLocalVideo && (
                  <div className="w-full h-3.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
                    <motion.div
                      animate={{ width: `${progressPercent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#FFD166] via-[#FF6B6B] to-[#38BDF8]"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <PushButton
                      variant={isPlaying ? "sunny" : "mint"}
                      size="lg"
                      silent
                      onClick={handleTogglePlay}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-6 h-6 fill-current" />
                          <span>Jeda Video</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-6 h-6 fill-current" />
                          <span>Putar Video</span>
                        </>
                      )}
                    </PushButton>

                    <PushButton
                      variant="sky"
                      size="lg"
                      silent
                      onClick={handleRestart}
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Ulangi</span>
                    </PushButton>
                  </div>

                  {!isLocalVideo && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound("pop");
                        if (voiceActive) stopSpeaking();
                        setVoiceActive((v) => !v);
                      }}
                      className={`push-btn min-h-[48px] px-4 py-2 rounded-2xl border-2 border-b-4 font-heading font-bold text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer ${
                        voiceActive
                          ? "bg-[#E0F2FE] border-[#0284C7] text-[#075985]"
                          : "bg-slate-700 border-slate-600 text-slate-200"
                      }`}
                    >
                      <Volume2 className="w-5 h-5" />
                      <span>
                        {voiceActive ? "Suara Narator: Aktif" : "Suara Narator: Mati"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Active Video Details */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 border-b-[6px] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading font-bold text-2xl text-slate-900">
                {activeLesson.title}
              </h2>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-heading font-bold text-sm">
                ⏱️ {activeLesson.duration}
              </span>
            </div>
            <p className="text-lg font-semibold text-slate-700 mt-2">
              {activeLesson.description}
            </p>
          </div>
        </div>

        {/* Right Playlist */}
        <aside className="lg:col-span-4 rounded-[2rem] bg-white border-2 border-amber-200 border-b-[8px] p-4 sm:p-5 space-y-3 clay-surface">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-heading font-bold text-xl text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Daftar Putar ({VIDEO_LESSONS.length} Video)</span>
            </h2>
            <span className="text-xs font-extrabold text-slate-500 uppercase">
              {hydrated ? progress.watchedVideos.length : 0}/{VIDEO_LESSONS.length} Ditonton
            </span>
          </div>

          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {VIDEO_LESSONS.map((lesson, idx) => {
              const energy = getEnergyById(lesson.energyId);
              const isSelected = lesson.id === activeLesson.id;
              const isWatched =
                hydrated && progress.watchedVideos.includes(lesson.id);
              const hasCustomYT =
                hydrated &&
                Boolean(extractYouTubeId(progress.customYouTubeUrls[lesson.id] ?? ""));

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  style={{
                    backgroundColor: isSelected ? energy.colors.bgSoft : "#FFFFFF",
                    borderColor: isSelected ? energy.colors.border : "#E2E8F0",
                  }}
                  className={`w-full text-left rounded-2xl border-2 p-3 flex items-center gap-3 transition-all cursor-pointer hover:scale-[1.01] ${
                    isSelected ? "border-b-4 shadow-sm" : "hover:bg-slate-50"
                  }`}
                >
                  <div
                    style={{ backgroundColor: energy.colors.bgSoft }}
                    className="w-14 h-14 rounded-2xl border border-slate-200 flex items-center justify-center text-2xl shrink-0 overflow-hidden"
                  >
                    <EnergyImageSlot
                      src={lesson.localVideoSrc ? "/images/hero-mascot.png" : energy.image}
                      alt={lesson.title}
                      emojiFallback={lesson.localVideoSrc ? "🎬" : energy.emoji}
                      bgColor={energy.colors.bgSoft}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-500">
                        #{idx + 1} • {lesson.duration}
                      </span>
                      {lesson.localVideoSrc && !hasCustomYT && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          MP4
                        </span>
                      )}
                      {hasCustomYT && (
                        <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">
                          YouTube
                        </span>
                      )}
                    </div>
                    <p className="font-heading font-bold text-base text-slate-900 truncate">
                      {lesson.title}
                    </p>
                  </div>

                  {isWatched && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
