/**
 * @file AgeBadge.tsx
 * @description Pastilla unificada de clasificación por edad (normativa española en Quicksand).
 * Para obras con cambio de tono (ej. "7 → 16"), aplica un gradiente lineal horizontal desde
 * el color de la edad inicial a la izquierda hasta el color de la edad final a la derecha.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import { parseAgeRange } from "@/data/ageRules";

interface AgeBadgeProps {
  ageGuidance: string;
  size?: "xs" | "sm" | "md";
  className?: string;
}

const SIZE_CLASSES = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

const CHIP_SIZE_CLASSES = {
  xs: "min-w-4.5 px-1.5 py-0.5 text-[10px]",
  sm: "min-w-5 px-1.5 py-0.5 text-[10px]",
  md: "min-w-6 px-2 py-0.5 text-[11px]",
};

export function AgeBadge({
  ageGuidance,
  size = "sm",
  className = "",
}: AgeBadgeProps) {
  const { start, end, isRange, label } = parseAgeRange(ageGuidance);

  if (isRange) {
    return (
      <span
        title={`Cambio de tono: ${start.title} → ${end.title}`}
        className={[
          "keep-dark font-quicksand inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/20 bg-slate-950/75 p-0.5 font-bold text-white shadow-sm",
          className,
        ].join(" ")}
      >
        <span
          style={{ backgroundColor: start.accentHex }}
          className={[
            "inline-flex items-center justify-center rounded-full leading-none text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]",
            CHIP_SIZE_CLASSES[size],
          ].join(" ")}
        >
          {start.label}
        </span>
        <span className="text-[10px] leading-none text-white/75" aria-hidden="true">
          →
        </span>
        <span
          style={{ backgroundColor: end.accentHex }}
          className={[
            "inline-flex items-center justify-center rounded-full leading-none text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]",
            CHIP_SIZE_CLASSES[size],
          ].join(" ")}
        >
          {end.label}
        </span>
      </span>
    );
  }

  return (
    <span
      title={start.title}
      style={{ backgroundColor: start.accentHex }}
      className={[
        "keep-dark font-quicksand inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/25 font-bold text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]",
        SIZE_CLASSES[size],
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
