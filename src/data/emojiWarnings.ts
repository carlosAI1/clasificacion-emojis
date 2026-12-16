import { EmojiWarningCategory, MediaType, Severity } from "@/types/content";

export const EMOJI_CATEGORIES: EmojiWarningCategory[] = [
  {
    id: "violencia",
    emoji: "🩸",
    label: "Violencia y Gore",
    shortLabel: "Violencia",
    description:
      "Escenas de combate explícito, sangre, tortura, armas, mutilaciones o violencia física intensa.",
    examples: [
      "Violencia gráfica y sangre",
      "Armas de fuego y tiroteos",
      "Tortura o crueldad física",
      "Violencia bélica",
    ],
    accentHex: "#ef4444",
    pillClasses:
      "bg-red-500/15 text-red-200 border-red-500/35 hover:bg-red-500/25",
    cardBorderClasses: "border-red-500/30 from-red-500/10 to-transparent",
  },
  {
    id: "salud-mental",
    emoji: "🧠",
    label: "Salud Mental y Trauma",
    shortLabel: "Salud mental",
    description:
      "Representación de depresión severa, ansiedad, autolesiones, abuso psicológico, manipulación o trastorno de estrés postraumático.",
    examples: [
      "Depresión y crisis emocionales",
      "Abuso psicológico o gaslighting",
      "Autolesiones o ideación suicida",
      "Trauma infantil o familiar",
    ],
    accentHex: "#a855f7",
    pillClasses:
      "bg-purple-500/15 text-purple-200 border-purple-500/35 hover:bg-purple-500/25",
    cardBorderClasses: "border-purple-500/30 from-purple-500/10 to-transparent",
  },
  {
    id: "sexual",
    emoji: "🔞",
    label: "Contenido Sexual y Desnudez",
    shortLabel: "Sexual",
    description:
      "Escenas sexuales explícitas, desnudez frontal, erotismo intenso o temáticas relacionadas con violencia sexual.",
    examples: [
      "Escenas sexuales explícitas",
      "Desnudez parcial o frontal",
      "Acoso o agresión sexual",
      "Relaciones de poder abusivas",
    ],
    accentHex: "#ec4899",
    pillClasses:
      "bg-pink-500/15 text-pink-200 border-pink-500/35 hover:bg-pink-500/25",
    cardBorderClasses: "border-pink-500/30 from-pink-500/10 to-transparent",
  },
  {
    id: "sustancias",
    emoji: "🍷",
    label: "Sustancias y Adicciones",
    shortLabel: "Sustancias",
    description:
      "Consumo frecuente o gráfico de alcohol, tabaco, narcóticos, psicodélicos, sobredosis o procesos de adicción.",
    examples: [
      "Alcoholismo y abuso de bebidas",
      "Consumo de drogas duras",
      "Sobredosis y síndrome de abstinencia",
      "Psicodélicos y alteración mental",
    ],
    accentHex: "#f59e0b",
    pillClasses:
      "bg-amber-500/15 text-amber-200 border-amber-500/35 hover:bg-amber-500/25",
    cardBorderClasses: "border-amber-500/30 from-amber-500/10 to-transparent",
  },
  {
    id: "terror",
    emoji: "👻",
    label: "Terror, Suspenso y Fobias",
    shortLabel: "Terror",
    description:
      "Horror psicológico o sobrenatural, sustos repentinos (jumpscares), claustrofobia, sectas o imaginería perturbadora.",
    examples: [
      "Sustos repentinos (jumpscares)",
      "Terror psicológico y paranoia",
      "Sectas y rituales perturbadores",
      "Claustrofobia, oscuridad o insectos",
    ],
    accentHex: "#6366f1",
    pillClasses:
      "bg-indigo-500/15 text-indigo-200 border-indigo-500/35 hover:bg-indigo-500/25",
    cardBorderClasses: "border-indigo-500/30 from-indigo-500/10 to-transparent",
  },
  {
    id: "social",
    emoji: "⚖️",
    label: "Discriminación y Temas Sociales",
    shortLabel: "Social",
    description:
      "Racismo, xenofobia, clasismo extremo, autoritarismo, persecución política, violencia de género o injusticia sistémica.",
    examples: [
      "Racismo y discursos de odio",
      "Totalitarismo y represión estatal",
      "Desigualdad y violencia estructural",
      "Machismo y opresión sistémica",
    ],
    accentHex: "#0ea5e9",
    pillClasses:
      "bg-sky-500/15 text-sky-200 border-sky-500/35 hover:bg-sky-500/25",
    cardBorderClasses: "border-sky-500/30 from-sky-500/10 to-transparent",
  },
  {
    id: "animales",
    emoji: "🐾",
    label: "Daño a Animales",
    shortLabel: "Animales",
    description:
      "Maltrato, caza, sacrificio, muerte o sufrimiento explícito o implícito de animales.",
    examples: [
      "Muerte de mascotas o animales",
      "Caza o sacrificio animal",
      "Experimentación o crueldad",
      "Peligro hacia animales",
    ],
    accentHex: "#10b981",
    pillClasses:
      "bg-emerald-500/15 text-emerald-200 border-emerald-500/35 hover:bg-emerald-500/25",
    cardBorderClasses: "border-emerald-500/30 from-emerald-500/10 to-transparent",
  },
  {
    id: "sensorial",
    emoji: "⚡",
    label: "Estímulos Sensoriales",
    shortLabel: "Sensorial",
    description:
      "Luces estroboscópicas, destellos rápidos (riesgo fotosensible), sonidos estridentes, pitidos agudos o cámara muy agitada.",
    examples: [
      "Luces intermitentes / fotosensibilidad",
      "Sonidos estridentes o pitidos agudos",
      "Efectos visuales vertiginosos",
      "Sobrecarga audiovisual",
    ],
    accentHex: "#eab308",
    pillClasses:
      "bg-yellow-500/15 text-yellow-200 border-yellow-500/35 hover:bg-yellow-500/25",
    cardBorderClasses: "border-yellow-500/30 from-yellow-500/10 to-transparent",
  },
  {
    id: "lenguaje",
    emoji: "🤬",
    label: "Lenguaje Explícito",
    shortLabel: "Lenguaje",
    description:
      "Uso frecuente de groserías, insultos fuertes, blasfemias o lenguaje verbalmente agresivo.",
    examples: [
      "Vocabulario soez constante",
      "Insultos y agresión verbal",
      "Expresiones vulgares",
    ],
    accentHex: "#f97316",
    pillClasses:
      "bg-orange-500/15 text-orange-200 border-orange-500/35 hover:bg-orange-500/25",
    cardBorderClasses: "border-orange-500/30 from-orange-500/10 to-transparent",
  },
  {
    id: "perdida",
    emoji: "🕯️",
    label: "Duelo, Muerte y Enfermedad",
    shortLabel: "Duelo",
    description:
      "Pérdida de seres queridos, enfermedades terminales, pandemias, funerales, catástrofes o sufrimiento médico.",
    examples: [
      "Enfermedad terminal u hospitalización",
      "Duelo familiar profundo",
      "Pandemias o desastres masivos",
      "Muerte de personajes cercanos",
    ],
    accentHex: "#94a3b8",
    pillClasses:
      "bg-slate-400/15 text-slate-200 border-slate-400/35 hover:bg-slate-400/25",
    cardBorderClasses: "border-slate-400/30 from-slate-400/10 to-transparent",
  },
];

