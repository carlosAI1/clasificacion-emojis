"use client";

import { Severity } from "@/types/content";

/** Franjas de calificación soportadas (de ERI a +21) */
export type AgeBracket = "eri" | 0 | 7 | 12 | 16 | 18 | 21;

/** Metadatos visibles del timbre sintetizado asociado a cada franja de edad */
export interface AgeSoundMeta {
  bracket: AgeBracket;
  name: string;
  emoji: string;
  description: string;
}

export const AGE_SOUND_META: Record<AgeBracket, AgeSoundMeta> = {
  eri: {
    bracket: "eri",
    name: "Caja musical",
    emoji: "🎀",
    description: "Melodía dulce y cristalina especialmente para la infancia",
  },
  0: {
    bracket: 0,
    name: "Arpa luminosa",
    emoji: "✨",
    description: "Arpegio cristalino y ligero para todos los públicos",
  },
  7: {
    bracket: 7,
    name: "Kalimba suave",
    emoji: "🪵",
    description: "Doble pulso cálido de madera y notas alegres",
  },
  12: {
    bracket: 12,
    name: "Campana cristal",
    emoji: "🔔",
    description: "Timbre limpio de vidrio con armónicos nítidos",
  },
  16: {
    bracket: 16,
    name: "Tensión moderna",
    emoji: "⚡",
    description: "Pulso firme con armónico menor de advertencia",
  },
  18: {
    bracket: 18,
    name: "Sub-grave cine",
    emoji: "🎬",
    description: "Impacto grave cinematográfico y campana oscura",
  },
  21: {
    bracket: 21,
    name: "Eco profundo",
    emoji: "🌑",
    description: "Doble sub-grave resonante y brillo metálico intenso",
  },
};

export function normalizeAgeBracket(ageInput: number | string): AgeBracket {
  if (typeof ageInput === "string") {
    const upper = ageInput.trim().toUpperCase();
    if (upper === "ERI") return "eri";
    const digits = upper.replace(/\D/g, "");
    const num = digits ? parseInt(digits, 10) : 0;
    return normalizeAgeBracket(num);
  }
  if (ageInput >= 21) return 21;
  if (ageInput >= 18) return 18;
  if (ageInput >= 16) return 16;
  if (ageInput >= 12) return 12;
  if (ageInput >= 7) return 7;
  return 0;
}

/**
 * Motor de síntesis de audio en tiempo real basado en Web Audio API.
 * Genera sonidos cristalinos y musicales sincronizados con cada etapa de la barra
 * sin necesidad de descargar archivos MP3/WAV externos.
 */
class LiquidGlassSoundEngine {
  private ctx: AudioContext | null = null;

  /** Inicializa o reanuda el AudioContext tras la primera interacción del usuario */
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

  /** Plays a unique signature sound linked to each age rating circle */
  playCirclePop(ageInput: AgeBracket | number | string) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bracket = normalizeAgeBracket(ageInput);

