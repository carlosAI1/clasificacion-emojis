/**
 * @file ageSounds.ts
 * @description Motor de síntesis cinematográfico (Web Audio API) para las 5 clasificaciones
 * de edad españolas (TP, 7, 12, 16 y 18). Combina impactos subgraves, barridos de aire
 * (whoosh/swell), cuerdas y metales orquestales con unísono estéreo, motivos de celesta o
 * campana oscura, saturación cálida tipo cinta, ecualización master, compresión y una
 * reverberación estéreo de gran sala de cine generada por algoritmo, sin archivos externos.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { AgeRatingId } from "@/data/ageRules";

interface SubImpact {
  /** Frecuencia inicial del golpe subgrave (Hz). */
  startFreq: number;
  /** Frecuencia final de caída subgrave (Hz). */
  endFreq: number;
  start: number;
  duration: number;
  gain: number;
  /** Golpe de ataque suave (click/thump) para presencia en altavoces pequeños. */
  punchGain?: number;
}

interface NoiseSwell {
  start: number;
  peakTime: number;
  duration: number;
  gain: number;
  freqStart: number;
  freqPeak: number;
  freqEnd: number;
  q?: number;
  pan?: number;
}

interface CinematicVoice {
  freq: number;
  start: number;
  duration: number;
  gain: number;
  type: OscillatorType;
  /** Número de voces en unísono (1 = simple, 2 = par estéreo, 3 = trío orquestal). */
  unison?: 1 | 2 | 3;
  /** Apertura de desafinación entre voces del unísono en cents. */
  detuneSpread?: number;
  /** Posición estéreo (-1 izquierda, 0 centro, +1 derecha). */
  pan?: number;
  /** Apertura estéreo adicional cuando unison > 1. */
  stereoWidth?: number;
  /** Parcial armónico opcional (2 = octava, 1.5 = quinta, 2.756 = campana). */
  harmonicRatio?: number;
  harmonicGain?: number;
  /** Evolución del filtro paso bajo: inicio -> pico (bloom) -> cola. */
  filterStart: number;
  filterPeak?: number;
  filterEnd: number;
  filterQ?: number;
  attack: number;
  /** Tiempo relativo de sostenido antes de la caída principal (0..1). */
  holdRatio?: number;
  /** Deslizamiento de tono opcional al final. */
  endFreq?: number;
}

interface AgeSoundPreset {
  reverbMix: number;
  dryMix: number;
  subImpact?: SubImpact;
  noiseSwells?: NoiseSwell[];
  voices: CinematicVoice[];
}

