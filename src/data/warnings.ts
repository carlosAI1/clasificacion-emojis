/**
 * @file warnings.ts
 * @description Configuración de formatos, catálogo detallado de 16 advertencias por emoji
 * (separando 🔞 Contenido sexual, 🫣 Desnudez, 🌶️ Picante y 🪢 BDSM, e incluyendo ⛓️ Secuestro y
 * esclavitud, 🔪 Tortura y 🌋 Catástrofes y desastres), escala visual de 4 niveles de intensidad
 * y reglas de Modo seguro.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import {
  IntensityConfig,
  IntensityLevel,
  MediaType,
  MediaTypeConfig,
  MediaWork,
  WarningCategory,
  WarningGroup,
  WarningId,
} from "@/types/content";

export const MEDIA_TYPES: MediaTypeConfig[] = [
  {
    id: "cine",
    label: "Cine",
    singularLabel: "Película",
    emoji: "🎬",
    creatorLabel: "Dirección",
    accentClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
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
    accentClass: "bg-orange-500/15 text-orange-300 border-orange-400/30",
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

/** Grupos generales para organizar las 16 advertencias en glosario, filtros y simulador. */
export const WARNING_GROUPS: WarningGroup[] = [
  {
    id: "violencia_conflicto",
    label: "Violencia y conflicto",
    description: "Combates, guerra, catástrofes, tortura y privación de libertad.",
  },
  {
    id: "sexualidad_erotismo",
    label: "Sexualidad y erotismo",
    description: "Contenido sexual, desnudez, sensualidad y dinámicas BDSM.",
  },
  {
    id: "psicologico_social",
    label: "Impacto emocional y social",
    description: "Terror, salud mental, abuso, acoso y duelo.",
  },
  {
    id: "lenguaje_sustancias_estimulos",
    label: "Lenguaje, sustancias y estímulos",
    description: "Lenguaje malsonante, drogas, alcohol y estímulos visuales.",
  },
];

/**
 * Catálogo maestro de advertencias por emoji con descripciones, ejemplos por nivel
 * y notas por formato para alimentar tanto las burbujas como el glosario detallado.
 */
