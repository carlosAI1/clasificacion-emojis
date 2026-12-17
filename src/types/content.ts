export type MediaType = "cine" | "serie" | "novela";

export type Severity = "leve" | "moderado" | "intenso" | "extremo";

export type EmojiClusterId =
  | "emocional-romance"
  | "terror-oscuridad"
  | "accion"
  | "sociedad-poder"
  | "psicologia-vulnerabilidad"
  | "cuerpo-entorno";

export type EmojiGroupId =
  | "violencia"
  | "salud-mental"
  | "spicy"
  | "sexual"
  | "sustancias"
  | "terror"
  | "sobrenatural"
  | "social"
  | "animales"
  | "sensorial"
  | "lenguaje"
  | "perdida"
  | "cautiverio"
  | "guerra"
  | "relaciones-toxicas"
  | "desastres"
  | "medico"
  | "fobias"
  | "poder"
  | "accidentes"
  | "menores"
  | "alimentacion"
  | "sectas"
  | "manipulacion"
  | "crimen"
  | "canibalismo"
  | "armas"
  | "embarazo"
  | "agua"
  | "apuestas";

export interface EmojiCluster {
  id: EmojiClusterId;
  label: string;
  description: string;
}

export interface EmojiWarningCategory {
  id: EmojiGroupId;
  clusterId: EmojiClusterId;
  emoji: string;
  label: string;
  shortLabel: string;
  description: string;
  examples: string[];
  accentHex: string;
  pillClasses: string;
  cardBorderClasses: string;
}

export interface MediaWarning {
  categoryId: EmojiGroupId;
  severity: Severity;
  summary: string;
  spoilerContext?: string;
}

export interface MediaPhase {
  id: string;
  label: string;
  years: string;
  ageRating: string;
  toneNote: string;
  warnings: MediaWarning[];
}

export interface MediaItem {
  id: string;
  title: string;
  originalTitle?: string;
  type: MediaType;
  year: number;
  creator: string;
  genres: string[];
  ageRating: string;
  synopsis: string;
  warnings: MediaWarning[];
  phases?: MediaPhase[];
  isCustom?: boolean;
}