    switch (bracket) {
      case "eri": {
        // Caja musical: delicate music-box chime (G5 -> B5 -> D6 -> G6)
        [783.99, 987.77, 1174.66, 1567.98].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          const start = now + i * 0.05;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.065, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.36);
        });
        break;
      }

      case 0: {
        // Arpa luminosa: bright 3-note ascending celesta triad (C5-E5-G5)
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          const start = now + i * 0.055;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.08, start + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.38);
        });
        break;
      }

      case 7: {
        // Kalimba suave: bouncy woody double-tap (G4 -> D5)
        [392.0, 587.33].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          const start = now + i * 0.075;
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.99, start + 0.22);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.11, start + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.26);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.28);
        });
        break;
      }

      case 12: {
        // Campana cristal: clear translucent glass bell with high harmonic
        const main = ctx.createOscillator();
        const harmonic = ctx.createOscillator();
        const gain = ctx.createGain();
        const hGain = ctx.createGain();
        main.type = "sine";
        harmonic.type = "sine";
        main.frequency.setValueAtTime(587.33, now); // D5
        harmonic.frequency.setValueAtTime(1760.0, now); // A6
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.1, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        hGain.gain.setValueAtTime(0.001, now);
        hGain.gain.linearRampToValueAtTime(0.035, now + 0.01);
        hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        main.connect(gain);
        harmonic.connect(hGain);
        gain.connect(ctx.destination);
        hGain.connect(ctx.destination);
        main.start(now);
        harmonic.start(now);
        main.stop(now + 0.5);
        harmonic.stop(now + 0.24);
        break;
      }

      case 16: {
        // Tensión moderna: crisp minor tension ping + tight sub pulse
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(146.83, now);
        sub.frequency.exponentialRampToValueAtTime(98.0, now + 0.24);
        subGain.gain.setValueAtTime(0.001, now);
        subGain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.32);

        [329.63, 392.0].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          const start = now + i * 0.04;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.06, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.42);
        });
        break;
      }

      case 18: {
        // Sub-grave cine: deep cinematic boom + dark bell
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(110.0, now);
        sub.frequency.exponentialRampToValueAtTime(55.0, now + 0.48);
        subGain.gain.setValueAtTime(0.001, now);
        subGain.gain.linearRampToValueAtTime(0.19, now + 0.045);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.6);

        const bell = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bell.type = "triangle";
        bell.frequency.setValueAtTime(220.0, now);
        bellGain.gain.setValueAtTime(0.001, now);
        bellGain.gain.linearRampToValueAtTime(0.075, now + 0.03);
        bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
        bell.connect(bellGain);
        bellGain.connect(ctx.destination);
        bell.start(now);
        bell.stop(now + 0.65);
        break;
      }

      case 21: {
        // Eco profundo: dual-octave dark drop + eerie metallic resonance
        [82.41, 123.47].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + 0.56);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.14, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.7);
        });

        const metal = ctx.createOscillator();
        const metalGain = ctx.createGain();
        metal.type = "sine";
        metal.frequency.setValueAtTime(622.25, now + 0.03); // Eb5 tension
        metalGain.gain.setValueAtTime(0.001, now + 0.03);
        metalGain.gain.linearRampToValueAtTime(0.045, now + 0.06);
        metalGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        metal.connect(metalGain);
        metalGain.connect(ctx.destination);
        metal.start(now + 0.03);
        metal.stop(now + 0.58);
        break;
      }
    }
  }

  /** Soft glass expansion whoosh tuned to the age bracket */
  playGlassExpand(ageInput: AgeBracket | number | string) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bracket = normalizeAgeBracket(ageInput);
    const numericRank = bracket === "eri" ? -1 : bracket;

    const duration = numericRank >= 18 ? 0.36 : 0.26;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.42;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(numericRank >= 18 ? 2.2 : 3.4, now);
    const startFreq = numericRank >= 18 ? 300 : numericRank >= 12 ? 580 : 950;
    const endFreq = numericRank >= 18 ? 1150 : numericRank >= 12 ? 2100 : 3100;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration * 0.85);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  /** Warning chime whose scale & timbre match the linked age rating */
  playWarningChime(
    index: number,
    severity: Severity,
    ageInput: AgeBracket | number | string
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bracket = normalizeAgeBracket(ageInput);
    const numericRank = bracket === "eri" ? -1 : bracket;

    const scalesByAge: Record<AgeBracket, number[]> = {
      eri: [783.99, 880.0, 987.77, 1174.66, 1318.51, 1567.98], // Sweet G major music-box
      0: [659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51], // Bright C major high
      7: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5], // Warm C pentatonic
      12: [493.88, 587.33, 659.25, 739.99, 880.0, 987.77], // Crisp D major
      16: [329.63, 392.0, 440.0, 493.88, 587.33, 659.25], // E minor modern
      18: [261.63, 293.66, 311.13, 392.0, 440.0, 523.25], // C minor cinematic
      21: [220.0, 246.94, 261.63, 311.13, 329.63, 392.0], // Deep dark minor
    };

    const scale = scalesByAge[bracket];
    const freq = scale[index % scale.length];

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = numericRank === 7 || numericRank >= 16 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    const overtoneMult = severity === "extremo" ? 2.0 : 3.0;
    overtone.frequency.setValueAtTime(freq * overtoneMult, now);

    const peakGain = severity === "extremo" ? 0.09 : 0.072;
    const decay = numericRank >= 18 ? 0.44 : numericRank <= 7 ? 0.3 : 0.36;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.linearRampToValueAtTime(peakGain * 0.24, now + 0.014);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.45);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.02);
    overtone.stop(now + decay * 0.45 + 0.02);
  }

  /** Resolving chord tailored to the age bracket */
  playCompleteChord(ageInput: AgeBracket | number | string) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bracket = normalizeAgeBracket(ageInput);

    const chordsByAge: Record<AgeBracket, number[]> = {
      eri: [783.99, 987.77, 1174.66],
      0: [523.25, 659.25, 783.99, 1046.5],
      7: [523.25, 659.25, 783.99],
      12: [440.0, 587.33, 739.99],
      16: [329.63, 392.0, 493.88],
      18: [261.63, 311.13, 392.0],
      21: [220.0, 261.63, 329.63],
    };

    const notes = chordsByAge[bracket];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const start = now + i * 0.025;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.03, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.56);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  }

  /** Soft airy fade-out shimmer when the bar disappears during content playback */
  playGlassExit() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.45);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }
}

export const soundEngine = new LiquidGlassSoundEngine();
