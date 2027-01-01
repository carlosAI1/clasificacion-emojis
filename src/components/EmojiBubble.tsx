"use client";

/**
 * @file EmojiBubble.tsx
 * @description Renderiza un emoji de advertencia envuelto en una burbuja coloreada
 * según su intensidad (1 a 4), en variante `glossy` (traslúcida con brillo especular)
 * o `flat` (2D plana con interior oscurecido y contorno vivo para barras broadcast).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo } from "react";
import { INTENSITY_MAP, WARNING_MAP } from "@/data/warnings";
import { IntensityLevel, WarningId } from "@/types/content";

interface EmojiBubbleProps {
  warningId: WarningId;
  intensity: IntensityLevel;
  note?: string;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "glossy" | "flat";
  showLevelBadge?: boolean;
  showTooltip?: boolean;
  onClick?: () => void;
}

const FLAT_DARK_FILL: Record<IntensityLevel, string> = {
  1: "#0a261c",
  2: "#291f07",
  3: "#2c1608",
  4: "#2c0d16",
};

const SIZE_CLASSES = {
  xs: {
    bubble: "h-7 w-7 text-sm",
    gloss: "h-2 w-2.5 top-0.5 left-1",
    pip: "h-3.5 w-3.5 text-[8px] -bottom-0.5 -right-0.5",
  },
  sm: {
    bubble: "h-10 w-10 text-lg",
    gloss: "h-3 w-4 top-1 left-1.5",
    pip: "h-4 w-4 text-[9px] -bottom-1 -right-1",
  },
  md: {
    bubble: "h-12 w-12 text-2xl",
    gloss: "h-3.5 w-5 top-1 left-2",
    pip: "h-5 w-5 text-[10px] -bottom-1 -right-1",
  },
  lg: {
    bubble: "h-16 w-16 text-3xl",
    gloss: "h-4 w-6 top-1.5 left-2.5",
    pip: "h-6 w-6 text-xs -bottom-1 -right-1",
  },
};

export const EmojiBubble = memo(function EmojiBubble({
  warningId,
  intensity,
  note,
  size = "md",
  variant = "glossy",
  showLevelBadge = true,
  onClick,
}: EmojiBubbleProps) {
  const warning = WARNING_MAP[warningId];
  const config = INTENSITY_MAP[intensity];
  const dims = SIZE_CLASSES[size];
  const isFlat = variant === "flat";

  const Tag = onClick ? "button" : "div";

  return (
    <div className="relative inline-flex flex-col items-center">
      <Tag
        type={onClick ? "button" : undefined}
        onClick={onClick}
        aria-label={`${warning.label}: intensidad ${config.label} (${intensity} de 4)${
          note ? `. ${note}` : ""
        }`}
        style={
          isFlat
            ? {
                backgroundColor: FLAT_DARK_FILL[intensity],
                borderColor: config.accentHex,
              }
            : undefined
        }
        className={[
          "relative flex items-center justify-center rounded-full border-2 transition-transform duration-150 ease-out select-none",
          dims.bubble,
          isFlat
            ? ""
            : [config.bubbleBg, config.bubbleBorder, config.bubbleGlow].join(" "),
          onClick
            ? "cursor-pointer hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/60"
            : "hover:scale-110",
        ].join(" ")}
      >
        {/* Brillo especular ligero sin filter:blur (solo en variante glossy) */}
        {!isFlat && (
          <span
            aria-hidden="true"
            className={[
              "pointer-events-none absolute rounded-full bg-white/35 -rotate-25",
              dims.gloss,
            ].join(" ")}
          />
        )}

        {/* Emoji */}
        <span
          role="img"
          aria-hidden="true"
          className="relative z-10"
        >
          {warning.emoji}
        </span>

        {/* Intensity level badge on the bubble rim */}
        {showLevelBadge && (
          <span
            aria-hidden="true"
            className={[
              "absolute z-20 flex items-center justify-center rounded-full border border-slate-950/90 font-bold text-slate-950",
              isFlat ? "" : "shadow-sm",
              dims.pip,
              config.barColor,
            ].join(" ")}
          >
            {intensity}
          </span>
        )}
      </Tag>
    </div>
  );
});