const AGE_PRESETS: Record<AgeRatingId, AgeSoundPreset> = {
  // TP (Verde): Cine familiar — apertura luminosa de cuerdas Cadd9 + brillo de celesta/arpa
  TP: {
    reverbMix: 0.46,
    dryMix: 0.86,
    subImpact: {
      startFreq: 130.81, // C3
      endFreq: 65.41, // C2
      start: 0.04,
      duration: 1.45,
      gain: 0.14,
      punchGain: 0.04,
    },
    noiseSwells: [
      {
        start: 0,
        peakTime: 0.24,
        duration: 0.85,
        gain: 0.045,
        freqStart: 420,
        freqPeak: 2200,
        freqEnd: 780,
        q: 1.2,
        pan: 0,
      },
    ],
    voices: [
      // Colchón orquestal cálido Cmaj9 ancho en estéreo
      {
        freq: 261.63, // C4
        start: 0.02,
        duration: 1.75,
        gain: 0.085,
        type: "sawtooth",
        unison: 3,
        detuneSpread: 11,
        stereoWidth: 0.65,
        filterStart: 320,
        filterPeak: 1450,
        filterEnd: 460,
        filterQ: 0.9,
        attack: 0.26,
        holdRatio: 0.32,
      },
      {
        freq: 392.0, // G4
        start: 0.05,
        duration: 1.7,
        gain: 0.075,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 9,
        stereoWidth: 0.75,
        filterStart: 420,
        filterPeak: 1700,
        filterEnd: 540,
        filterQ: 0.85,
        attack: 0.28,
        holdRatio: 0.32,
      },
      {
        freq: 493.88, // B4 (séptima mayor mágica)
        start: 0.1,
        duration: 1.65,
        gain: 0.055,
        type: "triangle",
        unison: 2,
        detuneSpread: 7,
        stereoWidth: 0.85,
        filterStart: 600,
        filterPeak: 2100,
        filterEnd: 720,
        attack: 0.32,
        holdRatio: 0.3,
      },
      // Motivo cristalino de celesta ascendente en estéreo
      {
        freq: 523.25, // C5
        start: 0.08,
        duration: 0.85,
        gain: 0.1,
        type: "triangle",
        pan: -0.35,
        harmonicRatio: 2,
        harmonicGain: 0.36,
        filterStart: 4200,
        filterEnd: 1100,
        attack: 0.008,
      },
      {
        freq: 659.25, // E5
        start: 0.18,
        duration: 0.9,
        gain: 0.095,
        type: "triangle",
        pan: -0.1,
        harmonicRatio: 2,
        harmonicGain: 0.34,
        filterStart: 4600,
        filterEnd: 1200,
        attack: 0.008,
      },
      {
        freq: 783.99, // G5
        start: 0.28,
        duration: 0.95,
        gain: 0.095,
        type: "triangle",
        pan: 0.2,
        harmonicRatio: 2,
        harmonicGain: 0.3,
        filterStart: 5000,
        filterEnd: 1300,
        attack: 0.008,
      },
      {
        freq: 1174.66, // D6 (novena luminosa final)
        start: 0.4,
        duration: 1.25,
        gain: 0.085,
        type: "sine",
        pan: 0.4,
        harmonicRatio: 1.5,
        harmonicGain: 0.2,
        filterStart: 5800,
        filterEnd: 1600,
        attack: 0.012,
      },
    ],
  },

  // 7 (Azul): Aventura cinematográfica — fanfarria cálida en Re mayor + timpani sub
  "7": {
    reverbMix: 0.44,
    dryMix: 0.88,
    subImpact: {
      startFreq: 146.83, // D3
      endFreq: 73.42, // D2
      start: 0.03,
      duration: 1.25,
      gain: 0.18,
      punchGain: 0.08,
    },
    noiseSwells: [
      {
        start: 0,
        peakTime: 0.16,
        duration: 0.72,
        gain: 0.055,
        freqStart: 360,
        freqPeak: 2400,
        freqEnd: 700,
        q: 1.1,
      },
    ],
    voices: [
      // Metales cálidos y cuerdas en Re mayor
      {
        freq: 146.83, // D3
        start: 0.02,
        duration: 1.65,
        gain: 0.1,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 10,
        stereoWidth: 0.5,
        filterStart: 280,
        filterPeak: 1200,
        filterEnd: 340,
        filterQ: 1.3,
        attack: 0.14,
        holdRatio: 0.34,
      },
      {
        freq: 220.0, // A3
        start: 0.04,
        duration: 1.6,
        gain: 0.085,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 12,
        stereoWidth: 0.7,
        filterStart: 380,
        filterPeak: 1550,
        filterEnd: 440,
        filterQ: 1.2,
        attack: 0.18,
        holdRatio: 0.34,
      },
      {
        freq: 369.99, // F#4
        start: 0.08,
        duration: 1.55,
        gain: 0.07,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 9,
        stereoWidth: 0.85,
        filterStart: 500,
        filterPeak: 1950,
        filterEnd: 560,
        filterQ: 1.0,
        attack: 0.22,
        holdRatio: 0.32,
      },
      // Motivo heroico de trompa/campana
      {
        freq: 587.33, // D5
        start: 0.05,
        duration: 0.55,
        gain: 0.11,
        type: "triangle",
        pan: -0.25,
        harmonicRatio: 2,
        harmonicGain: 0.28,
        filterStart: 3200,
        filterEnd: 850,
        attack: 0.01,
      },
      {
        freq: 880.0, // A5 (quinta heroica)
        start: 0.18,
        duration: 0.75,
        gain: 0.115,
        type: "triangle",
        unison: 2,
        detuneSpread: 6,
        pan: 0.15,
        stereoWidth: 0.4,
        harmonicRatio: 1.5,
        harmonicGain: 0.22,
        filterStart: 3800,
        filterEnd: 980,
        attack: 0.012,
      },
      {
        freq: 1174.66, // D6 (octava culminante)
        start: 0.33,
        duration: 1.15,
        gain: 0.095,
        type: "sine",
        pan: 0.35,
        harmonicRatio: 2,
        harmonicGain: 0.16,
        filterStart: 4800,
        filterEnd: 1350,
        attack: 0.014,
      },
    ],
  },

  // 12 (Amarillo): Ident Prestige Streaming / Sci-Fi — pulso profundo Em9 + resonancia cristalina
  "12": {
    reverbMix: 0.52,
    dryMix: 0.85,
    subImpact: {
      startFreq: 110.0, // A2
      endFreq: 55.0, // A1 -> peso cinematográfico
      start: 0.04,
      duration: 1.6,
      gain: 0.22,
      punchGain: 0.09,
    },
    noiseSwells: [
      {
        start: 0,
        peakTime: 0.14,
        duration: 0.9,
        gain: 0.06,
        freqStart: 240,
        freqPeak: 1900,
        freqEnd: 460,
        q: 1.4,
      },
    ],
    voices: [
      // Cama sintética/orquestal Em9 ancha con bloom de filtro
      {
        freq: 164.81, // E3
        start: 0.02,
        duration: 1.9,
        gain: 0.1,
        type: "sawtooth",
        unison: 3,
        detuneSpread: 12,
        stereoWidth: 0.7,
        filterStart: 220,
        filterPeak: 1150,
        filterEnd: 290,
        filterQ: 1.6,
        attack: 0.16,
        holdRatio: 0.36,
      },
      {
        freq: 246.94, // B3
        start: 0.05,
        duration: 1.85,
        gain: 0.085,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 10,
        stereoWidth: 0.85,
        filterStart: 300,
        filterPeak: 1450,
        filterEnd: 360,
        filterQ: 1.4,
        attack: 0.2,
        holdRatio: 0.35,
      },
      {
        freq: 369.99, // F#4 (novena elegante)
        start: 0.09,
        duration: 1.8,
        gain: 0.075,
        type: "triangle",
        unison: 2,
        detuneSpread: 8,
        stereoWidth: 0.9,
        filterStart: 500,
        filterPeak: 1900,
        filterEnd: 480,
        attack: 0.24,
        holdRatio: 0.34,
      },
      // Firma sonora de dos pulsos cristalinos tipo ident de estudio
      {
        freq: 493.88, // B4
        start: 0.1,
        duration: 0.82,
        gain: 0.11,
        type: "triangle",
        pan: -0.28,
        harmonicRatio: 2,
        harmonicGain: 0.3,
        filterStart: 3400,
        filterEnd: 780,
        attack: 0.008,
      },
      {
        freq: 659.25, // E5
        start: 0.32,
        duration: 1.35,
        gain: 0.115,
        type: "sine",
        unison: 2,
        detuneSpread: 5,
        pan: 0.28,
        stereoWidth: 0.35,
        harmonicRatio: 2,
        harmonicGain: 0.24,
        filterStart: 4200,
        filterEnd: 880,
        attack: 0.01,
      },
    ],
  },

  // 16 (Naranja): Thriller cinematográfico — impacto grave + cuerdas/metales tensos en La menor + campana descendente
  "16": {
    reverbMix: 0.56,
    dryMix: 0.86,
    subImpact: {
      startFreq: 105.0,
      endFreq: 44.0, // Sub-drop de thriller
      start: 0.03,
      duration: 1.85,
      gain: 0.28,
      punchGain: 0.13,
    },
    noiseSwells: [
      {
        start: 0,
        peakTime: 0.12,
        duration: 1.15,
        gain: 0.075,
        freqStart: 180,
        freqPeak: 1450,
        freqEnd: 280,
        q: 1.8,
      },
    ],
    voices: [
      // Chelos y metales graves oscuros en La menor
      {
        freq: 110.0, // A2
        start: 0.03,
        duration: 2.05,
        gain: 0.12,
        type: "sawtooth",
        unison: 3,
        detuneSpread: 14,
        stereoWidth: 0.65,
        filterStart: 190,
        filterPeak: 980,
        filterEnd: 210,
        filterQ: 2.1,
        attack: 0.14,
        holdRatio: 0.36,
      },
      {
        freq: 220.0, // A3
        start: 0.05,
        duration: 1.95,
        gain: 0.095,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 13,
        stereoWidth: 0.82,
        filterStart: 260,
        filterPeak: 1200,
        filterEnd: 250,
        filterQ: 1.9,
        attack: 0.2,
        holdRatio: 0.35,
      },
      {
        freq: 261.63, // C4 (tercera menor dramática)
        start: 0.1,
        duration: 1.9,
        gain: 0.08,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 11,
        stereoWidth: 0.9,
        filterStart: 280,
        filterPeak: 1120,
        filterEnd: 260,
        filterQ: 1.8,
        attack: 0.26,
        holdRatio: 0.32,
      },
      // Motivo tenso descendente (quinta -> cuarta -> tensión)
      {
        freq: 440.0, // A4
        start: 0.08,
        duration: 0.65,
        gain: 0.095,
        type: "triangle",
        pan: -0.32,
        harmonicRatio: 1.5,
        harmonicGain: 0.18,
        filterStart: 2200,
        filterEnd: 480,
        attack: 0.012,
      },
      {
        freq: 329.63, // E4
        start: 0.34,
        duration: 1.3,
        gain: 0.105,
        type: "triangle",
        unison: 2,
        detuneSpread: 7,
        pan: 0.3,
        stereoWidth: 0.4,
        harmonicRatio: 2.0,
        harmonicGain: 0.14,
        filterStart: 1850,
        filterEnd: 340,
        attack: 0.014,
      },
    ],
  },

  // 18 (Rojo): Cine adulto / IMAX Dark BRAAAM — boom sísmico + metales monumentales + campana oscura
  "18": {
    reverbMix: 0.62,
    dryMix: 0.88,
    subImpact: {
      startFreq: 116.54, // Bb2
      endFreq: 36.71, // D1 (subgrave profundo de sala IMAX)
      start: 0.02,
      duration: 2.35,
      gain: 0.34,
      punchGain: 0.17,
    },
    noiseSwells: [
      {
        start: 0,
        peakTime: 0.09,
        duration: 1.45,
        gain: 0.095,
        freqStart: 140,
        freqPeak: 1250,
        freqEnd: 220,
        q: 1.6,
      },
    ],
    voices: [
      // BRAAAM monumental grave (D2) en trío desafinado
      {
        freq: 73.42, // D2
        start: 0.02,
        duration: 2.35,
        gain: 0.15,
        type: "sawtooth",
        unison: 3,
        detuneSpread: 16,
        stereoWidth: 0.6,
        filterStart: 160,
        filterPeak: 780,
        filterEnd: 150,
        filterQ: 2.6,
        attack: 0.09,
        holdRatio: 0.4,
      },
      // Metales orquestales oscuros en octava (D3) muy anchos
      {
        freq: 146.83, // D3
        start: 0.03,
        duration: 2.25,
        gain: 0.12,
        type: "sawtooth",
        unison: 3,
        detuneSpread: 18,
        stereoWidth: 0.92,
        filterStart: 220,
        filterPeak: 1150,
        filterEnd: 190,
        filterQ: 2.4,
        attack: 0.12,
        holdRatio: 0.38,
      },
      // Quinta sombría con sutil tensión inarmónica
      {
        freq: 220.0, // A3
        start: 0.08,
        duration: 2.05,
        gain: 0.075,
        type: "sawtooth",
        unison: 2,
        detuneSpread: 14,
        stereoWidth: 0.85,
        harmonicRatio: 1.414, // tritono cinematográfico sutil
        harmonicGain: 0.15,
        filterStart: 260,
        filterPeak: 1050,
        filterEnd: 220,
        filterQ: 2.0,
        attack: 0.22,
        holdRatio: 0.34,
      },
      // Campana metálica oscura en segundo tiempo
      {
        freq: 293.66, // D4
        start: 0.3,
        duration: 1.75,
        gain: 0.09,
        type: "triangle",
        pan: 0.22,
        harmonicRatio: 2.756, // parcial inarmónico tipo campana de catedral
        harmonicGain: 0.2,
        filterStart: 2100,
        filterEnd: 300,
        attack: 0.01,
      },
    ],
  },
};

