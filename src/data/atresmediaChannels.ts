/**
 * @file atresmediaChannels.ts
 * @description Paleta oficial de canales de Atresmedia para la línea gráfica broadcast
 * (logotipos oficiales blancos en SVG y colores identitarios de cada cadena: Antena 3,
 * laSexta, Neox, Nova, Mega, Atreseries y atresplayer).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

export type AtresmediaChannelId =
  | "antena3"
  | "lasexta"
  | "neox"
  | "nova"
  | "mega"
  | "atreseries"
  | "atresplayer";

export interface AtresmediaChannelConfig {
  id: AtresmediaChannelId;
  name: string;
  /** Etiqueta textual corta para accesibilidad y resumen. */
  mosca: string;
  /** Ruta pública del logotipo oficial en SVG blanco. */
  logoSrc: string;
  /** Altura óptica del SVG dentro de la barra broadcast. */
  logoHeightClass: string;
  /** Dimensiones ópticas del SVG en el selector de canales. */
  selectorSizeClass: string;
  primaryHex: string;
  secondaryHex: string;
  /** Color sólido 2D del bloque corporativo lateral. */
  blockColor: string;
  /** Degradado luminoso principal de la barra. */
  barGradient: string;
  /** Borde y haz de luz del canal. */
  borderClass: string;
  dotClass: string;
  activeButtonClass: string;
}

export const ATRESMEDIA_CHANNELS: AtresmediaChannelConfig[] = [
  {
    id: "antena3",
    name: "Antena 3",
    mosca: "A3",
    logoSrc: "/logos/atresmedia/antena3.svg",
    logoHeightClass: "h-7 sm:h-8",
    selectorSizeClass: "h-5 w-5.5",
    primaryHex: "#FF6600",
    secondaryHex: "#FB923C",
    blockColor: "#E85D04",
    barGradient:
      "linear-gradient(115deg, rgba(255,102,0,0.92) 0%, rgba(34,16,8,0.93) 42%, rgba(16,10,8,0.95) 100%)",
    borderClass: "border-orange-400/55",
    dotClass: "bg-[#FF6600]",
    activeButtonClass:
      "border-orange-400/70 bg-[#FF6600]/25 text-white ring-1 ring-orange-400/40",
  },
  {
    id: "lasexta",
    name: "laSexta",
    mosca: "laSexta",
    logoSrc: "/logos/atresmedia/lasexta.svg",
    logoHeightClass: "h-7 sm:h-8",
    selectorSizeClass: "h-5 w-4.5",
    primaryHex: "#0AD27D",
    secondaryHex: "#34D399",
    blockColor: "#00A859",
    barGradient:
      "linear-gradient(115deg, rgba(10,210,125,0.9) 0%, rgba(8,32,24,0.93) 42%, rgba(6,18,16,0.95) 100%)",
    borderClass: "border-emerald-400/55",
    dotClass: "bg-[#0AD27D]",
    activeButtonClass:
      "border-emerald-400/70 bg-[#0AD27D]/25 text-white ring-1 ring-emerald-400/40",
  },
  {
    id: "neox",
    name: "Neox",
    mosca: "neox",
    logoSrc: "/logos/atresmedia/neox.svg",
    logoHeightClass: "h-6.5 sm:h-7.5",
    selectorSizeClass: "h-4.5 w-4.5",
    primaryHex: "#EED044",
    secondaryHex: "#FDE047",
    blockColor: "#C9A212",
    barGradient:
      "linear-gradient(115deg, rgba(238,208,68,0.88) 0%, rgba(32,28,10,0.93) 42%, rgba(16,15,9,0.95) 100%)",
    borderClass: "border-yellow-300/55",
    dotClass: "bg-[#EED044]",
    activeButtonClass:
      "border-yellow-300/70 bg-[#EED044]/25 text-white ring-1 ring-yellow-300/40",
  },
  {
    id: "nova",
    name: "Nova",
    mosca: "nova",
    logoSrc: "/logos/atresmedia/nova.svg",
    logoHeightClass: "h-4 sm:h-4.5",
    selectorSizeClass: "h-3.5 w-11",
    primaryHex: "#FF374A",
    secondaryHex: "#FB7185",
    blockColor: "#E11D48",
    barGradient:
      "linear-gradient(115deg, rgba(255,55,74,0.92) 0%, rgba(34,10,18,0.93) 42%, rgba(16,8,14,0.95) 100%)",
    borderClass: "border-rose-400/55",
    dotClass: "bg-[#FF374A]",
    activeButtonClass:
      "border-rose-400/70 bg-[#FF374A]/25 text-white ring-1 ring-rose-400/40",
  },
  {
    id: "mega",
    name: "Mega",
    mosca: "MEGA",
    logoSrc: "/logos/atresmedia/mega.svg",
    logoHeightClass: "h-4 sm:h-4.5",
    selectorSizeClass: "h-3.5 w-10.5",
    primaryHex: "#DC000C",
    secondaryHex: "#F87171",
    blockColor: "#C8000A",
    barGradient:
      "linear-gradient(115deg, rgba(220,0,12,0.92) 0%, rgba(30,10,12,0.94) 42%, rgba(14,8,10,0.96) 100%)",
    borderClass: "border-red-400/55",
    dotClass: "bg-[#DC000C]",
    activeButtonClass:
      "border-red-400/70 bg-[#DC000C]/25 text-white ring-1 ring-red-400/40",
  },
  {
    id: "atreseries",
    name: "Atreseries",
    mosca: "A3S",
    logoSrc: "/logos/atresmedia/atreseries.svg",
    logoHeightClass: "h-6 sm:h-7",
    selectorSizeClass: "h-4.5 w-6.5",
    primaryHex: "#F64C1E",
    secondaryHex: "#38BDF8",
    blockColor: "#E04416",
    barGradient:
      "linear-gradient(115deg, rgba(246,76,30,0.9) 0%, rgba(0,36,58,0.94) 44%, rgba(8,16,28,0.96) 100%)",
    borderClass: "border-orange-400/55",
    dotClass: "bg-[#F64C1E]",
    activeButtonClass:
      "border-orange-400/70 bg-[#F64C1E]/25 text-white ring-1 ring-orange-400/40",
  },
  {
    id: "atresplayer",
    name: "atresplayer",
    mosca: "atresplayer",
    logoSrc: "/logos/atresmedia/atresplayer.svg",
    logoHeightClass: "h-6.5 sm:h-7.5",
    selectorSizeClass: "h-5 w-5",
    primaryHex: "#E50914",
    secondaryHex: "#EF4444",
    blockColor: "#D90416",
    barGradient:
      "linear-gradient(115deg, rgba(229,9,20,0.92) 0%, rgba(30,10,12,0.94) 42%, rgba(14,8,10,0.96) 100%)",
    borderClass: "border-red-500/55",
    dotClass: "bg-[#E50914]",
    activeButtonClass:
      "border-red-500/70 bg-[#E50914]/25 text-white ring-1 ring-red-500/40",
  },
];

export const ATRESMEDIA_CHANNEL_MAP: Record<
  AtresmediaChannelId,
  AtresmediaChannelConfig
> = ATRESMEDIA_CHANNELS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AtresmediaChannelId, AtresmediaChannelConfig>
);
