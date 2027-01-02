/**
 * @file ageRules.ts
 * @description Sistema oficial de clasificación por edades según la normativa española
 * vigente (ICAA / CNMC, sin ERI ni 13 y sin signo +): TP (Verde), 7 (Azul), 12 (Amarillo),
 * 16 (Naranja) y 18 (Rojo), junto con la matriz de bloqueo de advertencias e
 * intensidad máxima permitida por edad para el Simulador Liquid Glass.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { IntensityLevel, WarningEntry, WarningId } from "@/types/content";

/** Tramos oficiales vigentes en España sin signo + (sin ERI ni 13). */
export type AgeRatingId = "TP" | "7" | "12" | "16" | "18";

/** 0 indica que la advertencia está completamente bloqueada para esa edad. */
export type AllowedIntensity = 0 | IntensityLevel;

export interface AgeRatingConfig {
  id: AgeRatingId;
  label: string;
  title: string;
  shortTitle: string;
  description: string;
  /** Gradiente radial para la burbuja de edad según el color oficial de la normativa española. */
  circleBg: string;
  circleBorder: string;
  circleGlow: string;
  textColor: string;
  accentHex: string;
  /** Nivel máximo permitido (0 = bloqueado) para cada una de las 16 advertencias. */
  maxByWarning: Record<WarningId, AllowedIntensity>;
}

export const AGE_RATINGS: AgeRatingConfig[] = [
  {
    id: "TP",
    label: "TP",
    title: "Todos los públicos",
    shortTitle: "Todos",
    description:
      "Apta para todos los públicos (Verde). Solo permite menciones emocionales o visuales muy leves (Nv. 1).",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#86efac_0%,#22c55e_52%,#15803d_100%)]",
    circleBorder: "border-green-200/90",
    circleGlow:
      "shadow-[0_3px_10px_rgba(0,0,0,0.34),inset_0_1px_3px_rgba(255,255,255,0.25)]",
    textColor: "text-white",
    accentHex: "#22c55e",
    maxByWarning: {
      violencia: 0,
      terror: 1,
      sexual: 0,
      desnudez: 0,
      picante: 0,
      lenguaje: 0,
      sustancias: 0,
      salud_mental: 1,
      abuso: 0,
      estimulos: 1,
      guerra: 1,
      muerte: 1,
      secuestro_esclavitud: 0,
      tortura: 0,
      bdsm: 0,
      catastrofes: 1,
    },
  },
  {
    id: "7",
    label: "7",
    title: "No recomendada para menores de 7 años",
    shortTitle: "Desde 7",
    description:
      "Público infantil y juvenil inicial (Azul). Bloquea contenido sexual, desnudez, lenguaje soez y sustancias.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#7dd3fc_0%,#0284c7_52%,#1d4ed8_100%)]",
    circleBorder: "border-sky-200/90",
    circleGlow:
      "shadow-[0_3px_10px_rgba(0,0,0,0.34),inset_0_1px_3px_rgba(255,255,255,0.25)]",
    textColor: "text-white",
    accentHex: "#0ea5e9",
    maxByWarning: {
      violencia: 1,
      terror: 1,
      sexual: 0,
      desnudez: 0,
      picante: 1,
      lenguaje: 0,
      sustancias: 0,
      salud_mental: 2,
      abuso: 1,
      estimulos: 3,
      guerra: 1,
      muerte: 2,
      secuestro_esclavitud: 1,
      tortura: 0,
      bdsm: 0,
      catastrofes: 2,
    },
  },
  {
    id: "12",
    label: "12",
    title: "No recomendada para menores de 12 años",
    shortTitle: "Desde 12",
    description:
      "Público preadolescente y juvenil (Amarillo). Permite acción y tensión moderadas, con bloqueo estricto de sexo y desnudez.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fde047_0%,#eab308_52%,#b45309_100%)]",
    circleBorder: "border-yellow-200/90",
    circleGlow:
      "shadow-[0_3px_10px_rgba(0,0,0,0.34),inset_0_1px_3px_rgba(255,255,255,0.25)]",
    textColor: "text-white",
    accentHex: "#eab308",
    maxByWarning: {
      violencia: 3,
      terror: 2,
      sexual: 0,
      desnudez: 0,
      picante: 2,
      lenguaje: 2,
      sustancias: 1,
      salud_mental: 2,
      abuso: 2,
      estimulos: 3,
      guerra: 2,
      muerte: 3,
      secuestro_esclavitud: 2,
      tortura: 0,
      bdsm: 0,
      catastrofes: 3,
    },
  },
  {
    id: "16",
    label: "16",
    title: "No recomendada para menores de 16 años",
    shortTitle: "Desde 16",
    description:
      "Público adolescente maduro y adulto (Naranja). Desbloquea todas las categorías limitando el contenido sexual explícito.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fdba74_0%,#f97316_55%,#c2410c_100%)]",
    circleBorder: "border-orange-200/90",
    circleGlow:
      "shadow-[0_3px_10px_rgba(0,0,0,0.34),inset_0_1px_3px_rgba(255,255,255,0.25)]",
    textColor: "text-white",
    accentHex: "#f97316",
    maxByWarning: {
      violencia: 4,
      terror: 3,
      sexual: 2,
      desnudez: 3,
      picante: 3,
      lenguaje: 4,
      sustancias: 3,
      salud_mental: 4,
      abuso: 3,
      estimulos: 4,
      guerra: 4,
      muerte: 4,
      secuestro_esclavitud: 3,
      tortura: 2,
      bdsm: 1,
      catastrofes: 4,
    },
  },
  {
    id: "18",
    label: "18",
    title: "No recomendada para menores de 18 años",
    shortTitle: "Solo adultos",
    description:
      "Exclusivo para público adulto (Rojo). Sin bloqueos: todas las advertencias disponibles hasta intensidad Extrema (Nv. 4).",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fca5a5_0%,#ef4444_52%,#b91c1c_100%)]",
    circleBorder: "border-red-200/90",
    circleGlow:
      "shadow-[0_3px_10px_rgba(0,0,0,0.36),inset_0_1px_3px_rgba(255,255,255,0.25)]",
    textColor: "text-white",
    accentHex: "#ef4444",
    maxByWarning: {
      violencia: 4,
      terror: 4,
      sexual: 4,
      desnudez: 4,
      picante: 4,
      lenguaje: 4,
      sustancias: 4,
      salud_mental: 4,
      abuso: 4,
      estimulos: 4,
      guerra: 4,
      muerte: 4,
      secuestro_esclavitud: 4,
      tortura: 4,
      bdsm: 4,
      catastrofes: 4,
    },
  },
];

