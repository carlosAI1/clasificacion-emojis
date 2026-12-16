"use client";

import { Severity } from "@/types/content";

export type SoundProfileId = "crystal" | "cinema" | "arcade" | "minimal";

export interface SoundProfileMeta {
  id: SoundProfileId;
  label: string;
  emoji: string;
  description: string;
}

export const SOUND_PROFILES: SoundProfileMeta[] = [
  {
    id: "crystal",
    label: "Cristal",
    emoji: "🫧",
    description: "Gotas de cristal y brillo suave",
  },
  {
    id: "cinema",
    label: "Cine",
    emoji: "🎬",
    description: "Graves cálidos y campana cinematográfica",
  },
  {
    id: "arcade",
    label: "Synth",
    emoji: "🎹",
    description: "Arpegio sintético brillante",
  },
  {
    id: "minimal",
    label: "Minimal",
    emoji: "✨",
    description: "Pulsos táctiles suaves y discretos",
  },
];

class LiquidGlassSoundEngine {
  private ctx: AudioContext | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Plays a distinct pitch/timbre when the colored numbered circle enters */
  playCirclePop(ageNumber: number, profile: SoundProfileId = "crystal") {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Distinct tonal root per age bracket: higher/lighter for 0-7, deeper/richer for 18-21
    const rootFreq =
      ageNumber >= 21
        ? 98.0 // G2
        : ageNumber >= 18
          ? 110.0 // A2
          : ageNumber >= 16
            ? 130.81 // C3
            : ageNumber >= 14
              ? 146.83 // D3
              : ageNumber >= 12
                ? 164.81 // E3
                : ageNumber >= 7
                  ? 196.0 // G3
                  : 220.0; // A3

    if (profile === "cinema") {
      // Deep warm cinema sub-swell + low brass-like triangle harmonic
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(rootFreq * 0.9, now);
      sub.frequency.exponentialRampToValueAtTime(rootFreq * 0.55, now + 0.45);
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.18, now + 0.06);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      sub.connect(subGain);
      subGain.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.58);

      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = "triangle";
      bell.frequency.setValueAtTime(rootFreq * 3, now);
      bellGain.gain.setValueAtTime(0.001, now);
      bellGain.gain.linearRampToValueAtTime(0.07, now + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      bell.connect(bellGain);
      bellGain.connect(ctx.destination);
      bell.start(now);
      bell.stop(now + 0.62);
      return;
    }

    if (profile === "arcade") {
      // Crisp two-step synth chirp
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(rootFreq * 2.5, now);
      osc.frequency.setValueAtTime(rootFreq * 3.75, now + 0.07);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
      return;
    }

    if (profile === "minimal") {
      // Subtle warm wood/tactile tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(rootFreq * 2.8, now);
      osc.frequency.exponentialRampToValueAtTime(rootFreq * 1.4, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
      return;
    }

    // Default: "crystal" — velvety liquid glass pulse + harmonic shimmer
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(rootFreq * 1.25, now);
    subOsc.frequency.exponentialRampToValueAtTime(rootFreq * 0.8, now + 0.24);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.12, now + 0.035);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.32);

    const pingOsc = ctx.createOscillator();
    const pingGain = ctx.createGain();
    pingOsc.type = "sine";
    pingOsc.frequency.setValueAtTime(rootFreq * 4, now);
    pingOsc.frequency.exponentialRampToValueAtTime(rootFreq * 5, now + 0.14);
    pingGain.gain.setValueAtTime(0.001, now);
    pingGain.gain.linearRampToValueAtTime(0.075, now + 0.03);
    pingGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    pingOsc.connect(pingGain);
    pingGain.connect(ctx.destination);
    pingOsc.start(now);
    pingOsc.stop(now + 0.48);
  }

  /** Soft expansion shimmer matching the selected sound profile */
  playGlassExpand(profile: SoundProfileId = "crystal") {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (profile === "minimal") {
      return; // Keep minimal profile ultra-clean without noise sweep
    }

    const duration = profile === "cinema" ? 0.38 : 0.28;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(profile === "cinema" ? 2.0 : 3.2, now);
    filter.frequency.setValueAtTime(
      profile === "cinema" ? 320 : profile === "arcade" ? 900 : 600,
      now
    );
    filter.frequency.exponentialRampToValueAtTime(
      profile === "cinema" ? 1200 : profile === "arcade" ? 3200 : 2200,
      now + duration * 0.85
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  /** Rising musical chime for each warning (emoji + meaning) */
  playWarningChime(
    index: number,
    severity: Severity,
    profile: SoundProfileId = "crystal"
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const scales: Record<SoundProfileId, number[]> = {
      crystal: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66],
      cinema: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
      arcade: [587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98, 1760.0],
      minimal: [440.0, 493.88, 554.37, 659.25, 739.99, 880.0, 987.77],
    };

    const scale = scales[profile];
    const freq = scale[index % scale.length];

    if (profile === "minimal") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
      return;
    }

    if (profile === "arcade") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + 0.14);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
      return;
    }

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = profile === "cinema" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    const overtoneMult = severity === "extremo" ? 2.0 : 3.0;
    overtone.frequency.setValueAtTime(freq * overtoneMult, now);

    const peakGain = severity === "extremo" ? 0.095 : 0.075;
    const decay = profile === "cinema" ? 0.48 : 0.36;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.linearRampToValueAtTime(peakGain * 0.25, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.5);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.02);
    overtone.stop(now + decay * 0.5 + 0.02);
  }

  /** Soft resolving chord when the full single-line strip finishes */
  playCompleteChord(profile: SoundProfileId = "crystal") {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const chords: Record<SoundProfileId, number[]> = {
      crystal: [523.25, 659.25, 783.99],
      cinema: [293.66, 440.0, 587.33],
      arcade: [587.33, 880.0, 1174.66],
      minimal: [659.25, 880.0],
    };

    const notes = chords[profile];
    const duration = profile === "minimal" ? 0.25 : 0.58;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = profile === "arcade" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.025);

      gain.gain.setValueAtTime(0.001, now + i * 0.025);
      gain.gain.linearRampToValueAtTime(0.032, now + i * 0.025 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.025);
      osc.stop(now + duration + 0.03);
    });
  }
}

export const soundEngine = new LiquidGlassSoundEngine();
