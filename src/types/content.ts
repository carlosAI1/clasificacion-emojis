/**
 * @file content.ts
 * @description Tipos de dominio para formatos culturales, advertencias por emoji,
 * niveles de intensidad y segmentos de cambio de tono.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

/** Formatos soportados por la plataforma de clasificación. */
export type MediaType = "cine" | "series" | "novelas" | "manga" | "comics";

/** Identificadores únicos de las categorías de advertencia por emoji. */
export type WarningId =
  | "violencia"
  | "terror"
  | "sexual"
  | "desnudez"
  | "picante"
  | "lenguaje"
  | "sustancias"
  | "salud_mental"
  | "abuso"
  | "estimulos"
  | "guerra"
  | "muerte"
  | "secuestro_esclavitud"
  | "tortura"
  | "bdsm";

/** Grupos generales para organizar las categorías de advertencia. */
export type WarningGroupId =
  | "violencia_conflicto"
  | "sexualidad_erotismo"
  | "psicologico_social"
  | "lenguaje_sustancias_estimulos";

export interface WarningGroup {
  id: WarningGroupId;
  label: string;
  description: string;
}

/**
 * 1 = Leve (Verde)
 * 2 = Moderada (Ámbar)
 * 3 = Intensa (Naranja)
 * 4 = Extrema (Rojo carmesí)
 */
export type IntensityLevel = 1 | 2 | 3 | 4;

export interface WarningCategory {
  id: WarningId;
  group: WarningGroupId;
  emoji: string;
  label: string;
  shortLabel: string;
  description: string;
  /** Ejemplos concretos por nivel de intensidad (1 a 4) para el glosario detallado. */
  levelExamples: Record<IntensityLevel, string>;
  /** Matiz sobre cómo suele manifestarse en cine, series, novelas, manga y cómics. */
  formatNotes: string;
}

export interface IntensityConfig {
  level: IntensityLevel;
  label: string;
  shortLabel: string;
  description: string;
  dotEmoji: string;
  // Tailwind classes & visual tokens for the colored bubble
  bubbleBg: string;
  bubbleBorder: string;
  bubbleGlow: string;
  badgeBg: string;
  badgeText: string;
  ringColor: string;
  barColor: string;
  accentHex: string;
}

export interface MediaTypeConfig {
  id: MediaType;
  label: string;
  singularLabel: string;
  emoji: string;
  creatorLabel: string;
  accentClass: string;
}

export interface WarningEntry {
  warningId: WarningId;
  intensity: IntensityLevel;
  note?: string;
}

export interface ContentSegment {
  id: string;
  label: string;
  subtitle?: string;
  ageGuidance?: string;
  warnings: WarningEntry[];
}

export interface MediaWork {
  id: string;
  title: string;
  mediaType: MediaType;
  year: number;
  creator: string;
  /** Estudio, productora o editorial principal (para filtros avanzados). */
  studio?: string;
  genre: string;
  ageGuidance: string;
  synopsis: string;
  accentGradient: string;
  /** Ruta local o URL del póster / portada principal de la obra. */
  posterUrl?: string;
  /** Ruta local o URL del fondo panorámico (backdrop) de la obra. */
  backdropUrl?: string;
  warnings: WarningEntry[];
  toneShiftNote?: string;
  segments?: ContentSegment[];
  isCustom?: boolean;
}
