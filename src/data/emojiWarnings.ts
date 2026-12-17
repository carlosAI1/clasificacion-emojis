import {
  EmojiCluster,
  EmojiWarningCategory,
  MediaType,
  Severity,
} from "@/types/content";

export const EMOJI_CLUSTERS: EmojiCluster[] = [
  {
    id: "emocional-romance",
    label: "Romance, Spicy y Emocional",
    description: "Tensión romántica, contenido adulto, salud mental y duelo.",
  },
  {
    id: "terror-oscuridad",
    label: "Terror y Oscuridad",
    description: "Sustos, horror sobrenatural, fobias y estímulos intensos.",
  },
  {
    id: "accion",
    label: "Acción, Guerra y Peligro",
    description: "Violencia física, combate bélico, desastres y accidentes.",
  },
  {
    id: "sociedad-poder",
    label: "Sociedad, Poder y Lenguaje",
    description: "Temáticas sociales, intriga política, cautiverio y vocabulario.",
  },
  {
    id: "cuerpo-entorno",
    label: "Cuerpo, Sustancias y Entorno",
    description: "Adicciones, contenido médico y bienestar animal.",
  },
];

export const EMOJI_CATEGORIES: EmojiWarningCategory[] = [
  // ================= ROMANCE, SPICY Y EMOCIONAL =================
  {
    id: "spicy",
    clusterId: "emocional-romance",
    emoji: "🌶️",
    label: "Spicy y Romance Intenso",
    shortLabel: "Spicy",
    description:
      "Tensión romántica elevada, escenas apasionadas, erotismo consensuado o alto nivel de picante en novelas, series y cine.",
    examples: [
      "Escenas románticas subidas de tono",
      "Alta tensión sexual (slow burn / spicy)",
      "Erotismo explícito consensuado",
      "Química intensa entre protagonistas",
    ],
    accentHex: "#f43f5e",
    pillClasses:
      "bg-rose-500/18 text-rose-200 border-rose-500/40 hover:bg-rose-500/28",
    cardBorderClasses: "border-rose-500/35 from-rose-500/12 to-transparent",
  },
  {
    id: "sexual",
    clusterId: "emocional-romance",
    emoji: "🔞",
    label: "Contenido Sexual Explícito",
    shortLabel: "Sexual",
    description:
      "Desnudez frontal, sexo explícito o temáticas delicadas relacionadas con coerción y violencia sexual.",
    examples: [
      "Desnudez parcial o frontal",
      "Escenas sexuales explícitas",
      "Acoso o agresión sexual",
      "Coerción o falta de consentimiento",
    ],
    accentHex: "#ec4899",
    pillClasses:
      "bg-pink-500/15 text-pink-200 border-pink-500/35 hover:bg-pink-500/25",
    cardBorderClasses: "border-pink-500/30 from-pink-500/10 to-transparent",
  },
  {
    id: "relaciones-toxicas",
    clusterId: "emocional-romance",
    emoji: "💔",
    label: "Relaciones Tóxicas y Abuso",
    shortLabel: "Rel. tóxicas",
    description:
      "Dependencia emocional severa, celos patológicos, chantaje afectivo, infidelidad destructiva o maltrato en pareja.",
    examples: [
      "Manipulación sentimental",
      "Codependencia y control",
      "Violencia o abuso en la pareja",
      "Dinámicas familiares destructivas",
    ],
    accentHex: "#fb7185",
    pillClasses:
      "bg-rose-400/15 text-rose-200 border-rose-400/35 hover:bg-rose-400/25",
    cardBorderClasses: "border-rose-400/30 from-rose-400/10 to-transparent",
  },
  {
    id: "salud-mental",
    clusterId: "emocional-romance",
    emoji: "🌀",
    label: "Salud Mental y Trauma",
    shortLabel: "Salud mental",
    description:
      "Representación de depresión severa, ansiedad, autolesiones, abuso psicológico, manipulación o estrés postraumático.",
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
    id: "perdida",
    clusterId: "emocional-romance",
    emoji: "🥀",
    label: "Duelo, Muerte y Enfermedad",
    shortLabel: "Duelo",
    description:
      "Pérdida de seres queridos, enfermedades terminales, pandemias, funerales y procesos profundos de duelo.",
    examples: [
      "Enfermedad terminal",
      "Duelo familiar profundo",
      "Pandemias o pérdidas masivas",
      "Muerte de personajes cercanos",
    ],
    accentHex: "#94a3b8",
    pillClasses:
      "bg-slate-400/15 text-slate-200 border-slate-400/35 hover:bg-slate-400/25",
    cardBorderClasses: "border-slate-400/30 from-slate-400/10 to-transparent",
  },

  // ================= TERROR Y OSCURIDAD =================
  {
    id: "terror",
    clusterId: "terror-oscuridad",
    emoji: "😱",
    label: "Terror y Suspenso",
    shortLabel: "Terror",
    description:
      "Horror psicológico, sustos repentinos (jumpscares), sectas, paranoia, persecuciones angustiantes e imaginería perturbadora.",
    examples: [
      "Sustos repentinos (jumpscares)",
      "Terror psicológico y paranoia",
      "Sectas y rituales perturbadores",
      "Atmósfera opresiva constante",
    ],
    accentHex: "#6366f1",
    pillClasses:
      "bg-indigo-500/15 text-indigo-200 border-indigo-500/35 hover:bg-indigo-500/25",
    cardBorderClasses: "border-indigo-500/30 from-indigo-500/10 to-transparent",
  },
  {
    id: "sobrenatural",
    clusterId: "terror-oscuridad",
    emoji: "👹",
    label: "Sobrenatural y Criaturas",
    shortLabel: "Sobrenatural",
    description:
      "Monstruos, espíritus, posesiones, maldiciones, horror corporal o entidades de otras dimensiones.",
    examples: [
      "Criaturas y monstruos inquietantes",
      "Fantasmas y posesiones",
      "Horror corporal o mutaciones",
      "Dimensiones y rituales oscuros",
    ],
    accentHex: "#8b5cf6",
    pillClasses:
      "bg-violet-500/15 text-violet-200 border-violet-500/35 hover:bg-violet-500/25",
    cardBorderClasses: "border-violet-500/30 from-violet-500/10 to-transparent",
  },
  {
    id: "fobias",
    clusterId: "terror-oscuridad",
    emoji: "🕷️",
    label: "Fobias Específicas",
    shortLabel: "Fobias",
    description:
      "Claustrofobia, insectos, roedores, alturas extremas, oscuridad opresiva o tripofobia.",
    examples: [
      "Claustrofobia y espacios cerrados",
      "Insectos, arañas o roedores",
      "Alturas y vértigo",
      "Parásitos o encierro extremo",
    ],
    accentHex: "#84cc16",
    pillClasses:
      "bg-lime-500/15 text-lime-200 border-lime-500/35 hover:bg-lime-500/25",
    cardBorderClasses: "border-lime-500/30 from-lime-500/10 to-transparent",
  },
  {
    id: "sensorial",
    clusterId: "terror-oscuridad",
    emoji: "⚡",
    label: "Estímulos Sensoriales",
    shortLabel: "Sensorial",
    description:
      "Luces estroboscópicas, destellos rápidos (riesgo fotosensible), sonidos estridentes o montaje vertiginoso.",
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

  // ================= ACCIÓN, GUERRA Y PELIGRO =================
  {
    id: "violencia",
    clusterId: "accion",
    emoji: "🔪",
    label: "Violencia y Gore",
    shortLabel: "Violencia",
    description:
      "Escenas de combate explícito, sangre, tortura, armas, mutilaciones o violencia física intensa.",
    examples: [
      "Violencia gráfica y sangre",
      "Armas blancas y tiroteos",
      "Tortura o crueldad física",
      "Asesinatos y heridas graves",
    ],
    accentHex: "#ef4444",
    pillClasses:
      "bg-red-500/15 text-red-200 border-red-500/35 hover:bg-red-500/25",
    cardBorderClasses: "border-red-500/30 from-red-500/10 to-transparent",
  },
  {
    id: "guerra",
    clusterId: "accion",
    emoji: "⚔️",
    label: "Guerra y Combate Bélico",
    shortLabel: "Guerra",
    description:
      "Conflictos armados, batallas campales, asedios, ocupación militar y secuelas de la guerra.",
    examples: [
      "Batallas y enfrentamientos armados",
      "Asedios y destrucción bélica",
      "Ocupación militar y posguerra",
      "Duelos con armas blancas",
    ],
    accentHex: "#dc2626",
    pillClasses:
      "bg-red-600/15 text-red-200 border-red-500/35 hover:bg-red-600/25",
    cardBorderClasses: "border-red-500/30 from-red-600/10 to-transparent",
  },
  {
    id: "desastres",
    clusterId: "accion",
    emoji: "🌋",
    label: "Desastres y Supervivencia",
    shortLabel: "Desastres",
    description:
      "Catástrofes naturales o nucleares, incendios, avalanchas, hambruna y situaciones límite de supervivencia.",
    examples: [
      "Catástrofes nucleares o ambientales",
      "Avalanchas, frío extremo y hambruna",
      "Incendios y colapso urbano",
      "Supervivencia en entornos hostiles",
    ],
    accentHex: "#ea580c",
    pillClasses:
      "bg-orange-500/15 text-orange-200 border-orange-500/35 hover:bg-orange-500/25",
    cardBorderClasses: "border-orange-500/30 from-orange-500/10 to-transparent",
  },
  {
    id: "accidentes",
    clusterId: "accion",
    emoji: "🚨",
    label: "Accidentes y Peligro Extremo",
    shortLabel: "Accidentes",
    description:
      "Choques automovilísticos o aéreos, alta velocidad con riesgo mortal, caídas y lesiones graves.",
    examples: [
      "Accidentes de tráfico o competición",
      "Siniestros aéreos",
      "Riesgo físico a alta velocidad",
      "Lesiones deportivas severas",
    ],
    accentHex: "#3b82f6",
    pillClasses:
      "bg-blue-500/15 text-blue-200 border-blue-500/35 hover:bg-blue-500/25",
    cardBorderClasses: "border-blue-500/30 from-blue-500/10 to-transparent",
  },

  // ================= SOCIEDAD, PODER Y LENGUAJE =================
  {
    id: "social",
    clusterId: "sociedad-poder",
    emoji: "🪧",
    label: "Discriminación y Temas Sociales",
    shortLabel: "Social",
    description:
      "Racismo, xenofobia, clasismo extremo, homofobia, violencia de género o injusticia sistémica.",
    examples: [
      "Racismo y xenofobia",
      "Homofobia y prejuicios",
      "Desigualdad y clasismo",
      "Opresión estructural",
    ],
    accentHex: "#0ea5e9",
    pillClasses:
      "bg-sky-500/15 text-sky-200 border-sky-500/35 hover:bg-sky-500/25",
    cardBorderClasses: "border-sky-500/30 from-sky-500/10 to-transparent",
  },
  {
    id: "poder",
    clusterId: "sociedad-poder",
    emoji: "♟️",
    label: "Abuso de Poder e Intriga",
    shortLabel: "Poder",
    description:
      "Conspiraciones cortesanas o estatales, traiciones, corrupción institucional, chantaje político y autoritarismo.",
    examples: [
      "Intrigas palaciegas y traición",
      "Corrupción y encubrimiento estatal",
      "Vigilancia y control autoritario",
      "Juegos de poder y jerarquías",
    ],
    accentHex: "#eab308",
    pillClasses:
      "bg-amber-400/15 text-amber-200 border-amber-400/35 hover:bg-amber-400/25",
    cardBorderClasses: "border-amber-400/30 from-amber-400/10 to-transparent",
  },
  {
    id: "cautiverio",
    clusterId: "sociedad-poder",
    emoji: "⛓️",
    label: "Esclavitud y Cautiverio",
    shortLabel: "Cautiverio",
    description:
      "Privación de libertad, esclavitud, secuestro, tráfico de personas o pérdida de autonomía personal.",
    examples: [
      "Esclavitud o servidumbre forzada",
      "Secuestro y confinamiento",
      "Tráfico de personas",
      "Prisiones y castigos corporales",
    ],
    accentHex: "#71717a",
    pillClasses:
      "bg-zinc-400/15 text-zinc-200 border-zinc-400/35 hover:bg-zinc-400/25",
    cardBorderClasses: "border-zinc-400/30 from-zinc-400/10 to-transparent",
  },
  {
    id: "lenguaje",
    clusterId: "sociedad-poder",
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

  // ================= CUERPO, SUSTANCIAS Y ENTORNO =================
  {
    id: "sustancias",
    clusterId: "cuerpo-entorno",
    emoji: "💊",
    label: "Sustancias y Adicciones",
    shortLabel: "Sustancias",
    description:
      "Consumo frecuente o gráfico de alcohol, narcóticos, psicodélicos, sobredosis o procesos de adicción.",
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
    id: "medico",
    clusterId: "cuerpo-entorno",
    emoji: "💉",
    label: "Contenido Médico y Hospitalario",
    shortLabel: "Médico",
    description:
      "Procedimientos quirúrgicos, agujas, tratamientos agresivos, deterioro físico severo o entornos hospitalarios intensos.",
    examples: [
      "Hospitalizaciones y cuidados intensivos",
      "Cirugías, heridas abiertas o agujas",
      "Envenenamiento o radiación aguda",
      "Complicaciones médicas graves",
    ],
    accentHex: "#06b6d4",
    pillClasses:
      "bg-cyan-500/15 text-cyan-200 border-cyan-500/35 hover:bg-cyan-500/25",
    cardBorderClasses: "border-cyan-500/30 from-cyan-500/10 to-transparent",
  },
  {
    id: "animales",
    clusterId: "cuerpo-entorno",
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
