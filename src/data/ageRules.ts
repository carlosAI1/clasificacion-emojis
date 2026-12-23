/**
 * @file ageRules.ts
 * @description Configuración de clasificaciones por edad (colores, etiquetas y descripciones)
 * y matriz de bloqueo de advertencias de contenido e intensidad máxima permitida por edad
 * para el Simulador Liquid Glass en modo Personalizado.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import { IntensityLevel, WarningEntry, WarningId } from "@/types/content";

export type AgeRatingId = "TP" | "+7" | "+10" | "+12" | "+14" | "+16" | "+18";

/** 0 indica que la advertencia está completamente bloqueada para esa edad. */
export type AllowedIntensity = 0 | IntensityLevel;

export interface AgeRatingConfig {
  id: AgeRatingId;
  label: string;
  title: string;
  description: string;
  /** Gradiente radial/lineal para el círculo de color en la barra Liquid Glass. */
  circleBg: string;
  circleBorder: string;
  circleGlow: string;
  textColor: string;
  accentHex: string;
  /** Nivel máximo permitido (0 = bloqueado) para cada una de las 12 advertencias. */
  maxByWarning: Record<WarningId, AllowedIntensity>;
}

export const AGE_RATINGS: AgeRatingConfig[] = [
  {
    id: "TP",
    label: "TP",
    title: "Todos los públicos",
    description:
      "Apta para cualquier edad. Solo permite menciones emocionales o visuales muy leves (Nv. 1).",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#67e8f9_0%,#06b6d4_52%,#0e7490_100%)]",
    circleBorder: "border-cyan-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(6,182,212,0.55),inset_0_2px_6px_rgba(255,255,255,0.55)]",
    textColor: "text-white",
    accentHex: "#06b6d4",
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
    },
  },
  {
    id: "+7",
    label: "+7",
    title: "Mayores de 7 años",
    description:
      "Aventura infantil y fantasía suave. Bloquea sexo, desnudez, lenguaje soez y sustancias.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#6ee7b7_0%,#10b981_52%,#047857_100%)]",
    circleBorder: "border-emerald-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(16,185,129,0.55),inset_0_2px_6px_rgba(255,255,255,0.55)]",
    textColor: "text-white",
    accentHex: "#10b981",
    maxByWarning: {
      violencia: 1,
      terror: 1,
      sexual: 0,
      desnudez: 0,
      picante: 1,
      lenguaje: 0,
      sustancias: 0,
      salud_mental: 1,
      abuso: 1,
      estimulos: 2,
      guerra: 1,
      muerte: 2,
    },
  },
  {
    id: "+10",
    label: "+10",
    title: "Mayores de 10 años",
    description:
      "Acción juvenil y misterio moderado. Mantiene bloqueados sexo, desnudez y drogas/alcohol.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#bef264_0%,#84cc16_52%,#4d7c0f_100%)]",
    circleBorder: "border-lime-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(132,204,22,0.52),inset_0_2px_6px_rgba(255,255,255,0.55)]",
    textColor: "text-slate-950",
    accentHex: "#84cc16",
    maxByWarning: {
      violencia: 2,
      terror: 2,
      sexual: 0,
      desnudez: 0,
      picante: 1,
      lenguaje: 1,
      sustancias: 0,
      salud_mental: 2,
      abuso: 2,
      estimulos: 3,
      guerra: 2,
      muerte: 2,
    },
  },
  {
    id: "+12",
    label: "+12",
    title: "Mayores de 12 años",
    description:
      "Público preadolescente y juvenil. Permite tensión moderada y menciones leves a alcohol/tabaco.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fde047_0%,#f59e0b_55%,#b45309_100%)]",
    circleBorder: "border-amber-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(245,158,11,0.55),inset_0_2px_6px_rgba(255,255,255,0.55)]",
    textColor: "text-slate-950",
    accentHex: "#f59e0b",
    maxByWarning: {
      violencia: 2,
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
    },
  },
  {
    id: "+14",
    label: "+14",
    title: "Mayores de 14 años",
    description:
      "Adolescentes. Desbloquea todas las categorías con tope estricto en contenido sexual y desnudez (Nv. 1).",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fdba74_0%,#f97316_55%,#c2410c_100%)]",
    circleBorder: "border-orange-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(249,115,22,0.58),inset_0_2px_6px_rgba(255,255,255,0.52)]",
    textColor: "text-white",
    accentHex: "#f97316",
    maxByWarning: {
      violencia: 3,
      terror: 3,
      sexual: 1,
      desnudez: 1,
      picante: 2,
      lenguaje: 2,
      sustancias: 2,
      salud_mental: 3,
      abuso: 2,
      estimulos: 4,
      guerra: 3,
      muerte: 3,
    },
  },
  {
    id: "+16",
    label: "+16",
    title: "Mayores de 16 años",
    description:
      "Público maduro. Permite intensidad alta en drama, acción y desnudez artística, limitando sexo explícito.",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#fca5a5_0%,#ef4444_55%,#b91c1c_100%)]",
    circleBorder: "border-red-200/85",
    circleGlow:
      "shadow-[0_0_24px_rgba(239,68,68,0.6),inset_0_2px_6px_rgba(255,255,255,0.5)]",
    textColor: "text-white",
    accentHex: "#ef4444",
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
    },
  },
  {
    id: "+18",
    label: "+18",
    title: "Solo adultos",
    description:
      "Sin bloqueos de contenido. Todas las advertencias disponibles hasta intensidad Extrema (Nv. 4).",
    circleBg:
      "bg-[radial-gradient(circle_at_30%_25%,#f9a8d4_0%,#e11d48_52%,#881337_100%)]",
    circleBorder: "border-rose-200/90",
    circleGlow:
      "shadow-[0_0_26px_rgba(225,29,72,0.65),inset_0_2px_6px_rgba(255,255,255,0.5)]",
    textColor: "text-white",
    accentHex: "#e11d48",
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
 * Normaliza un texto de edad orientativa del catálogo (ej. "+10 → +16", "+14", "TP")
 * a un AgeRatingId válido para colorear el círculo en el simulador.
 */
export function resolveAgeRatingId(ageGuidance: string): AgeRatingId {
  const clean = ageGuidance.trim().toUpperCase();
  if (clean === "TP") return "TP";

  // Si tiene flecha de cambio de tono ("+10 → +16"), toma la edad máxima indicada
  const parts = clean.split("→").map((p) => p.trim());
  const target = parts[parts.length - 1];

  const valid: AgeRatingId[] = ["TP", "+7", "+10", "+12", "+14", "+16", "+18"];
  const exact = valid.find((v) => v === target);
  if (exact) return exact;

  const num = Number.parseInt(target.replace(/\D/g, ""), 10);
  if (Number.isNaN(num)) return "+14";
  if (num <= 6) return "TP";
  if (num <= 7) return "+7";
  if (num <= 10) return "+10";
  if (num <= 12) return "+12";
  if (num <= 14) return "+14";
  if (num <= 16) return "+16";
  return "+18";
}

/**
 * Devuelve la primera edad en la que se desbloquea una advertencia concreta (o un nivel concreto).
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
  return "+18";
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