interface AudioEngine {
  ctx: AudioContext;
  masterIn: GainNode;
  reverb: ConvolverNode;
  noiseBuffer: AudioBuffer;
}

let sharedEngine: AudioEngine | null = null;
let activePlayback: { dry: GainNode; wet: GainNode } | null = null;

/**
 * Curva suave de saturación analógica (tanh) para aportar calidez cinematográfica
 * a metales, cuerdas y subgraves sin distorsión digital áspera.
 */
function createWarmSaturationCurve(drive = 1.45): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  const norm = Math.tanh(drive);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / (samples - 1) - 1;
    curve[i] = Math.tanh(x * drive) / norm;
  }
  return curve;
}

/**
 * Genera una respuesta al impulso estéreo de gran sala de cine (2.6s)
 * con reflexiones tempranas discretas y caída cálida progresiva en agudos.
 */
function createCinemaHallImpulse(
  ctx: AudioContext,
  durationSeconds = 2.6,
  decay = 2.85
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  // Reflexiones tempranas simulando paredes laterales y techo de sala de cine
  const earlyTaps = [
    { ms: 16, gainL: 0.42, gainR: 0.28 },
    { ms: 27, gainL: 0.24, gainR: 0.4 },
    { ms: 41, gainL: 0.3, gainR: 0.22 },
    { ms: 58, gainL: 0.18, gainR: 0.26 },
  ];

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    const preDelaySamples = Math.floor(sampleRate * 0.018);

    for (let i = preDelaySamples; i < length; i++) {
      const t = (i - preDelaySamples) / (length - preDelaySamples);
      const env = Math.pow(1 - t, decay);
      const white = Math.random() * 2 - 1;
      // Amortiguación progresiva de agudos (el aire de una gran sala absorbe brillo al decaer)
      const damp = 0.62 + t * 0.3;
      lp1 = lp1 * damp + white * (1 - damp);
      lp2 = lp2 * 0.55 + lp1 * 0.45;
      data[i] = lp2 * env * 0.85;
    }

    for (const tap of earlyTaps) {
      const idx = Math.floor((tap.ms / 1000) * sampleRate);
      if (idx < length) {
        data[idx] += ch === 0 ? tap.gainL : tap.gainR;
      }
    }
  }
  return impulse;
}

