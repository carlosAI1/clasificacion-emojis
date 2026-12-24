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
        style={{
          backgroundImage: `linear-gradient(90deg, ${start.accentHex} 0%, ${end.accentHex} 100%)`,
        }}
        className={[
          "keep-dark font-quicksand inline-flex items-center justify-center rounded-full border border-white/30 font-bold text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]",
          SIZE_CLASSES[size],
          className,
        ].join(" ")}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      title={start.title}
      style={{ backgroundColor: start.accentHex }}
      className={[
        "keep-dark font-quicksand inline-flex items-center justify-center rounded-full border border-white/25 font-bold text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]",
        SIZE_CLASSES[size],
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
