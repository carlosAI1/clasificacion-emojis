"use client";

/**
 * @file LiquidGlassBar.tsx
 * @description Representación visual animada de la barra Liquid Glass de SelloEmoji:
 * flotación suave, halo respiratorio, reflejos cáusticos, círculo de color con la edad
 * en tipografía Quicksand y burbujas de advertencia coloreadas según su intensidad (1 a 4).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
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
  /** Variante sobre fondo claro para ajustar contraste del texto auxiliar. */
  lightBackdrop?: boolean;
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
    container: "px-3.5 py-2.5 gap-3",
    circle: "h-11 w-11",
    ageText: "text-base",
    circleGloss: "h-3 w-5 top-1 left-1.5",
    divider: "h-8",
    bubbleSize: "sm",
    gap: "gap-2",
  },
  md: {
    container: "px-5 py-3.5 gap-4 sm:px-6 sm:py-4 sm:gap-5",
    circle: "h-14 w-14 sm:h-16 sm:w-16",
    ageText: "text-xl sm:text-2xl",
    circleGloss: "h-4 w-7 top-1.5 left-2",
    divider: "h-10 sm:h-12",
    bubbleSize: "md",
    gap: "gap-2.5 sm:gap-3",
  },
  lg: {
    container: "px-6 py-4 gap-5 sm:px-8 sm:py-5 sm:gap-6",
    circle: "h-16 w-16 sm:h-20 sm:w-20",
    ageText: "text-2xl sm:text-3xl",
    circleGloss: "h-5 w-8 top-2 left-2.5",
    divider: "h-12 sm:h-14",
    bubbleSize: "lg",
    gap: "gap-3 sm:gap-4",
  },
};

export function LiquidGlassBar({
  ageId,
  ageLabel,
  warnings,
  size = "md",
  showLevelBadges = true,
  lightBackdrop = false,
}: LiquidGlassBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const dims = BAR_SIZE_STYLES[size];

  const sortedWarnings = [...warnings].sort(
    (a, b) => b.intensity - a.intensity
  );
  const maxIntensity = getMaxIntensity(sortedWarnings);
  const auraHex = maxIntensity
    ? INTENSITY_MAP[maxIntensity].accentHex
    : ageConfig.accentHex;

  return (
    <div className="animate-glass-enter relative inline-flex max-w-full items-center justify-center">
      {/* Halo ambiental animado tintado por la edad y la intensidad máxima */}
      <div
        aria-hidden="true"
        className="animate-glass-aura pointer-events-none absolute -inset-4 rounded-full blur-2xl transition-colors duration-500"
        style={{
          background: `linear-gradient(90deg, ${ageConfig.accentHex}99 0%, ${auraHex}77 100%)`,
        }}
      />

      {/* Contenedor principal Liquid Glass con flotación suave y realce al pasar el cursor */}
      <div
        className={[
          "liquid-glass-bar animate-glass-float hover:[animation-play-state:paused] hover:scale-[1.015] relative flex max-w-full flex-wrap items-center justify-center rounded-[2.25rem] sm:rounded-full transition-all duration-300",
          dims.container,
        ].join(" ")}
      >
        {/* Capas de reflejo especular y cáustica animadas (overflow-hidden aislado para no cortar tooltips) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div className="animate-liquid-shimmer absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/25 to-transparent" />
          <div
            className="animate-glass-caustic absolute inset-y-0 w-1/4"
            style={{
              background: `linear-gradient(90deg, transparent, ${ageConfig.accentHex}44, transparent)`,
            }}
          />
          <div className="absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/75 to-transparent" />
          <div className="absolute inset-x-8 bottom-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Círculo de color con la edad en tipografía Quicksand */}
        <div
          key={ageId}
          title={`${ageConfig.label} · ${ageConfig.title}`}
          aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
          className={[
            "animate-age-pop relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 select-none transition-all duration-300 hover:scale-105",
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
              "font-quicksand relative z-10 font-bold leading-none tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
              dims.ageText,
              ageConfig.textColor,
            ].join(" ")}
          >
            {ageLabel ?? ageConfig.label}
          </span>
        </div>

        {/* Separador de cristal translúcido */}
        <div
          aria-hidden="true"
          className={[
            "relative z-10 hidden w-px shrink-0 sm:block",
            dims.divider,
            lightBackdrop
              ? "bg-linear-to-b from-transparent via-slate-900/25 to-transparent"
              : "bg-linear-to-b from-transparent via-white/30 to-transparent",
          ].join(" ")}
        />

        {/* Burbujas de advertencia de contenido con color de intensidad */}
        <div
          className={[
            "relative z-10 flex flex-wrap items-center justify-center",
            dims.gap,
          ].join(" ")}
        >
          {sortedWarnings.length > 0 ? (
            sortedWarnings.map((entry, idx) => (
              <div
                key={`${entry.warningId}-${entry.intensity}`}
                className="animate-bubble-pop"
                style={{ animationDelay: `${Math.min(idx * 45, 320)}ms` }}
              >
                <EmojiBubble
                  warningId={entry.warningId}
                  intensity={entry.intensity}
                  note={entry.note}
                  size={dims.bubbleSize}
                  showLevelBadge={showLevelBadges}
                />
              </div>
            ))
          ) : (
            <span
              className={[
                "animate-fade-in inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md",
                lightBackdrop
                  ? "border-slate-900/15 bg-white/55 text-slate-800"
                  : "border-emerald-300/35 bg-emerald-500/15 text-emerald-100",
              ].join(" ")}
            >
              <span>🌿</span>
              <span>Sin advertencias destacadas</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
