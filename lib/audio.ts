"use client";

export type SoundEffect = "pop" | "chime" | "boing" | "fanfare" | "catch";

let audioCtx: AudioContext | null = null;
let globalMuted = false;
let activeRecordedAudio: HTMLAudioElement | null = null;

export function setAudioMuted(muted: boolean) {
  globalMuted = muted;
  if (muted) {
    stopSpeaking();
  }
}

export function isAudioMuted(): boolean {
  return globalMuted;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSound(effect: SoundEffect) {
  if (globalMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (effect === "pop") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
    return;
  }

  if (effect === "catch") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(990, now + 0.09);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
    return;
  }

  if (effect === "chime") {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const start = now + idx * 0.075;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.26);
    });
    return;
  }

  if (effect === "boing") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.24);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
    return;
  }

  if (effect === "fanfare") {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const start = now + idx * 0.09;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }
}

function notifyNarrationState(active: boolean) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("energy-narration-change", { detail: { active } })
    );
  }
}

export function stopSpeaking() {
  notifyNarrationState(false);
  if (activeRecordedAudio) {
    activeRecordedAudio.onended = null;
    activeRecordedAudio.onerror = null;
    activeRecordedAudio.pause();
    activeRecordedAudio.currentTime = 0;
    activeRecordedAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakIndonesian(
  text: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    callbacks?.onError?.();
    return false;
  }

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = 0.94;
  utterance.pitch = 1.08;

  const voices = window.speechSynthesis.getVoices();
  const indonesianVoice =
    voices.find((v) => v.lang.toLowerCase() === "id-id") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("id"));
  if (indonesianVoice) {
    utterance.voice = indonesianVoice;
  }

  utterance.onstart = () => {
    notifyNarrationState(true);
    callbacks?.onStart?.();
  };
  utterance.onend = () => {
    notifyNarrationState(false);
    callbacks?.onEnd?.();
  };
  utterance.onerror = () => {
    notifyNarrationState(false);
    callbacks?.onError?.();
  };

  window.speechSynthesis.speak(utterance);
  return true;
}

export function playEnergyNarration(
  audioUrl: string | undefined,
  fallbackText: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  stopSpeaking();

  if (typeof window !== "undefined" && audioUrl) {
    const audio = new Audio(audioUrl);
    activeRecordedAudio = audio;

    audio.onended = () => {
      if (activeRecordedAudio === audio) {
        activeRecordedAudio = null;
      }
      notifyNarrationState(false);
      callbacks?.onEnd?.();
    };

    audio.onerror = () => {
      if (activeRecordedAudio === audio) {
        activeRecordedAudio = null;
      }
      notifyNarrationState(false);
      speakIndonesian(fallbackText, callbacks);
    };

    notifyNarrationState(true);
    callbacks?.onStart?.();
    audio.play().catch(() => {
      if (activeRecordedAudio === audio) {
        activeRecordedAudio = null;
      }
      notifyNarrationState(false);
      speakIndonesian(fallbackText, callbacks);
    });
    return true;
  }

  return speakIndonesian(fallbackText, callbacks);
}
