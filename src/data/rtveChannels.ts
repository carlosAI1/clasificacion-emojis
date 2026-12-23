/**
 * @file rtveChannels.ts
 * @description Paleta oficial de canales de RTVE para la línea gráfica inspirada en
 * la renovación visual de RTVE (moscas limpias en blanco con haces de luz y colores
 * identitarios de cada cadena: La 1, La 2, 24h, Teledeporte, Clan y RTVE Play).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

export type RtveChannelId = "la1" | "la2" | "24h" | "tdp" | "clan" | "play";

export interface RtveChannelConfig {
  id: RtveChannelId;
  name: string;
  /** Etiqueta minimalista de la mosca blanca en antena. */
  mosca: string;
  primaryHex: string;
  secondaryHex: string;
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
    primaryHex: "#0066FF",
    secondaryHex: "#38BDF8",
    barGradient:
      "linear-gradient(115deg, rgba(0,102,255,0.92) 0%, rgba(15,23,42,0.92) 42%, rgba(9,14,30,0.94) 100%)",
    borderClass: "border-sky-400/55",
    dotClass: "bg-[#0066FF]",
    activeButtonClass:
      "border-sky-400/70 bg-[#0066FF]/25 text-white ring-1 ring-sky-400/40",
  },
  {
    id: "la2",
    name: "La 2",
    mosca: "2",
    primaryHex: "#00B894",
    secondaryHex: "#34D399",
    barGradient:
      "linear-gradient(115deg, rgba(0,184,148,0.9) 0%, rgba(10,31,30,0.93) 42%, rgba(7,18,22,0.94) 100%)",
    borderClass: "border-emerald-400/55",
    dotClass: "bg-[#00B894]",
    activeButtonClass:
      "border-emerald-400/70 bg-[#00B894]/25 text-white ring-1 ring-emerald-400/40",
  },
  {
    id: "24h",
    name: "24h",
    mosca: "24h",
    primaryHex: "#E11D48",
    secondaryHex: "#FB7185",
    barGradient:
      "linear-gradient(115deg, rgba(225,29,72,0.92) 0%, rgba(30,10,18,0.93) 42%, rgba(15,8,14,0.95) 100%)",
    borderClass: "border-rose-400/55",
    dotClass: "bg-[#E11D48]",
    activeButtonClass:
      "border-rose-400/70 bg-[#E11D48]/25 text-white ring-1 ring-rose-400/40",
  },
  {
    id: "tdp",
    name: "Teledeporte",
    mosca: "tdp",
    primaryHex: "#F97316",
    secondaryHex: "#FDBA74",
    barGradient:
      "linear-gradient(115deg, rgba(249,115,22,0.92) 0%, rgba(32,16,8,0.93) 42%, rgba(16,10,8,0.95) 100%)",
    borderClass: "border-orange-400/55",
    dotClass: "bg-[#F97316]",
    activeButtonClass:
      "border-orange-400/70 bg-[#F97316]/25 text-white ring-1 ring-orange-400/40",
  },
  {
    id: "clan",
    name: "Clan",
    mosca: "clan",
    primaryHex: "#EC4899",
    secondaryHex: "#F472B6",
    barGradient:
      "linear-gradient(115deg, rgba(236,72,153,0.92) 0%, rgba(32,10,26,0.93) 42%, rgba(16,8,18,0.95) 100%)",
    borderClass: "border-pink-400/55",
    dotClass: "bg-[#EC4899]",
    activeButtonClass:
      "border-pink-400/70 bg-[#EC4899]/25 text-white ring-1 ring-pink-400/40",
  },
  {
    id: "play",
    name: "RTVE Play",
    mosca: "play",
    primaryHex: "#FF6B00",
    secondaryHex: "#F59E0B",
    barGradient:
      "linear-gradient(115deg, rgba(255,107,0,0.92) 0%, rgba(18,14,24,0.94) 42%, rgba(9,9,16,0.96) 100%)",
    borderClass: "border-amber-400/55",
    dotClass: "bg-[#FF6B00]",
    activeButtonClass:
      "border-amber-400/70 bg-[#FF6B00]/25 text-white ring-1 ring-amber-400/40",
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