export const AGE_RATING_MAP: Record<AgeRatingId, AgeRatingConfig> =
  AGE_RATINGS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<AgeRatingId, AgeRatingConfig>
  );

/**
 * Normaliza un texto de edad orientativa del catálogo (ej. "7 → 16", "+12", "12", "TP")
 * a un AgeRatingId válido de la normativa española vigente sin signo + (TP, 7, 12, 16, 18).
 */
export function resolveAgeRatingId(ageGuidance: string): AgeRatingId {
  const clean = ageGuidance.trim().toUpperCase().replace(/\+/g, "");
  if (clean === "TP") return "TP";

  // Si tiene flecha de cambio de tono ("7 → 16"), toma la edad máxima indicada
  const parts = clean.split("→").map((p) => p.trim());
  const target = parts[parts.length - 1];

  const valid: AgeRatingId[] = ["TP", "7", "12", "16", "18"];
  const exact = valid.find((v) => v === target);
  if (exact) return exact;

  const num = Number.parseInt(target.replace(/\D/g, ""), 10);
  if (Number.isNaN(num)) return "12";
  if (num <= 6) return "TP";
  if (num <= 11) return "7";
  if (num <= 15) return "12";
  if (num <= 17) return "16";
  return "18";
}

/**
 * Elimina signos `+` heredados de clasificaciones antiguas (ej. "+7 → +16" -> "7 → 16").
 */
export function formatAgeLabel(ageGuidance: string): string {
  return ageGuidance.replace(/\+/g, "").trim();
}

/**
 * Analiza una clasificación de edad (simple como "12" o con cambio de tono como "7 → 16")
 * y devuelve la edad inicial, la final y si existe cambio de tono.
 */
export function parseAgeRange(ageGuidance: string): {
  start: AgeRatingConfig;
  end: AgeRatingConfig;
  isRange: boolean;
  label: string;
} {
  const label = formatAgeLabel(ageGuidance);
  const parts = label
    .split("→")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    const start = AGE_RATING_MAP[resolveAgeRatingId(parts[0])];
    const end = AGE_RATING_MAP[resolveAgeRatingId(parts[parts.length - 1])];
    return {
      start,
      end,
      isRange: start.id !== end.id,
      label: `${start.label} → ${end.label}`,
    };
  }

  const single = AGE_RATING_MAP[resolveAgeRatingId(label)];
  return {
    start: single,
    end: single,
    isRange: false,
    label: single.label,
  };
}

/**
 * Devuelve la primera edad de la normativa española en la que se desbloquea
 * una advertencia concreta (o un nivel concreto).
 */
export function getMinAgeForWarning(
  warningId: WarningId,
  minLevel: IntensityLevel = 1
): AgeRatingId {
  for (const age of AGE_RATINGS) {
    if (age.maxByWarning[warningId] >= minLevel) {
      return age.id;
    }
  }
  return "18";
}

/**
 * Aplica los bloqueos de edad sobre una lista de advertencias:
 * elimina las advertencias prohibidas para esa edad y ajusta las que superen la intensidad máxima.
 */
export function clampWarningsToAge(
  warnings: WarningEntry[],
  ageId: AgeRatingId
): {
  warnings: WarningEntry[];
  removedCount: number;
  clampedCount: number;
} {
  const rules = AGE_RATING_MAP[ageId].maxByWarning;
  const next: WarningEntry[] = [];
  let removedCount = 0;
  let clampedCount = 0;

  for (const entry of warnings) {
    const maxAllowed = rules[entry.warningId];
    if (maxAllowed === 0) {
      removedCount += 1;
      continue;
    }
    if (entry.intensity > maxAllowed) {
      clampedCount += 1;
      next.push({
        ...entry,
        intensity: maxAllowed as IntensityLevel,
      });
    } else {
      next.push(entry);
    }
  }

  return { warnings: next, removedCount, clampedCount };
}
