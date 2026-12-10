"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Film,
  Tv,
  CheckCircle2,
  Trash2,
  Link2,
} from "lucide-react";
import { VIDEO_LESSONS } from "@/lib/energy-data";
import { useProgress } from "@/components/ProgressProvider";
import { PushButton } from "@/components/PushButton";
import { playSound } from "@/lib/audio";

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
  const [isPlaying, setIsPlaying] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const [youtubeError, setYoutubeError] = useState("");

  const activeLesson = VIDEO_LESSONS[0];
  const savedCustomUrl = hydrated
    ? progress.customYouTubeUrls[activeLesson.id] ?? ""
    : "";
  const customYouTubeId = extractYouTubeId(savedCustomUrl);
  const youtubeInput = draftUrl ?? savedCustomUrl;
  const isWatched =
    hydrated && progress.watchedVideos.includes(activeLesson.id);

  const handleTogglePlay = () => {
    if (customYouTubeId || !videoRef.current) return;
    playSound("pop");

    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
      markVideoWatched(activeLesson.id);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleRestart = () => {
    if (customYouTubeId || !videoRef.current) return;
    playSound("pop");
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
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
  };

  const handleRemoveYouTube = () => {
    playSound("pop");
    setCustomYouTubeUrl(activeLesson.id, "");
    setDraftUrl("");
    setYoutubeError("");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-7">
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
            Tekan <strong>Putar Video</strong> dan tonton petualangan energi di
            sekitar kita!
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
                  <span>Ganti Video dengan Tautan YouTube</span>
                </h2>
                {customYouTubeId && (
                  <button
                    type="button"
                    onClick={handleRemoveYouTube}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 font-bold text-sm cursor-pointer hover:bg-rose-200"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Kembali ke Video Utama</span>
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
                  onChange={(e) => setDraftUrl(e.target.value)}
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

      {/* Main Cinema Player */}
      <section className="space-y-4">
        <div className="rounded-[2.2rem] bg-slate-900 border-4 border-slate-800 border-b-[10px] p-4 sm:p-5 shadow-2xl">
          <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-black border-2 border-slate-700">
            {customYouTubeId ? (
              <iframe
                title={activeLesson.title}
                src={`https://www.youtube-nocookie.com/embed/${customYouTubeId}?rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <video
                ref={videoRef}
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
            )}
          </div>

          {/* Big Kid-Friendly Cinema Controls */}
          {!customYouTubeId && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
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

              {isWatched && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-heading font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Sudah Ditonton</span>
                </span>
              )}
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
              🎬 {activeLesson.duration}
            </span>
          </div>
          <p className="text-lg font-semibold text-slate-700 mt-2">
            {activeLesson.description}
          </p>
        </div>
      </section>
    </div>
  );
}