export const WARNING_CATEGORIES: WarningCategory[] = [
  {
    id: "violencia",
    group: "violencia_conflicto",
    emoji: "🩸",
    label: "Violencia y sangre",
    shortLabel: "Violencia",
    description: "Combates, heridas, gore, violencia física o brutalidad.",
    levelExamples: {
      1: "Acción estilizada, peleas de aventura o fantasía sin sangre visible.",
      2: "Combates con heridas moderadas, golpes contundentes o sangre puntual.",
      3: "Escenas frecuentes de violencia cruda, armas blancas o heridas detalladas.",
      4: "Gore explícito, mutilaciones, tortura gráfica o brutalidad sostenida.",
    },
    formatNotes:
      "En cine, series, manga y cómics pesa el detalle visual; en novelas se evalúa la crudeza descriptiva.",
  },
  {
    id: "terror",
    group: "psicologico_social",
    emoji: "😱",
    label: "Terror y tensión",
    shortLabel: "Terror",
    description: "Horror psicológico, sustos, atmósferas opresivas o monstruos.",
    levelExamples: {
      1: "Escenas ligeramente inquietantes, criaturas misteriosas o suspense suave.",
      2: "Atmósfera tensa sostenida, sustos puntuales o monstruos amenazantes.",
      3: "Horror psicológico intenso, horror corporal o claustrofobia recurrente.",
      4: "Terror visceral extremo, pesadillas gráficas o desasosiego constante.",
    },
    formatNotes:
      "En formato audiovisual influye el sonido y los sustos; en lectura, la atmósfera opresiva y el horror mental.",
  },
  {
    id: "sexual",
    group: "sexualidad_erotismo",
    emoji: "🔞",
    label: "Contenido sexual",
    shortLabel: "Sexual",
    description:
      "Escenas sexuales, actividad íntima explícita o temáticas sexuales adultas (separado de la desnudez).",
    levelExamples: {
      1: "Referencias breves o relaciones íntimas sugeridas fuera de plano.",
      2: "Escenas sexuales no gráficas, conversaciones o dinámicas sexuales adultas.",
      3: "Escenas sexuales explícitas puntuales o alusiones directas fuertes.",
      4: "Contenido sexual muy explícito, frecuente o crudo en pantalla/página.",
    },
    formatNotes:
      "Se separa de 🫣 Desnudez y 🌶️ Picante: 🔞 evalúa únicamente actos o temáticas sexuales explícitas.",
  },
  {
    id: "desnudez",
    group: "sexualidad_erotismo",
    emoji: "🫣",
    label: "Desnudez",
    shortLabel: "Desnudez",
    description:
      "Desnudez parcial o integral (artística, cotidiana, médica o íntima), independiente del acto sexual.",
    levelExamples: {
      1: "Desnudez parcial breve, siluetas o escenas cotidianas/médicas sin énfasis.",
      2: "Desnudez artística, de espalda o parcial visible en varias escenas o viñetas.",
      3: "Desnudez integral frecuente o explícita (artística, dramática o íntima).",
      4: "Desnudez frontal constante y altamente detallada a lo largo de toda la obra.",
    },
    formatNotes:
      "Permite distinguir desnudez artística, mitológica o realista (ej. Watchmen, The Sandman) del contenido sexual.",
  },
  {
    id: "picante",
    group: "sexualidad_erotismo",
    emoji: "🌶️",
    label: "Picante y tensión sensual",
    shortLabel: "Picante",
    description:
      "Tensión romántica subida de tono, sensualidad, fanservice, coqueteo intenso o romance spicy.",
    levelExamples: {
      1: "Coqueteo suave, tensión romántica adolescente o guiños cómicos ligeros.",
      2: "Besos apasionados, sensualidad marcada, insinuaciones o fanservice moderado.",
      3: "Alta carga sensual, seducción constante, humor picante o escenas spicy intensas.",
      4: "Tono abiertamente erótico y provocador sostenido a lo largo de toda la obra.",
    },
    formatNotes:
      "Muy útil en novelas románticas (nivel de 'spice'), manga/anime con fanservice, cómics y dramas adultos.",
  },
  {
    id: "lenguaje",
    group: "lenguaje_sustancias_estimulos",
    emoji: "🤬",
    label: "Lenguaje explícito",
    shortLabel: "Lenguaje",
    description: "Insultos frecuentes, lenguaje malsonante o diálogos crudos.",
    levelExamples: {
      1: "Expresiones coloquiales o alguna palabra malsonante aislada.",
      2: "Insultos ocasionales y discusiones subidas de tono.",
      3: "Groserías habituales en la mayoría de escenas o capítulos.",
      4: "Lenguaje soez, blasfemias e insultos agresivos de forma constante.",
    },
    formatNotes:
      "Puede variar ligeramente según el doblaje o la traducción al español en series, manga y novelas.",
  },
  {
    id: "sustancias",
    group: "lenguaje_sustancias_estimulos",
    emoji: "💊",
    label: "Drogas y alcohol",
    shortLabel: "Sustancias",
    description: "Consumo de alcohol, tabaco, drogas o dinámicas de adicción.",
    levelExamples: {
      1: "Consumo social ocasional de alcohol o tabaco sin foco narrativo.",
      2: "Embriaguez recurrente o menciones/consumo de sustancias ficticias o reales.",
      3: "Consumo explícito de drogas duras o tramas centradas en la adicción.",
      4: "Sobredosis gráficas, dependencia severa y deterioro continuo por consumo.",
    },
    formatNotes:
      "Incluye también sustancias ficticias cuando representan claramente adicción (ej. Shimmer en Arcane).",
  },
  {
    id: "salud_mental",
    group: "psicologico_social",
    emoji: "🧠",
    label: "Salud mental y trauma",
    shortLabel: "Salud mental",
    description: "Depresión, ansiedad, trauma, disociación o crisis emocionales.",
    levelExamples: {
      1: "Estrés cotidiano, inseguridad adolescente o conflictos de identidad leves.",
      2: "Ansiedad visible, bloqueo emocional o secuelas de experiencias difíciles.",
      3: "Depresión clínica, estrés postraumático, alucinaciones o crisis de pánico.",
      4: "Deterioro psicológico extremo, espirales autodestructivas o trauma crudo.",
    },
    formatNotes:
      "Especialmente relevante en dramas psicológicos, seinen y novelas introspectivas.",
  },
  {
    id: "abuso",
    group: "psicologico_social",
    emoji: "💔",
    label: "Abuso y acoso",
    shortLabel: "Abuso",
    description: "Maltrato emocional o físico, acoso escolar, manipulación o opresión.",
    levelExamples: {
      1: "Trato autoritario, burlas escolares o manipulación ligera de villanos.",
      2: "Acoso persistente, relaciones desiguales o abuso de autoridad notable.",
      3: "Manipulación psicológica severa, explotación, tráfico o maltrato familiar.",
      4: "Tortura sistémica, violencia doméstica explícita o deshumanización extrema.",
    },
    formatNotes:
      "Abarca tanto el acoso interpersonal como la opresión institucional o familiar.",
  },
  {
    id: "estimulos",
    group: "lenguaje_sustancias_estimulos",
    emoji: "⚡",
    label: "Luces y estímulos",
    shortLabel: "Estímulos",
    description: "Destellos rápidos, secuencias estroboscópicas o saturación sensorial.",
    levelExamples: {
      1: "Cambios de plano rápidos o efectos luminosos breves.",
      2: "Destellos notables en combates, poderes o secuencias de crisis.",
      3: "Luces parpadeantes frecuentes o estilos visuales muy saturados.",
      4: "Secuencias estroboscópicas prolongadas de alto riesgo fotosensible.",
    },
    formatNotes:
      "Aplica principalmente a cine y series (especialmente animación dinámica y ciencia ficción).",
  },
  {
    id: "guerra",
    group: "violencia_conflicto",
    emoji: "⚔️",
    label: "Guerra y conflicto",
    shortLabel: "Guerra",
    description: "Conflictos armados, genocidio, regímenes autoritarios o distopía.",
    levelExamples: {
      1: "Trasfondo histórico o geopolítico mencionado sin combates crudos.",
      2: "Batallas tácticas, espionaje militar o tensiones bélicas moderadas.",
      3: "Guerra abierta, represión autoritaria, refugiados o amenaza nuclear.",
      4: "Genocidio, campos de concentración o crímenes de guerra explícitos.",
    },
    formatNotes:
      "Común en novela histórica, distopías políticas, cómic bélico y fantasía épica.",
  },
  {
    id: "muerte",
    group: "psicologico_social",
    emoji: "💀",
    label: "Muerte y duelo",
    shortLabel: "Duelo",
    description: "Fallecimientos relevantes, luto prolongado o pérdida traumática.",
    levelExamples: {
      1: "Menciones a pérdidas pasadas tratadas con suavidad.",
      2: "Fallecimientos puntuales con impacto emocional moderado.",
      3: "Muertes reiteradas de personajes clave y procesos de duelo profundos.",
      4: "Pérdida masiva, duelo devastador constante o muerte omnipresente.",
    },
    formatNotes:
      "Valora tanto la presencia de muertes como el peso emocional del luto en la narrativa.",
  },
  {
    id: "secuestro_esclavitud",
    group: "violencia_conflicto",
    emoji: "⛓️",
    label: "Secuestro y esclavitud",
    shortLabel: "Cautiverio",
    description:
      "Rapto, cautiverio prolongado, privación de libertad, servidumbre forzada o esclavitud.",
    levelExamples: {
      1: "Retención breve de aventura o mención histórica a la esclavitud sin crudeza.",
      2: "Secuestro relevante en la trama o privación de libertad sin detalles gráficos.",
      3: "Cautiverio prolongado, trata de personas o servidumbre forzada con fuerte carga dramática.",
      4: "Esclavitud sistemática explícita, deshumanización extrema o cautiverio brutal.",
    },
    formatNotes:
      "Frecuente en fantasía política, thriller, novela histórica y drama oscuro; se centra en la privación de libertad.",
  },
  {
    id: "tortura",
    group: "violencia_conflicto",
    emoji: "🔪",
    label: "Tortura",
    shortLabel: "Tortura",
    description:
      "Sufrimiento físico o psicológico deliberado, interrogatorios brutales o castigos crueles.",
    levelExamples: {
      1: "Amenazas de interrogatorio duro o referencias breves fuera de plano.",
      2: "Tortura psicológica moderada o castigos físicos breves y contenidos.",
      3: "Escenas directas de tortura física o mental con alto impacto emocional.",
      4: "Tortura explícita, prolongada y gráfica en pantalla o página.",
    },
    formatNotes:
      "Se diferencia de 🩸 Violencia porque implica sufrimiento infligido de forma deliberada a alguien indefenso.",
  },
  {
    id: "bdsm",
    group: "sexualidad_erotismo",
    emoji: "🪢",
    label: "BDSM",
    shortLabel: "BDSM",
    description:
      "Dinámicas de dominación y sumisión, bondage, juegos de poder eróticos o prácticas fetichistas.",
    levelExamples: {
      1: "Guiños estéticos, humor adulto ligero o referencias breves sin práctica explícita.",
      2: "Dinámicas de dominación/sumisión suaves o estética bondage en tono sensual.",
      3: "Prácticas BDSM explícitas frecuentes, ataduras o juegos de poder intensos.",
      4: "Contenido BDSM muy gráfico, extremo o eje central constante de la obra.",
    },
    formatNotes:
      "Complementa a 🔞 Sexual y 🌶️ Picante para señalar específicamente dinámicas de poder, bondage o fetichismo.",
  },
  {
    id: "catastrofes",
    group: "violencia_conflicto",
    emoji: "🌋",
    label: "Catástrofes y desastres",
    shortLabel: "Catástrofes",
    description:
      "Desastres naturales, terremotos, tsunamis, erupciones, accidentes masivos o escenarios apocalípticos.",
    levelExamples: {
      1: "Tormentas intensas, temblores breves o alertas climáticas de aventura sin víctimas.",
      2: "Desastres naturales notables, evacuaciones urgentes o destrucción material moderada.",
      3: "Cataclismos a gran escala (tsunamis, terremotos, erupciones) con peligro extremo y víctimas.",
      4: "Destrucción apocalíptica masiva, colapso global o desastres con fuerte crudeza emocional.",
    },
    formatNotes:
      "Frecuente en cine de desastres, ciencia ficción apocalíptica, manga de supervivencia y novelas catastrofistas.",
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
    bubbleGlow:
      "shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.22)]",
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
    bubbleGlow:
      "shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.22)]",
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
    bubbleGlow:
      "shadow-[0_2px_8px_rgba(0,0,0,0.32),inset_0_1px_2px_rgba(255,255,255,0.22)]",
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
    bubbleGlow:
      "shadow-[0_2px_8px_rgba(0,0,0,0.34),inset_0_1px_2px_rgba(255,255,255,0.22)]",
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

/** Devuelve la intensidad máxima presente en una lista de advertencias (0 si está vacía). */
export function getMaxIntensity(
  warnings: { intensity: IntensityLevel }[]
): IntensityLevel | 0 {
  if (warnings.length === 0) return 0;
  return warnings.reduce<IntensityLevel>(
    (max, item) => (item.intensity > max ? item.intensity : max),
    1
  );
}

/**
 * Regla del Modo seguro:
 * Oculta obras que contengan advertencias de nivel Extremo (4/4),
 * contenido Sexual (🔞), Desnudez (🫣), Picante (🌶️), BDSM (🪢) o Secuestro/Esclavitud (⛓️)
 * de nivel Intenso o superior (≥ 3/4), o Tortura (🔪) de nivel Moderado o superior (≥ 2/4).
 */
export function isWorkAllowedInSafeMode(work: MediaWork): boolean {
  const maxIntensity = getMaxIntensity(work.warnings);
  if (maxIntensity >= 4) return false;

  const hasRestrictedContent = work.warnings.some((w) => {
    if (w.warningId === "tortura" && w.intensity >= 2) return true;
    if (
      (w.warningId === "sexual" ||
        w.warningId === "desnudez" ||
        w.warningId === "picante" ||
        w.warningId === "bdsm" ||
        w.warningId === "secuestro_esclavitud") &&
      w.intensity >= 3
    ) {
      return true;
    }
    return false;
  });
  return !hasRestrictedContent;
}