export const EMOJI_CATEGORY_MAP = Object.fromEntries(
  EMOJI_CATEGORIES.map((cat) => [cat.id, cat])
) as Record<EmojiWarningCategory["id"], EmojiWarningCategory>;

export const MEDIA_TYPE_META: Record<
  MediaType,
  { label: string; plural: string; emoji: string; badgeClasses: string }
> = {
  cine: {
    label: "Cine",
    plural: "Cine",
    emoji: "🎬",
    badgeClasses: "bg-amber-500/15 text-amber-200 border-amber-500/30",
  },
  serie: {
    label: "Serie",
    plural: "Series",
    emoji: "📺",
    badgeClasses: "bg-cyan-500/15 text-cyan-200 border-cyan-500/30",
  },
  novela: {
    label: "Novela",
    plural: "Novelas",
    emoji: "📖",
    badgeClasses: "bg-violet-500/15 text-violet-200 border-violet-500/30",
  },
};

export const SEVERITY_META: Record<
  Severity,
  {
    label: string;
    emoji: string;
    rank: number;
    barWidth: string;
    textClasses: string;
    dotClasses: string;
  }
> = {
  leve: {
    label: "Leve",
    emoji: "🟢",
    rank: 1,
    barWidth: "w-1/4",
    textClasses: "text-emerald-300",
    dotClasses: "bg-emerald-400",
  },
  moderado: {
    label: "Moderado",
    emoji: "🟡",
    rank: 2,
    barWidth: "w-2/4",
    textClasses: "text-yellow-300",
    dotClasses: "bg-yellow-400",
  },
  intenso: {
    label: "Intenso",
    emoji: "🟠",
    rank: 3,
    barWidth: "w-3/4",
    textClasses: "text-orange-300",
    dotClasses: "bg-orange-400",
  },
  extremo: {
    label: "Extremo",
    emoji: "🔴",
    rank: 4,
    barWidth: "w-full",
    textClasses: "text-red-300",
    dotClasses: "bg-red-500",
  },
};
