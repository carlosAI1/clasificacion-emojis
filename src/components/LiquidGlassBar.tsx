"use client";

/**
 * @file LiquidGlassBar.tsx
 * @description Representación visual de la barra Liquid Glass de CareMoji:
 * círculo de color con la edad en Quicksand según la normativa española y burbujas
 * de advertencia coloreadas según su intensidad (1 a 4).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import { INTENSITY_MAP, getMaxIntensity } from "@/data/warnings";
import { WarningEntry } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";

export type GlassBarSize = "sm" | "md" | "lg";

interface LiquidGlassBarProps {
  ageId: AgeRatingId;
  /** Etiqueta opcional (por ejemplo si difiere del ID normalizado). */
  ageLabel?: string;
  warnings: WarningEntry[];
  size?: GlassBarSize;
  showLevelBadges?: boolean;
}

const BAR_SIZE_STYLES: Record<
  GlassBarSize,
  {
    container: string;
    circle: string;
    ageText: string;
    circleGloss: string;
    divider: string;
    bubbleSize: "sm" | "md" | "lg";
    gap: string;
  }
> = {
  sm: {
    container: "px-3 py-2 gap-2.5 sm:px-3.5 sm:py-2.5 sm:gap-3",
    circle: "h-10 w-10 sm:h-11 sm:w-11",
    ageText: "text-base",
    circleGloss: "h-3 w-4 top-1 left-1.5",
    divider: "h-7 sm:h-8",
    bubbleSize: "sm",
    gap: "gap-1.5 sm:gap-2",
  },
  md: {
    container: "px-3.5 py-2.5 gap-3 sm:px-6 sm:py-4 sm:gap-5",
    circle: "h-12 w-12 sm:h-16 sm:w-16",
    ageText: "text-xl sm:text-2xl",
    circleGloss: "h-3.5 w-6 top-1.5 left-2 sm:h-4 sm:w-7",
    divider: "h-9 sm:h-12",
    bubbleSize: "md",
    gap: "gap-2 sm:gap-3",
  },
  lg: {
    container: "px-4 py-3 gap-3.5 sm:px-8 sm:py-5 sm:gap-6",
    circle: "h-14 w-14 sm:h-20 sm:w-20",
    ageText: "text-2xl sm:text-3xl",
    circleGloss: "h-4 w-7 top-1.5 left-2 sm:h-5 sm:w-8 sm:top-2 sm:left-2.5",
    divider: "h-10 sm:h-14",
    bubbleSize: "lg",
    gap: "gap-2.5 sm:gap-4",
  },
};

export const LiquidGlassBar = memo(function LiquidGlassBar({
  ageId,
  ageLabel,
  warnings,
  size = "sm",
  showLevelBadges = true,
}: LiquidGlassBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const dims = BAR_SIZE_STYLES[size];

  const sortedWarnings = useMemo(
    () => [...warnings].sort((a, b) => b.intensity - a.intensity),
    [warnings]
  );

  const maxIntensity = getMaxIntensity(sortedWarnings);
  const auraRightHex = maxIntensity
    ? INTENSITY_MAP[maxIntensity].accentHex
    : ageConfig.accentHex;

  return (
    <div className="relative inline-flex max-w-full items-center justify-center">
      {/* Halo ambiental tintado por la edad y la intensidad máxima */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full opacity-45 blur-2xl"
        style={{
          background: `linear-gradient(90deg, ${ageConfig.accentHex}99 0%, ${auraRightHex}77 100%)`,
        }}
      />

      {/* Contenedor principal Liquid Glass */}
      <div
        className={[
          "liquid-glass-bar relative flex max-w-full flex-wrap items-center justify-center rounded-4xl sm:rounded-full",
          dims.container,
        ].join(" ")}
      >
        {/* Filetes de reflejo especular fijos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div className="absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/65 to-transparent" />
          <div className="absolute inset-x-8 bottom-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Círculo de color con la edad en tipografía Quicksand */}
        <div className="group/age relative z-10 hover:z-30 flex shrink-0 items-center justify-center">
          <div
            aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
            className={[
              "relative flex shrink-0 items-center justify-center rounded-full border-2 select-none",
              dims.circle,
              ageConfig.circleBg,
              ageConfig.circleBorder,
              ageConfig.circleGlow,
            ].join(" ")}
          >
            {/* Brillo especular superior del círculo de edad */}
            <span
              aria-hidden="true"
              className={[
                "pointer-events-none absolute rounded-full bg-white/50 blur-[2px] -rotate-20",
                dims.circleGloss,
              ].join(" ")}
            />
            <span
              className={[
                "font-quicksand relative z-10 font-bold leading-none tracking-tight antialiased [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]",
                dims.ageText,
                ageConfig.textColor,
              ].join(" ")}
            >
              {ageLabel ?? ageConfig.label}
            </span>
          </div>

          {/* Tooltip informativo de edad */}
          <div
            role="tooltip"
            className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-3 w-56 -translate-x-1/2 translate-y-1.5 rounded-xl border border-white/15 bg-slate-950/95 p-2.5 text-left opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-200 ease-out group-hover/age:visible group-hover/age:translate-y-0 group-hover/age:opacity-100"
          >
            <div className="flex items-center gap-2">
              <span
                className={[
                  "font-quicksand inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                  ageConfig.circleBg,
                  ageConfig.circleBorder,
                  ageConfig.textColor,
                ].join(" ")}
              >
                {ageConfig.label}
              </span>
              <span className="text-xs font-bold text-white leading-tight">
                {ageConfig.title}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
              {ageConfig.description}
            </p>
          </div>
        </div>

        {/* Separador y burbujas de advertencia (solo visibles si hay advertencias) */}
        {sortedWarnings.length > 0 && (
          <>
            <div
              aria-hidden="true"
              className={[
                "relative z-10 hidden w-px shrink-0 bg-linear-to-b from-transparent via-white/30 to-transparent sm:block",
                dims.divider,
              ].join(" ")}
            />

            <div
              className={[
                "relative z-10 flex flex-wrap items-center justify-center",
                dims.gap,
              ].join(" ")}
            >
              {sortedWarnings.map((entry) => (
                <EmojiBubble
                  key={entry.warningId}
                  warningId={entry.warningId}
                  intensity={entry.intensity}
                  note={entry.note}
                  size={dims.bubbleSize}
                  showLevelBadge={showLevelBadges}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
});
