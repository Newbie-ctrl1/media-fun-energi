"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { EnergyId, ENERGIES } from "@/lib/energy-data";
import { setAudioMuted } from "@/lib/audio";

export interface StudentProgress {
  masteredEnergies: EnergyId[];
  watchedVideos: string[];
  quizBestScore: number;
  quizAttempts: number;
  matchBestScore: number;
  customYouTubeUrls: Record<string, string>;
  muted: boolean;
}

const DEFAULT_PROGRESS: StudentProgress = {
  masteredEnergies: [],
  watchedVideos: [],
  quizBestScore: 0,
  quizAttempts: 0,
  matchBestScore: 0,
  customYouTubeUrls: {},
  muted: false,
};

const STORAGE_KEY = "petualangan_energi_progress_v1";

let cachedRaw: string | null = null;
let cachedParsed: StudentProgress = DEFAULT_PROGRESS;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function readProgressSnapshot(): StudentProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_PROGRESS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    cachedParsed = {
      ...DEFAULT_PROGRESS,
      ...parsed,
      masteredEnergies: Array.isArray(parsed.masteredEnergies)
        ? parsed.masteredEnergies
        : [],
      watchedVideos: Array.isArray(parsed.watchedVideos)
        ? parsed.watchedVideos
        : [],
      customYouTubeUrls:
        parsed.customYouTubeUrls && typeof parsed.customYouTubeUrls === "object"
          ? parsed.customYouTubeUrls
          : {},
    };
    return cachedParsed;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function getServerProgressSnapshot(): StudentProgress {
  return DEFAULT_PROGRESS;
}

function subscribeProgress(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function subscribeHydrated() {
  return () => {};
}

interface ProgressContextValue {
  progress: StudentProgress;
  hydrated: boolean;
  totalStars: number;
  masteredCount: number;
  toggleMasteredEnergy: (id: EnergyId) => boolean;
  markVideoWatched: (videoId: string) => void;
  recordQuizScore: (score: number) => void;
  recordMatchScore: (score: number) => void;
  setCustomYouTubeUrl: (videoId: string, url: string) => void;
  toggleMute: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const progress = useSyncExternalStore(
    subscribeProgress,
    readProgressSnapshot,
    getServerProgressSnapshot
  );

  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  useEffect(() => {
    setAudioMuted(progress.muted);
  }, [progress.muted]);

  const persist = useCallback(
    (updater: (prev: StudentProgress) => StudentProgress) => {
      const current = readProgressSnapshot();
      const next = updater(current);
      try {
        const serialized = JSON.stringify(next);
        localStorage.setItem(STORAGE_KEY, serialized);
        cachedRaw = serialized;
        cachedParsed = next;
      } catch {
        // Ignore storage errors
      }
      emitChange();
    },
    []
  );

  const toggleMasteredEnergy = useCallback(
    (id: EnergyId): boolean => {
      let newlyMastered = false;
      persist((prev) => {
        if (prev.masteredEnergies.includes(id)) {
          return prev;
        }
        newlyMastered = true;
        return {
          ...prev,
          masteredEnergies: [...prev.masteredEnergies, id],
        };
      });
      return newlyMastered;
    },
    [persist]
  );

  const markVideoWatched = useCallback(
    (videoId: string) => {
      persist((prev) => {
        if (prev.watchedVideos.includes(videoId)) return prev;
        return {
          ...prev,
          watchedVideos: [...prev.watchedVideos, videoId],
        };
      });
    },
    [persist]
  );

  const recordQuizScore = useCallback(
    (score: number) => {
      persist((prev) => ({
        ...prev,
        quizBestScore: Math.max(prev.quizBestScore, score),
        quizAttempts: prev.quizAttempts + 1,
      }));
    },
    [persist]
  );

  const recordMatchScore = useCallback(
    (score: number) => {
      persist((prev) => ({
        ...prev,
        matchBestScore: Math.max(prev.matchBestScore, score),
      }));
    },
    [persist]
  );

  const setCustomYouTubeUrl = useCallback(
    (videoId: string, url: string) => {
      persist((prev) => ({
        ...prev,
        customYouTubeUrls: {
          ...prev.customYouTubeUrls,
          [videoId]: url,
        },
      }));
    },
    [persist]
  );

  const toggleMute = useCallback(() => {
    persist((prev) => {
      const nextMuted = !prev.muted;
      setAudioMuted(nextMuted);
      return {
        ...prev,
        muted: nextMuted,
      };
    });
  }, [persist]);

  const resetProgress = useCallback(() => {
    setAudioMuted(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      cachedRaw = null;
      cachedParsed = DEFAULT_PROGRESS;
    } catch {
      // Ignore
    }
    emitChange();
  }, []);

  const quizStars = Math.floor(progress.quizBestScore / 2);
  const matchStars =
    progress.matchBestScore >= 9
      ? 3
      : progress.matchBestScore >= 5
        ? 2
        : progress.matchBestScore > 0
          ? 1
          : 0;

  const totalStars =
    progress.masteredEnergies.length + quizStars + matchStars;

  const masteredCount = Math.min(
    progress.masteredEnergies.length,
    ENERGIES.length
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        hydrated,
        totalStars,
        masteredCount,
        toggleMasteredEnergy,
        markVideoWatched,
        recordQuizScore,
        recordMatchScore,
        setCustomYouTubeUrl,
        toggleMute,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return ctx;
}
