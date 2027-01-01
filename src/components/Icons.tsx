/**
 * @file Icons.tsx
 * @description Módulo unificado de iconos basado en Phosphor Icons (`@phosphor-icons/react/dist/ssr`),
 * compatible con Server y Client Components de Next.js 16. Aplica pesos `duotone` a los iconos
 * principales y `bold` a flechas y controles de interfaz para armonizar con la tipografía redondeada.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import type { IconProps } from "@phosphor-icons/react";
import {
  ArrowClockwise,
  ArrowCounterClockwise,
  ArrowRight as PhArrowRight,
  ArrowsInLineVertical,
  ArrowsLeftRight,
  ArrowUpRight as PhArrowUpRight,
  BookOpenText,
  CalendarBlank,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  CaretUpDown,
  Check as PhCheck,
  Copy as PhCopy,
  FilmSlate,
  GearSix,
  House,
  List,
  LockSimple,
  LockSimpleOpen,
  MagicWand,
  MagnifyingGlass,
  Palette as PhPalette,
  Rows,
  ShieldCheck as PhShieldCheck,
  ShieldSlash,
  Shuffle as PhShuffle,
  Sliders as PhSliders,
  SlidersHorizontal as PhSlidersHorizontal,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  SquaresFour,
  X as PhX,
} from "@phosphor-icons/react/dist/ssr";

const withWeight = (
  Comp: React.ComponentType<IconProps>,
  defaultWeight: IconProps["weight"]
) => {
  const Wrapped = ({ weight = defaultWeight, ...props }: IconProps) => (
    <Comp weight={weight} {...props} />
  );
  Wrapped.displayName = Comp.displayName || Comp.name || "PhosphorIcon";
  return Wrapped;
};

// Controles y direccionales (trazo redondeado nítido)
export const ArrowRight = withWeight(PhArrowRight, "bold");
export const ArrowRightLeft = withWeight(ArrowsLeftRight, "bold");
export const ArrowUpRight = withWeight(PhArrowUpRight, "bold");
export const Check = withWeight(PhCheck, "bold");
export const ChevronDown = withWeight(CaretDown, "bold");
export const ChevronLeft = withWeight(CaretLeft, "bold");
export const ChevronRight = withWeight(CaretRight, "bold");
export const ChevronUp = withWeight(CaretUp, "bold");
export const ChevronsDownUp = withWeight(ArrowsInLineVertical, "bold");
export const ChevronsUpDown = withWeight(CaretUpDown, "bold");
export const Menu = withWeight(List, "bold");
export const RotateCcw = withWeight(ArrowCounterClockwise, "bold");
export const RotateCw = withWeight(ArrowClockwise, "bold");
export const Search = withWeight(MagnifyingGlass, "bold");
export const Shuffle = withWeight(PhShuffle, "bold");
export const X = withWeight(PhX, "bold");

// Iconos temáticos y de navegación (estilo duotone)
export const BookOpen = withWeight(BookOpenText, "duotone");
export const Calendar = withWeight(CalendarBlank, "duotone");
export const Copy = withWeight(PhCopy, "duotone");
export const Film = withWeight(FilmSlate, "duotone");
export const Home = withWeight(House, "duotone");
export const LayoutGrid = withWeight(SquaresFour, "duotone");
export const Lock = withWeight(LockSimple, "duotone");
export const Palette = withWeight(PhPalette, "duotone");
export const Rows3 = withWeight(Rows, "duotone");
export const Settings = withWeight(GearSix, "duotone");
export const ShieldCheck = withWeight(PhShieldCheck, "duotone");
export const ShieldOff = withWeight(ShieldSlash, "duotone");
export const Sliders = withWeight(PhSliders, "duotone");
export const SlidersHorizontal = withWeight(PhSlidersHorizontal, "duotone");
export const Sparkles = withWeight(Sparkle, "duotone");
export const Unlock = withWeight(LockSimpleOpen, "duotone");
export const Volume2 = withWeight(SpeakerHigh, "duotone");
export const VolumeX = withWeight(SpeakerSlash, "duotone");
export const Wand2 = withWeight(MagicWand, "duotone");
