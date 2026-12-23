/**
 * @file warnings.ts
 * @description Configuración de formatos, catálogo de advertencias por emoji
 * y escala visual de 4 niveles de intensidad para las burbujas de colores.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import {
  IntensityConfig,
  IntensityLevel,
  MediaType,
  MediaTypeConfig,
  WarningCategory,
  WarningId,
} from "@/types/content";

export const MEDIA_TYPES: MediaTypeConfig[] = [
  {
    id: "cine",
    label: "Cine",
    singularLabel: "Película",
    emoji: "🎬",
    creatorLabel: "Dirección",
    accentClass: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
  },
  {
    id: "series",
    label: "Series",
    singularLabel: "Serie",
    emoji: "📺",
    creatorLabel: "Creación",
    accentClass: "bg-sky-500/15 text-sky-300 border-sky-400/30",
  },
  {
    id: "novelas",
    label: "Novelas",
    singularLabel: "Novela",
    emoji: "📖",
    creatorLabel: "Autoría",
    accentClass: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  },
  {
    id: "manga",
    label: "Manga",
    singularLabel: "Manga",
    emoji: "⛩️",
    creatorLabel: "Mangaka",
    accentClass: "bg-rose-500/15 text-rose-300 border-rose-400/30",
  },
  {
    id: "comics",
    label: "Cómics",
    singularLabel: "Cómic",
    emoji: "💥",
    creatorLabel: "Guion / Arte",
    accentClass: "bg-violet-500/15 text-violet-300 border-violet-400/30",
  },
];

export const MEDIA_TYPE_MAP: Record<MediaType, MediaTypeConfig> =
  MEDIA_TYPES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<MediaType, MediaTypeConfig>
  );

export const WARNING_CATEGORIES: WarningCategory[] = [
  {
    id: "violencia",
    emoji: "🩸",
    label: "Violencia y sangre",
    shortLabel: "Violencia",
    description: "Combates, heridas, gore, violencia física o brutalidad.",
  },
  {
    id: "terror",
    emoji: "😱",
    label: "Terror y tensión",
    shortLabel: "Terror",
    description: "Horror psicológico, sustos, atmósferas opresivas o monstruos.",
  },
  {
    id: "sexual",
    emoji: "🔞",
    label: "Contenido sexual",
    shortLabel: "Sexual",
    description: "Desnudez, escenas íntimas, erotismo o temáticas sexuales.",
  },
  {
    id: "lenguaje",
    emoji: "🤬",
    label: "Lenguaje explícito",
    shortLabel: "Lenguaje",
    description: "Insultos frecuentes, lenguaje malsonante o diálogos crudos.",
  },
  {
    id: "sustancias",
    emoji: "💊",
    label: "Drogas y alcohol",
    shortLabel: "Sustancias",
    description: "Consumo de alcohol, tabaco, drogas o dinámicas de adicción.",
  },
  {
    id: "salud_mental",
    emoji: "🧠",
    label: "Salud mental y trauma",
    shortLabel: "Salud mental",
    description: "Depresión, ansiedad, trauma, disociación o crisis emocionales.",
  },
  {
    id: "abuso",
    emoji: "💔",
    label: "Abuso y acoso",
    shortLabel: "Abuso",
    description: "Maltrato emocional o físico, acoso escolar, manipulación o opresión.",
  },
  {
    id: "estimulos",
    emoji: "⚡",
    label: "Luces y estímulos",
    shortLabel: "Estímulos",
    description: "Destellos rápidos, secuencias estroboscópicas o saturación sensorial.",
  },
  {
    id: "guerra",
    emoji: "⚔️",
    label: "Guerra y conflicto",
    shortLabel: "Guerra",
    description: "Conflictos armados, genocidio, regímenes autoritarios o distopía.",
  },
  {
    id: "muerte",
    emoji: "💀",
    label: "Muerte y duelo",
    shortLabel: "Duelo",
    description: "Fallecimientos relevantes, luto prolongado o pérdida traumática.",
  },
];

export const WARNING_MAP: Record<WarningId, WarningCategory> =
  WARNING_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<WarningId, WarningCategory>
  );

export const INTENSITY_LEVELS: IntensityConfig[] = [
  {
    level: 1,
    label: "Leve",
    shortLabel: "Nv. 1",
    description: "Presencia sutil, estilizada o menciones puntuales.",
    dotEmoji: "🟢",
    bubbleBg:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(110,231,183,0.75),rgba(16,185,129,0.42)_55%,rgba(5,150,105,0.68)_100%)]",
    bubbleBorder: "border-emerald-300/75",
    bubbleGlow: "shadow-[0_0_16px_rgba(16,185,129,0.45),inset_0_2px_6px_rgba(255,255,255,0.45)]",
    badgeBg: "bg-emerald-500/20 border-emerald-400/50",
    badgeText: "text-emerald-200",
    ringColor: "ring-emerald-400/50",
    barColor: "bg-emerald-400",
    accentHex: "#10b981",
  },
  {
    level: 2,
    label: "Moderada",
    shortLabel: "Nv. 2",
    description: "Apariciones claras en varias escenas o capítulos.",
    dotEmoji: "🟡",
    bubbleBg:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(253,224,71,0.82),rgba(245,158,11,0.48)_55%,rgba(217,119,6,0.72)_100%)]",
    bubbleBorder: "border-amber-300/80",
    bubbleGlow: "shadow-[0_0_18px_rgba(245,158,11,0.5),inset_0_2px_6px_rgba(255,255,255,0.48)]",
    badgeBg: "bg-amber-500/20 border-amber-400/50",
    badgeText: "text-amber-200",
    ringColor: "ring-amber-400/50",
    barColor: "bg-amber-400",
    accentHex: "#f59e0b",
  },
  {
    level: 3,
    label: "Intensa",
    shortLabel: "Nv. 3",
    description: "Frecuente, cruda o de alto impacto emocional y visual.",
    dotEmoji: "🟠",
    bubbleBg:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(253,186,116,0.85),rgba(249,115,22,0.58)_55%,rgba(234,88,12,0.8)_100%)]",
    bubbleBorder: "border-orange-300/85",
    bubbleGlow: "shadow-[0_0_20px_rgba(249,115,22,0.58),inset_0_2px_6px_rgba(255,255,255,0.45)]",
    badgeBg: "bg-orange-500/20 border-orange-400/55",
    badgeText: "text-orange-200",
    ringColor: "ring-orange-400/55",
    barColor: "bg-orange-500",
    accentHex: "#f97316",
  },
  {
    level: 4,
    label: "Extrema",
    shortLabel: "Nv. 4",
    description: "Explícita, gráfica o sostenida; máxima precaución.",
    dotEmoji: "🔴",
    bubbleBg:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(253,164,175,0.88),rgba(244,63,94,0.68)_55%,rgba(190,18,60,0.88)_100%)]",
    bubbleBorder: "border-rose-300/90",
    bubbleGlow: "shadow-[0_0_22px_rgba(244,63,94,0.68),inset_0_2px_6px_rgba(255,255,255,0.45)]",
    badgeBg: "bg-rose-500/20 border-rose-400/60",
    badgeText: "text-rose-200",
    ringColor: "ring-rose-500/60",
    barColor: "bg-rose-500",
    accentHex: "#f43f5e",
  },
];

export const INTENSITY_MAP: Record<IntensityLevel, IntensityConfig> =
  INTENSITY_LEVELS.reduce(
    (acc, item) => {
      acc[item.level] = item;
      return acc;
    },
    {} as Record<IntensityLevel, IntensityConfig>
  );

export function getMaxIntensity(warnings: { intensity: IntensityLevel }[]): IntensityLevel | 0 {
  if (warnings.length === 0) return 0;
  return warnings.reduce<IntensityLevel>(
    (max, item) => (item.intensity > max ? item.intensity : max),
    1
  );
}
