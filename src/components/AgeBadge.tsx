/**
 * @file AgeBadge.tsx
 * @description Marcador circular oficial de clasificación por edad (normativa española en Quicksand).
 * Para obras con cambio de tono (ej. "7 → 16"), renderiza dos círculos independientes en sus
 * colores oficiales separados por una flecha.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo } from "react";
import { parseAgeRange } from "@/data/ageRules";

interface AgeBadgeProps {
  ageGuidance: string;
  size?: "xs" | "sm" | "md";
  shape?: "pill" | "circle";
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const SIZE_CLASSES = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

const CIRCLE_SIZE_CLASSES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-[11px]",
  md: "h-8 w-8 text-xs",
};

const CHIP_SIZE_CLASSES = {
  xs: "min-w-4.5 px-1.5 py-0.5 text-[10px]",
  sm: "min-w-5 px-1.5 py-0.5 text-[10px]",
  md: "min-w-6 px-2 py-0.5 text-[11px]",
};

const RANGE_CIRCLE_CLASSES = {
  xs: "h-5.5 w-5.5 text-[9px]",
  sm: "h-6 w-6 text-[10px]",
  md: "h-7 w-7 text-[11px]",
};

export const AgeBadge = memo(function AgeBadge({
  ageGuidance,
  size = "sm",
  shape = "circle",
  orientation = "horizontal",
  className = "",
}: AgeBadgeProps) {
  const { start, end, isRange, label } = parseAgeRange(ageGuidance);

  if (shape === "circle") {
    if (isRange) {
      const isVertical = orientation === "vertical";
      return (
        <span
          title={`Cambio de tono: ${start.title} → ${end.title}`}
          className={[
            "keep-dark font-quicksand inline-flex shrink-0 items-center whitespace-nowrap font-bold text-white",
            isVertical ? "flex-col gap-0.5" : "flex-row gap-1",
            className,
          ].join(" ")}
        >
          <span
            style={{ backgroundColor: start.accentHex }}
            className={[
              "inline-flex items-center justify-center rounded-full border border-white/25 leading-none text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]",
              RANGE_CIRCLE_CLASSES[size],
            ].join(" ")}
          >
            {start.label}
          </span>
          <span
            className="text-[10px] leading-none text-slate-300"
            aria-hidden="true"
          >
            {isVertical ? "↓" : "→"}
          </span>
          <span
            style={{ backgroundColor: end.accentHex }}
            className={[
              "inline-flex items-center justify-center rounded-full border border-white/25 leading-none text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]",
              RANGE_CIRCLE_CLASSES[size],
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
          "keep-dark font-quicksand inline-flex shrink-0 items-center justify-center rounded-full border border-white/25 font-bold leading-none text-white shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]",
          CIRCLE_SIZE_CLASSES[size],
          className,
        ].join(" ")}
      >
        {label}
      </span>
    );
  }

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
});
