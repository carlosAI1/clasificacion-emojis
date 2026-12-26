/**
 * @file ageSounds.ts
 * @description Motor de síntesis Web Audio API para avisos sonoros cinematográficos y
 * tipo broadcast vinculados a cada clasificación de edad española (TP, 7, 12, 16 y 18).
 * Combina múltiples osciladores desafinados, envolventes de filtro paso bajo, subgraves,
 * compresión dinámica y reverberación estéreo generada por algoritmo, sin archivos externos.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { AgeRatingId } from "@/data/ageRules";

interface SynthVoice {
  freq: number;
  start: number;
  duration: number;
  gain: number;
  type: OscillatorType;
  /** Armónico secundario opcional (ej. 2 = octava, 1.5 = quinta). */
  harmonicRatio?: number;
  harmonicGain?: number;
  /** Desafinación estéreo sutil en cents para cuerpo analógico. */
  detuneCents?: number;
  /** Frecuencia inicial y final del filtro paso bajo (barrido natural). */
  filterStart: number;
  filterEnd: number;
  filterQ?: number;
  attack?: number;
  /** Deslizamiento opcional de tono (pitch glide) al final de la nota. */
  endFreq?: number;
}

interface AgeSoundPreset {
  reverbMix: number;
  voices: SynthVoice[];
}