/**
 * Buffer reutilizable de ruido rosa suavizado para barridos de aire (whoosh/swell).
 */
function createPinkNoiseBuffer(ctx: AudioContext, durationSeconds = 2.0): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSeconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.14;
  }
  return buffer;
}

function getAudioEngine(): AudioEngine | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedEngine) {
    const ctx = new AudioCtx();

    // Cadena master cinematográfica: entrada -> calidez analógica -> EQ -> limitador -> salida
    const masterIn = ctx.createGain();
    masterIn.gain.setValueAtTime(0.95, ctx.currentTime);

    const saturator = ctx.createWaveShaper();
    saturator.curve = createWarmSaturationCurve(1.45);
    saturator.oversample = "2x";

    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = "lowshelf";
    lowShelf.frequency.setValueAtTime(95, ctx.currentTime);
    lowShelf.gain.setValueAtTime(2.6, ctx.currentTime);

    const airShelf = ctx.createBiquadFilter();
    airShelf.type = "highshelf";
    airShelf.frequency.setValueAtTime(5500, ctx.currentTime);
    airShelf.gain.setValueAtTime(1.5, ctx.currentTime);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-13, ctx.currentTime);
    compressor.knee.setValueAtTime(16, ctx.currentTime);
    compressor.ratio.setValueAtTime(4.5, ctx.currentTime);
    compressor.attack.setValueAtTime(0.004, ctx.currentTime);
    compressor.release.setValueAtTime(0.22, ctx.currentTime);

    masterIn.connect(saturator);
    saturator.connect(lowShelf);
    lowShelf.connect(airShelf);
    airShelf.connect(compressor);
    compressor.connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = createCinemaHallImpulse(ctx, 2.6, 2.85);
    reverb.connect(masterIn);

    const noiseBuffer = createPinkNoiseBuffer(ctx, 2.0);

    sharedEngine = { ctx, masterIn, reverb, noiseBuffer };
  }

  if (sharedEngine.ctx.state === "suspended") {
    sharedEngine.ctx.resume().catch(() => {});
  }

  return sharedEngine;
}

