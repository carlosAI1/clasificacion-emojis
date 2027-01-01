/**
 * @file rtveChannels.ts
 * @description Paleta oficial de canales de RTVE para la línea gráfica basada en la
 * renovación visual de 2026 (logotipos oficiales blancos en SVG y gamas cromáticas
 * oficiales de cada cadena: La 1, La 2, La 2 Cat, 24h, Teledeporte, Clan, RTVE Play,
 * TVE Internacional y Star TVE).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

export type RtveChannelId =
  | "la1"
  | "la2"
  | "la2cat"
  | "24h"
  | "tdp"
  | "clan"
  | "play"
  | "internacional"
  | "star";

export interface RtveChannelConfig {
  id: RtveChannelId;
  name: string;
  /** Etiqueta textual corta para accesibilidad y resumen. */
  mosca: string;
  /** Ruta pública del logotipo oficial 2026 en SVG blanco. */
  logoSrc: string;
  /** Altura óptica del SVG dentro de la barra broadcast. */
  logoHeightClass: string;
  /** Dimensiones ópticas del SVG en el selector de canales. */
  selectorSizeClass: string;
  primaryHex: string;
  secondaryHex: string;
  /** 5 tonos sólidos por zona semicircular (de izquierda más clara y amplia a derecha más oscura y estrecha). */
  zoneColors: readonly [string, string, string, string, string];
  /** Degradado luminoso principal de la barra. */
  barGradient: string;
  /** Borde y haz de luz del canal. */
  borderClass: string;
  dotClass: string;
  activeButtonClass: string;
}