const AGE_PRESETS: Record<AgeRatingId, AgeSoundPreset> = {
  // TP (Verde): arpegio cristalino cálido + colchón armónico Cmaj9 luminoso
  TP: {
    reverbMix: 0.34,
    voices: [
      // Colchón suave de fondo
      {
        freq: 261.63, // C4
        start: 0,
        duration: 0.9,
        gain: 0.08,
        type: "triangle",
        detuneCents: 6,
        filterStart: 900,
        filterEnd: 420,
        attack: 0.06,
      },
      {
        freq: 392.0, // G4
        start: 0.02,
        duration: 0.88,
        gain: 0.06,
        type: "sine",
        detuneCents: -5,
        filterStart: 1200,
        filterEnd: 520,
        attack: 0.07,
      },
      // Arpegio tipo campana/marimba brillante
      {
        freq: 523.25, // C5
        start: 0,
        duration: 0.42,
        gain: 0.13,
        type: "triangle",
        harmonicRatio: 2,
        harmonicGain: 0.35,
        filterStart: 3600,
        filterEnd: 900,
        attack: 0.008,
      },
      {
        freq: 659.25, // E5
        start: 0.08,
        duration: 0.44,
        gain: 0.12,
        type: "triangle",
        harmonicRatio: 2,
        harmonicGain: 0.35,
        filterStart: 4000,
        filterEnd: 1000,
        attack: 0.008,
      },
      {
        freq: 783.99, // G5
        start: 0.16,
        duration: 0.48,
        gain: 0.12,
        type: "triangle",
        harmonicRatio: 2,
        harmonicGain: 0.3,
        filterStart: 4400,
        filterEnd: 1100,
        attack: 0.008,
      },
      {
        freq: 1046.5, // C6
        start: 0.25,
        duration: 0.62,
        gain: 0.11,
        type: "sine",
        harmonicRatio: 1.5,
        harmonicGain: 0.2,
        filterStart: 5200,
        filterEnd: 1400,
        attack: 0.01,
      },
    ],
  },

  // 7 (Azul): motivo aventurero y enérgico en Re mayor con brillo armónico
  "7": {
    reverbMix: 0.32,
    voices: [
      {
        freq: 293.66, // D4
        start: 0,
        duration: 0.8,
        gain: 0.09,
        type: "triangle",
        detuneCents: 7,
        filterStart: 1100,
        filterEnd: 460,
        attack: 0.04,
      },
      {
        freq: 587.33, // D5
        start: 0,
        duration: 0.34,
        gain: 0.13,
        type: "sawtooth",
        harmonicRatio: 2,
        harmonicGain: 0.22,
        filterStart: 2800,
        filterEnd: 700,
        filterQ: 2.2,
        attack: 0.006,
      },
      {
        freq: 739.99, // F#5
        start: 0.09,
        duration: 0.36,
        gain: 0.12,
        type: "triangle",
        harmonicRatio: 2,
        harmonicGain: 0.3,
        filterStart: 3600,
        filterEnd: 950,
        attack: 0.008,
      },
      {
        freq: 880.0, // A5
        start: 0.18,
        duration: 0.56,
        gain: 0.13,
        type: "triangle",
        harmonicRatio: 1.5,
        harmonicGain: 0.25,
        detuneCents: -6,
        filterStart: 4200,
        filterEnd: 1100,
        attack: 0.008,
      },
      {
        freq: 1174.66, // D6
        start: 0.27,
        duration: 0.58,
        gain: 0.09,
        type: "sine",
        filterStart: 5000,
        filterEnd: 1600,
        attack: 0.012,
      },
    ],
  },

  // 12 (Amarillo): ident moderno tipo streaming/TV (acorde cristalino Em9 + acento limpio)
  "12": {
    reverbMix: 0.38,
    voices: [
      // Base moderna con cuerpo
      {
        freq: 164.81, // E3
        start: 0,
        duration: 0.92,
        gain: 0.11,
        type: "triangle",
        detuneCents: 5,
        filterStart: 800,
        filterEnd: 280,
        attack: 0.03,
      },
      {
        freq: 246.94, // B3
        start: 0.02,
        duration: 0.88,
        gain: 0.09,
        type: "sawtooth",
        detuneCents: -7,
        filterStart: 1200,
        filterEnd: 380,
        filterQ: 1.4,
        attack: 0.04,
      },
      {
        freq: 369.99, // F#4
        start: 0.04,
        duration: 0.85,
        gain: 0.08,
        type: "triangle",
        detuneCents: 8,
        filterStart: 1800,
        filterEnd: 520,
        attack: 0.05,
      },
      // Motivo informativo de dos pulsos cristalinos
      {
        freq: 493.88, // B4
        start: 0.06,
        duration: 0.42,
        gain: 0.12,
        type: "triangle",
        harmonicRatio: 2,
        harmonicGain: 0.28,
        filterStart: 3200,
        filterEnd: 850,
        attack: 0.008,
      },
      {
        freq: 659.25, // E5
        start: 0.22,
        duration: 0.68,
        gain: 0.13,
        type: "sine",
        harmonicRatio: 2,
        harmonicGain: 0.22,
        filterStart: 3800,
        filterEnd: 900,
        attack: 0.01,
      },
    ],
  },

  // 16 (Naranja): aviso tenso cinematográfico (acorde menor atmosférico + pulso descendente)
  "16": {
    reverbMix: 0.44,
    voices: [
      // Subgrave contenido
      {
        freq: 110.0, // A2
        start: 0,
        duration: 1.05,
        gain: 0.16,
        type: "sine",
        endFreq: 98.0,
        filterStart: 320,
        filterEnd: 140,
        attack: 0.025,
      },
      // Pad menor oscuro filtrado
      {
        freq: 220.0, // A3
        start: 0,
        duration: 1.0,
        gain: 0.1,
        type: "sawtooth",
        detuneCents: 9,
        filterStart: 1100,
        filterEnd: 260,
        filterQ: 2.0,
        attack: 0.035,
      },
      {
        freq: 261.63, // C4 (tercera menor)
        start: 0.03,
        duration: 0.96,
        gain: 0.085,
        type: "sawtooth",
        detuneCents: -9,
        filterStart: 1050,
        filterEnd: 280,
        filterQ: 1.8,
        attack: 0.045,
      },
      // Pulso de advertencia descendente
      {
        freq: 440.0, // A4
        start: 0.04,
        duration: 0.36,
        gain: 0.1,
        type: "triangle",
        harmonicRatio: 1.5,
        harmonicGain: 0.18,
        filterStart: 2200,
        filterEnd: 520,
        attack: 0.01,
      },
      {
        freq: 329.63, // E4
        start: 0.24,
        duration: 0.72,
        gain: 0.11,
        type: "triangle",
        detuneCents: -5,
        filterStart: 1900,
        filterEnd: 380,
        attack: 0.012,
      },
    ],
  },

  // 18 (Rojo): ident grave de cine adulto (impacto subgrave + metales oscuros + campana tensa)
  "18": {
    reverbMix: 0.5,
    voices: [
      // Golpe subgrave profundo con caída
      {
        freq: 82.41, // E2
        start: 0,
        duration: 1.25,
        gain: 0.22,
        type: "sine",
        endFreq: 55.0, // A1
        filterStart: 240,
        filterEnd: 95,
        attack: 0.015,
      },
      // Metales sintéticos oscuros desafinados
      {
        freq: 146.83, // D3
        start: 0,
        duration: 1.18,
        gain: 0.11,
        type: "sawtooth",
        detuneCents: 12,
        filterStart: 950,
        filterEnd: 190,
        filterQ: 2.6,
        attack: 0.03,
      },
      {
        freq: 146.83, // D3 espejo estéreo
        start: 0,
        duration: 1.18,
        gain: 0.11,
        type: "sawtooth",
        detuneCents: -12,
        filterStart: 900,
        filterEnd: 180,
        filterQ: 2.6,
        attack: 0.03,
      },
      // Intervalo tenso de segunda menor / quinta oscura
      {
        freq: 220.0, // A3
        start: 0.06,
        duration: 1.05,
        gain: 0.08,
        type: "triangle",
        harmonicRatio: 1.414, // tritono sutil
        harmonicGain: 0.16,
        filterStart: 1200,
        filterEnd: 240,
        attack: 0.04,
      },
      // Acento metálico grave en segundo tiempo
      {
        freq: 293.66, // D4
        start: 0.22,
        duration: 0.9,
        gain: 0.09,
        type: "triangle",
        harmonicRatio: 2.756, // parcial inarmónico tipo campana oscura
        harmonicGain: 0.14,
        filterStart: 1800,
        filterEnd: 320,
        attack: 0.01,
      },
    ],
  },
};