function createStereoNode(ctx: AudioContext, pan: number): AudioNode {
  if (typeof ctx.createStereoPanner === "function") {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), ctx.currentTime);
    return panner;
  }
  return ctx.createGain();
}

/**
 * Reproduce un aviso sonoro cinematográfico con impacto subgrave, barrido de aire,
 * capas orquestales en estéreo y reverberación de gran sala de cine.
 */
export function playAgeSound(ageId: AgeRatingId): void {
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, masterIn, reverb, noiseBuffer } = engine;
  const preset = AGE_PRESETS[ageId];
  const now = ctx.currentTime + 0.015;

  // Atenúa suavemente la reproducción anterior para evitar solapamientos sucios
  if (activePlayback) {
    const prev = activePlayback;
    try {
      for (const bus of [prev.dry, prev.wet]) {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
        bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      }
    } catch {
      // Ignora si ya estaba liberado
    }
  }

  const playbackBus = ctx.createGain();
  playbackBus.gain.setValueAtTime(1, now);
  playbackBus.connect(masterIn);

  const dryBus = ctx.createGain();
  dryBus.gain.setValueAtTime(preset.dryMix, now);
  dryBus.connect(playbackBus);

  const wetSend = ctx.createGain();
  wetSend.gain.setValueAtTime(preset.reverbMix, now);
  const wetGate = ctx.createGain();
  wetGate.gain.setValueAtTime(1, now);
  wetSend.connect(wetGate);
  wetGate.connect(reverb);

  activePlayback = { dry: playbackBus, wet: wetGate };

  let maxEnd = 1.2;

  // 1. Impacto subgrave cinematográfico (boom / sub-drop)
  if (preset.subImpact) {
    const sub = preset.subImpact;
    const startTime = now + sub.start;
    const endTime = startTime + sub.duration;
    maxEnd = Math.max(maxEnd, sub.start + sub.duration);

    const subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(sub.startFreq, startTime);
    subOsc.frequency.exponentialRampToValueAtTime(
      Math.max(28, sub.endFreq),
      startTime + sub.duration * 0.42
    );
    subOsc.frequency.exponentialRampToValueAtTime(
      Math.max(26, sub.endFreq * 0.92),
      endTime
    );

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, startTime);
    subGain.gain.linearRampToValueAtTime(sub.gain, startTime + 0.018);
    subGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    subOsc.connect(subGain);
    subGain.connect(dryBus);
    // Envío muy sutil del sub a la sala para cohesión sin embarrar graves
    const subReverbTap = ctx.createGain();
    subReverbTap.gain.setValueAtTime(0.18, startTime);
    subGain.connect(subReverbTap);
    subReverbTap.connect(wetSend);

    subOsc.start(startTime);
    subOsc.stop(endTime + 0.04);

    // Golpe transitorio cálido (presencia en móviles y portátiles)
    if (sub.punchGain) {
      const punchOsc = ctx.createOscillator();
      punchOsc.type = "triangle";
      punchOsc.frequency.setValueAtTime(sub.startFreq * 2.1, startTime);
      punchOsc.frequency.exponentialRampToValueAtTime(
        Math.max(45, sub.endFreq * 1.15),
        startTime + 0.14
      );

      const punchFilter = ctx.createBiquadFilter();
      punchFilter.type = "lowpass";
      punchFilter.frequency.setValueAtTime(420, startTime);
      punchFilter.frequency.exponentialRampToValueAtTime(110, startTime + 0.16);

      const punchGain = ctx.createGain();
      punchGain.gain.setValueAtTime(0.0001, startTime);
      punchGain.gain.linearRampToValueAtTime(sub.punchGain, startTime + 0.006);
      punchGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

      punchOsc.connect(punchFilter);
      punchFilter.connect(punchGain);
      punchGain.connect(dryBus);
      punchGain.connect(wetSend);

      punchOsc.start(startTime);
      punchOsc.stop(startTime + 0.2);
    }
  }

  // 2. Barridos de aire / atmósfera (whoosh / swell)
  if (preset.noiseSwells) {
    for (const swell of preset.noiseSwells) {
      const startTime = now + swell.start;
      const peakTime = startTime + swell.peakTime;
      const endTime = startTime + swell.duration;
      maxEnd = Math.max(maxEnd, swell.start + swell.duration);

      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(swell.q ?? 1.4, startTime);
      bp.frequency.setValueAtTime(swell.freqStart, startTime);
      bp.frequency.exponentialRampToValueAtTime(swell.freqPeak, peakTime);
      bp.frequency.exponentialRampToValueAtTime(
        Math.max(90, swell.freqEnd),
        endTime
      );

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(swell.gain, peakTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

      const panner = createStereoNode(ctx, swell.pan ?? 0);

      src.connect(bp);
      bp.connect(gainNode);
      gainNode.connect(panner);
      panner.connect(dryBus);
      panner.connect(wetSend);

      src.start(startTime);
      src.stop(endTime + 0.05);
    }
  }

  // 3. Voces orquestales, metales y motivos melódicos con unísono estéreo
  for (const voice of preset.voices) {
    const startTime = now + voice.start;
    const attackEnd = startTime + voice.attack;
    const endTime = startTime + voice.duration;
    const holdEnd =
      attackEnd + (endTime - attackEnd) * (voice.holdRatio ?? 0.12);
    maxEnd = Math.max(maxEnd, voice.start + voice.duration);

    const unisonCount = voice.unison ?? 1;
    const detuneSpread = voice.detuneSpread ?? 0;
    const basePan = voice.pan ?? 0;
    const stereoWidth = voice.stereoWidth ?? 0;

    // Filtro paso bajo con apertura expresiva (bloom) + cierre cálido
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(voice.filterQ ?? 1.0, startTime);
    filter.frequency.setValueAtTime(voice.filterStart, startTime);
    if (voice.filterPeak) {
      filter.frequency.exponentialRampToValueAtTime(voice.filterPeak, attackEnd);
    }
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(60, voice.filterEnd),
      endTime
    );

    const envGain = ctx.createGain();
    envGain.gain.setValueAtTime(0.0001, startTime);
    envGain.gain.linearRampToValueAtTime(voice.gain, attackEnd);
    if (voice.holdRatio && voice.holdRatio > 0) {
      envGain.gain.linearRampToValueAtTime(voice.gain * 0.86, holdEnd);
    }
    envGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    filter.connect(envGain);

    // Enrutamiento estéreo
    const voicePanner = createStereoNode(ctx, basePan);
    envGain.connect(voicePanner);
    voicePanner.connect(dryBus);
    voicePanner.connect(wetSend);

    // Osciladores en unísono con leve desafinación y apertura estéreo
    const perOscGain = 1 / Math.sqrt(unisonCount);
    for (let u = 0; u < unisonCount; u++) {
      const normalized =
        unisonCount === 1 ? 0 : (u / (unisonCount - 1)) * 2 - 1; // -1..+1
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.setValueAtTime(voice.freq, startTime);
      if (voice.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(voice.endFreq, endTime);
      }
      if (detuneSpread > 0) {
        osc.detune.setValueAtTime(normalized * detuneSpread, startTime);
      }

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(perOscGain, startTime);

      if (unisonCount > 1 && stereoWidth > 0) {
        const subPan = createStereoNode(
          ctx,
          basePan + normalized * stereoWidth * 0.5
        );
        osc.connect(oscGain);
        oscGain.connect(subPan);
        subPan.connect(filter);
      } else {
        osc.connect(oscGain);
        oscGain.connect(filter);
      }

      osc.start(startTime);
      osc.stop(endTime + 0.04);
    }

    // Parcial armónico / campana opcional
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
      harmOsc.stop(endTime + 0.04);
    }
  }

  // Libera los buses temporales tras finalizar la cola de sala de cine
  window.setTimeout(
    () => {
      try {
        wetSend.disconnect();
        wetGate.disconnect();
        dryBus.disconnect();
        playbackBus.disconnect();
        if (activePlayback?.dry === playbackBus) {
          activePlayback = null;
        }
      } catch {
        // Ignora si ya estaba desconectado
      }
    },
    Math.ceil((maxEnd + 2.8) * 1000)
  );
}