export const RTVE_CHANNELS: RtveChannelConfig[] = [
  {
    id: "la1",
    name: "La 1",
    mosca: "1",
    logoSrc: "/logos/rtve/la1.svg",
    logoHeightClass: "h-7 sm:h-8",
    selectorSizeClass: "h-4.5 w-3",
    primaryHex: "#0172FF",
    secondaryHex: "#38BDF8",
    zoneColors: ["#2e90ff", "#0172ff", "#004ec4", "#042d7a", "#031642"],
    barGradient:
      "linear-gradient(115deg, rgba(1,114,255,0.92) 0%, rgba(15,23,42,0.92) 42%, rgba(9,14,30,0.94) 100%)",
    borderClass: "border-sky-400/55",
    dotClass: "bg-[#0172FF]",
    activeButtonClass:
      "border-sky-400/70 bg-[#0172FF]/25 text-white ring-1 ring-sky-400/40",
  },
  {
    id: "la2",
    name: "La 2",
    mosca: "2",
    logoSrc: "/logos/rtve/la2.svg",
    logoHeightClass: "h-7 sm:h-8",
    selectorSizeClass: "h-4.5 w-3.5",
    primaryHex: "#01C6D7",
    secondaryHex: "#22D3EE",
    zoneColors: ["#01c6d7", "#009eb0", "#007385", "#034b59", "#032730"],
    barGradient:
      "linear-gradient(115deg, rgba(1,198,215,0.9) 0%, rgba(8,36,44,0.93) 42%, rgba(5,18,24,0.94) 100%)",
    borderClass: "border-cyan-400/55",
    dotClass: "bg-[#01C6D7]",
    activeButtonClass:
      "border-cyan-400/70 bg-[#01C6D7]/25 text-white ring-1 ring-cyan-400/40",
  },
  {
    id: "la2cat",
    name: "La 2 Cat",
    mosca: "2Cat",
    logoSrc: "/logos/rtve/la2cat.svg",
    logoHeightClass: "h-7 sm:h-8",
    selectorSizeClass: "h-4.5 w-5.5",
    primaryHex: "#FF8061",
    secondaryHex: "#FFA088",
    zoneColors: ["#ff8061", "#e85d3f", "#b83f28", "#7c2719", "#42130c"],
    barGradient:
      "linear-gradient(115deg, rgba(255,128,97,0.92) 0%, rgba(46,18,12,0.93) 42%, rgba(24,10,8,0.95) 100%)",
    borderClass: "border-orange-300/55",
    dotClass: "bg-[#FF8061]",
    activeButtonClass:
      "border-orange-300/70 bg-[#FF8061]/25 text-white ring-1 ring-orange-300/40",
  },
  {
    id: "24h",
    name: "24h",
    mosca: "24h",
    logoSrc: "/logos/rtve/24h.svg",
    logoHeightClass: "h-5 sm:h-6",
    selectorSizeClass: "h-4 w-8.5",
    primaryHex: "#F21C00",
    secondaryHex: "#FF5238",
    zoneColors: ["#f21c00", "#c91700", "#991100", "#630b00", "#330600"],
    barGradient:
      "linear-gradient(115deg, rgba(242,28,0,0.92) 0%, rgba(38,8,4,0.93) 42%, rgba(20,5,3,0.95) 100%)",
    borderClass: "border-red-500/55",
    dotClass: "bg-[#F21C00]",
    activeButtonClass:
      "border-red-500/70 bg-[#F21C00]/25 text-white ring-1 ring-red-500/40",
  },
  {
    id: "tdp",
    name: "Teledeporte",
    mosca: "tdp",
    logoSrc: "/logos/rtve/tdp.svg",
    logoHeightClass: "h-5.5 sm:h-6.5",
    selectorSizeClass: "h-4 w-6.5",
    primaryHex: "#FF6F00",
    secondaryHex: "#FB923C",
    zoneColors: ["#ff8119", "#e65c00", "#b34400", "#752b00", "#3d1600"],
    barGradient:
      "linear-gradient(115deg, rgba(255,111,0,0.92) 0%, rgba(36,16,6,0.93) 42%, rgba(18,9,4,0.95) 100%)",
    borderClass: "border-orange-400/55",
    dotClass: "bg-[#FF6F00]",
    activeButtonClass:
      "border-orange-400/70 bg-[#FF6F00]/25 text-white ring-1 ring-orange-400/40",
  },
  {
    id: "clan",
    name: "Clan",
    mosca: "clan",
    logoSrc: "/logos/rtve/clan.svg",
    logoHeightClass: "h-5 sm:h-6",
    selectorSizeClass: "h-4 w-9.5",
    primaryHex: "#FF00FF",
    secondaryHex: "#F472F4",
    zoneColors: ["#e62ce6", "#c400c4", "#910091", "#5c005c", "#2e0030"],
    barGradient:
      "linear-gradient(115deg, rgba(255,0,255,0.9) 0%, rgba(36,4,36,0.93) 42%, rgba(18,3,18,0.95) 100%)",
    borderClass: "border-fuchsia-400/55",
    dotClass: "bg-[#FF00FF]",
    activeButtonClass:
      "border-fuchsia-400/70 bg-[#FF00FF]/25 text-white ring-1 ring-fuchsia-400/40",
  },
  {
    id: "play",
    name: "RTVE Play",
    mosca: "play",
    logoSrc: "/logos/rtve/play.svg",
    logoHeightClass: "h-5 sm:h-6",
    selectorSizeClass: "h-4 w-12",
    primaryHex: "#FF5100",
    secondaryHex: "#F18601",
    zoneColors: ["#ff6a1a", "#e64800", "#b33500", "#732000", "#3b1000"],
    barGradient:
      "linear-gradient(115deg, rgba(255,81,0,0.92) 0%, rgba(28,12,6,0.94) 42%, rgba(14,7,4,0.96) 100%)",
    borderClass: "border-orange-500/55",
    dotClass: "bg-[#FF5100]",
    activeButtonClass:
      "border-orange-500/70 bg-[#FF5100]/25 text-white ring-1 ring-orange-500/40",
  },
  {
    id: "internacional",
    name: "TVE Internacional",
    mosca: "tve",
    logoSrc: "/logos/rtve/internacional.svg",
    logoHeightClass: "h-5.5 sm:h-6.5",
    selectorSizeClass: "h-4 w-7",
    primaryHex: "#0172FF",
    secondaryHex: "#60A5FA",
    zoneColors: ["#2e90ff", "#0172ff", "#004ec4", "#042d7a", "#031642"],
    barGradient:
      "linear-gradient(115deg, rgba(1,114,255,0.92) 0%, rgba(12,24,48,0.93) 42%, rgba(8,14,28,0.95) 100%)",
    borderClass: "border-blue-400/55",
    dotClass: "bg-[#0172FF]",
    activeButtonClass:
      "border-blue-400/70 bg-[#0172FF]/25 text-white ring-1 ring-blue-400/40",
  },
  {
    id: "star",
    name: "Star TVE",
    mosca: "star",
    logoSrc: "/logos/rtve/star.svg",
    logoHeightClass: "h-5 sm:h-6",
    selectorSizeClass: "h-4 w-9.5",
    primaryHex: "#00C54E",
    secondaryHex: "#4ADE80",
    zoneColors: ["#00c54e", "#00993c", "#006e2b", "#03451d", "#022410"],
    barGradient:
      "linear-gradient(115deg, rgba(0,197,78,0.9) 0%, rgba(10,32,22,0.93) 42%, rgba(7,18,14,0.95) 100%)",
    borderClass: "border-green-400/55",
    dotClass: "bg-[#00C54E]",
    activeButtonClass:
      "border-green-400/70 bg-[#00C54E]/25 text-white ring-1 ring-green-400/40",
  },
];

export const RTVE_CHANNEL_MAP: Record<RtveChannelId, RtveChannelConfig> =
  RTVE_CHANNELS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<RtveChannelId, RtveChannelConfig>
  );
