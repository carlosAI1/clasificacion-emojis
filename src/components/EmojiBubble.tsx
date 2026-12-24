"use client";

/**
 * @file EmojiBubble.tsx
 * @description Renderiza un emoji de advertencia envuelto en una burbuja
 * coloreada con brillo especular, halo, transiciones animadas e indicador numérico
 * según su intensidad (1 a 4).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo } from "react";
import { INTENSITY_MAP, WARNING_MAP } from "@/data/warnings";
import { IntensityLevel, WarningId } from "@/types/content";

interface EmojiBubbleProps {
  warningId: WarningId;
  intensity: IntensityLevel;
  note?: string;
  size?: "sm" | "md" | "lg";
  showLevelBadge?: boolean;
  showTooltip?: boolean;
  onClick?: () => void;
}

const SIZE_CLASSES = {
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
  showLevelBadge = true,
  showTooltip = true,
  onClick,
}: EmojiBubbleProps) {
  const warning = WARNING_MAP[warningId];
  const config = INTENSITY_MAP[intensity];
  const dims = SIZE_CLASSES[size];

  const Tag = onClick ? "button" : "div";

  return (
    <div className="group/bubble relative hover:z-30 focus-within:z-30 inline-flex flex-col items-center">
      <Tag
        type={onClick ? "button" : undefined}
        onClick={onClick}
        aria-label={`${warning.label}: intensidad ${config.label} (${intensity} de 4)${
          note ? `. ${note}` : ""
        }`}
        className={[
          "relative flex items-center justify-center rounded-full border-2 backdrop-blur-md transition-all duration-300 ease-out select-none",
          dims.bubble,
          config.bubbleBg,
          config.bubbleBorder,
          config.bubbleGlow,
          onClick
            ? "cursor-pointer hover:scale-115 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/60"
            : "hover:scale-115",
        ].join(" ")}
      >
        {/* Specular highlight to give a tactile colored bubble feel over the emoji */}
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute rounded-full bg-white/45 blur-[1.5px] -rotate-25",
            dims.gloss,
          ].join(" ")}
        />

        {/* Subtle colored glass sheen over the emoji */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full opacity-25 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 65% 75%, transparent 35%, ${config.accentHex} 100%)`,
          }}
        />

        {/* Emoji */}
        <span
          role="img"
          aria-hidden="true"
          className="relative z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
        >
          {warning.emoji}
        </span>

        {/* Intensity level badge on the bubble rim */}
        {showLevelBadge && (
          <span
            aria-hidden="true"
            className={[
              "absolute z-20 flex items-center justify-center rounded-full border border-slate-950/80 font-bold text-slate-950 shadow-sm",
              dims.pip,
              config.barColor,
            ].join(" ")}
          >
            {intensity}
          </span>
        )}
      </Tag>

      {/* Hover tooltip */}
      {showTooltip && (
        <div
          role="tooltip"
          className="keep-dark pointer-events-none invisible absolute bottom-full left-1/2 z-40 mb-2.5 w-52 -translate-x-1/2 translate-y-1.5 rounded-xl border border-white/15 bg-slate-950/95 p-2.5 text-left opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-200 ease-out group-hover/bubble:visible group-hover/bubble:translate-y-0 group-hover/bubble:opacity-100"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">
              {warning.emoji} {warning.label}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className={[
                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                config.badgeBg,
                config.badgeText,
              ].join(" ")}
            >
              {config.label} · {intensity}/4
            </span>
          </div>
          {note && (
            <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
              {note}
            </p>
          )}
        </div>
      )}
    </div>
  );
});