let sharedAudioCtx: AudioContext | null = null;
let sharedReverb: ConvolverNode | null = null;
let sharedCompressor: DynamicsCompressorNode | null = null;

function createReverbImpulse(
  ctx: AudioContext,
  durationSeconds = 1.1,
  decay = 2.6
): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSeconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Ruido suavizado (filtro paso bajo simple) para cola cálida sin siseo áspero
      const white = Math.random() * 2 - 1;
      lastOut = lastOut * 0.72 + white * 0.28;
      data[i] = lastOut * env;
    }
  }
  return impulse;
}

function getAudioEngine(): {
  ctx: AudioContext;
  compressor: DynamicsCompressorNode;
  reverb: ConvolverNode;
} | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();

    sharedCompressor = sharedAudioCtx.createDynamicsCompressor();
    sharedCompressor.threshold.setValueAtTime(-14, sharedAudioCtx.currentTime);
    sharedCompressor.knee.setValueAtTime(18, sharedAudioCtx.currentTime);
    sharedCompressor.ratio.setValueAtTime(4, sharedAudioCtx.currentTime);
    sharedCompressor.attack.setValueAtTime(0.005, sharedAudioCtx.currentTime);
    sharedCompressor.release.setValueAtTime(0.18, sharedAudioCtx.currentTime);
    sharedCompressor.connect(sharedAudioCtx.destination);

    sharedReverb = sharedAudioCtx.createConvolver();
    sharedReverb.buffer = createReverbImpulse(sharedAudioCtx, 1.1, 2.6);
  }

  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }

  if (!sharedCompressor || !sharedReverb) return null;
  return {
    ctx: sharedAudioCtx,
    compressor: sharedCompressor,
    reverb: sharedReverb,
  };
}

/**
 * Reproduce un aviso sonoro rico con capas armónicas y reverberación estéreo
 * asociado a la clasificación de edad indicada.
 */
export function playAgeSound(ageId: AgeRatingId): void {
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, compressor, reverb } = engine;
  const preset = AGE_PRESETS[ageId];
  const now = ctx.currentTime + 0.01;

  // Bus seco y bus con reverberación para esta reproducción
  const dryBus = ctx.createGain();
  dryBus.gain.setValueAtTime(0.9, now);
  dryBus.connect(compressor);

  const wetBus = ctx.createGain();
  wetBus.gain.setValueAtTime(preset.reverbMix, now);
  reverb.connect(wetBus);
  wetBus.connect(compressor);

  // Limpia la conexión temporal del wetBus al terminar la cola de reverberación
  const maxVoiceEnd = preset.voices.reduce(
    (max, v) => Math.max(max, v.start + v.duration),
    0.8
  );
  window.setTimeout(
    () => {
      try {
        reverb.disconnect(wetBus);
        wetBus.disconnect();
        dryBus.disconnect();
      } catch {
        // Ignora si ya estaba desconectado
      }
    },
    Math.ceil((maxVoiceEnd + 1.3) * 1000)
  );

  for (const voice of preset.voices) {
    const startTime = now + voice.start;
    const attack = voice.attack ?? 0.015;
    const attackEnd = startTime + attack;
    const endTime = startTime + voice.duration;

    // Filtro paso bajo con envolvente suave
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(voice.filterQ ?? 1.0, startTime);
    filter.frequency.setValueAtTime(voice.filterStart, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(60, voice.filterEnd),
      endTime
    );

    // Envolvente de volumen sin clics
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(voice.gain, attackEnd);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    filter.connect(gainNode);
    gainNode.connect(dryBus);
    gainNode.connect(reverb);

    // Oscilador principal
    const osc = ctx.createOscillator();
    osc.type = voice.type;
    osc.frequency.setValueAtTime(voice.freq, startTime);
    if (voice.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(voice.endFreq, endTime);
    }
    if (voice.detuneCents) {
      osc.detune.setValueAtTime(voice.detuneCents, startTime);
    }
    osc.connect(filter);
    osc.start(startTime);
    osc.stop(endTime + 0.03);

    // Armónico secundario opcional para brillo o textura metálica
    if (voice.harmonicRatio && voice.harmonicGain) {
      const harmOsc = ctx.createOscillator();
      const harmGain = ctx.createGain();
      harmOsc.type = "sine";
      harmOsc.frequency.setValueAtTime(
        voice.freq * voice.harmonicRatio,
        startTime
      );
      harmGain.gain.setValueAtTime(voice.harmonicGain, startTime);
      harmOsc.connect(harmGain);
      harmGain.connect(filter);
      harmOsc.start(startTime);
      harmOsc.stop(endTime + 0.03);
    }
  }
}
