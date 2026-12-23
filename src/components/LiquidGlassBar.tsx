"use client";

/**
 * @file LiquidGlassBar.tsx
 * @description Representación visual animada de la barra Liquid Glass de CareMoji:
 * aparición secuencial (primero el círculo de edad en Quicksand con color oficial español,
 * después las burbujas de advertencia con su nombre visible y, tras unos segundos, los nombres
 * se repliegan suavemente dejando la barra compacta).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useMemo, useState } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import { INTENSITY_MAP, WARNING_MAP, getMaxIntensity } from "@/data/warnings";
import { WarningEntry } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";

export type GlassBarSize = "sm" | "md" | "lg";

type RevealPhase = "age" | "warnings-labeled" | "compact";

interface LiquidGlassBarProps {
  ageId: AgeRatingId;
  /** Etiqueta opcional (por ejemplo si difiere del ID normalizado). */
  ageLabel?: string;
  warnings: WarningEntry[];
  size?: GlassBarSize;
  showLevelBadges?: boolean;
  /** Incrementar para volver a reproducir manualmente la secuencia de aparición. */
  replayToken?: number;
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
    labelText: string;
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
    labelText: "text-[11px]",
  },
  md: {
    container: "px-3.5 py-2.5 gap-3 sm:px-6 sm:py-4 sm:gap-5",
    circle: "h-12 w-12 sm:h-16 sm:w-16",
    ageText: "text-xl sm:text-2xl",
    circleGloss: "h-3.5 w-6 top-1.5 left-2 sm:h-4 sm:w-7",
    divider: "h-9 sm:h-12",
    bubbleSize: "md",
    gap: "gap-2 sm:gap-3",
    labelText: "text-xs sm:text-[13px]",
  },
  lg: {
    container: "px-4 py-3 gap-3.5 sm:px-8 sm:py-5 sm:gap-6",
    circle: "h-14 w-14 sm:h-20 sm:w-20",
    ageText: "text-2xl sm:text-3xl",
    circleGloss: "h-4 w-7 top-1.5 left-2 sm:h-5 sm:w-8 sm:top-2 sm:left-2.5",
    divider: "h-10 sm:h-14",
    bubbleSize: "lg",
    gap: "gap-2.5 sm:gap-4",
    labelText: "text-xs sm:text-sm",
  },
};

export function LiquidGlassBar({
  ageId,
  ageLabel,
  warnings,
  size = "md",
  showLevelBadges = true,
  replayToken = 0,
}: LiquidGlassBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const dims = BAR_SIZE_STYLES[size];

  const sortedWarnings = useMemo(
    () => [...warnings].sort((a, b) => b.intensity - a.intensity),
    [warnings]
  );

  const signature = useMemo(
    () =>
      `${ageId}|${sortedWarnings
        .map((w) => `${w.warningId}:${w.intensity}`)
        .join(",")}|${replayToken}`,
    [ageId, sortedWarnings, replayToken]
  );

  const [phase, setPhase] = useState<RevealPhase>("age");

  // Secuencia: 1) solo edad -> 2) advertencias con nombre -> 3) nombres desaparecen suavemente
  useEffect(() => {
    setPhase("age");

    const showWarningsTimer = window.setTimeout(() => {
      setPhase("warnings-labeled");
    }, 520);

    const hideLabelsTimer = window.setTimeout(() => {
      setPhase("compact");
    }, 3700);

    return () => {
      window.clearTimeout(showWarningsTimer);
      window.clearTimeout(hideLabelsTimer);
    };
  }, [signature]);

  const showWarnings = phase !== "age";
  const showLabels = phase === "warnings-labeled";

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
          "liquid-glass-bar animate-glass-float hover:[animation-play-state:paused] hover:scale-[1.015] relative flex max-w-full flex-wrap items-center justify-center rounded-[2rem] sm:rounded-full transition-all duration-500",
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

        {/* Paso 1: Círculo de color con la edad en tipografía Quicksand */}
        <div
          key={`${ageId}-${replayToken}`}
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
              "font-quicksand relative z-10 font-bold leading-none tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]",
              dims.ageText,
              ageConfig.textColor,
            ].join(" ")}
          >
            {ageLabel ?? ageConfig.label}
          </span>
        </div>

        {/* Paso 2 y 3: Separador + Burbujas de advertencia con nombre temporal */}
        {showWarnings && (
          <>
            <div
              aria-hidden="true"
              className={[
                "animate-fade-in relative z-10 hidden w-px shrink-0 bg-linear-to-b from-transparent via-white/30 to-transparent sm:block",
                dims.divider,
              ].join(" ")}
            />

            <div
              className={[
                "relative z-10 flex flex-wrap items-center justify-center transition-all duration-500",
                dims.gap,
              ].join(" ")}
            >
              {sortedWarnings.length > 0 ? (
                sortedWarnings.map((entry, idx) => {
                  const cat = WARNING_MAP[entry.warningId];
                  return (
                    <div
                      key={`${signature}-${entry.warningId}`}
                      className={[
                        "animate-bubble-pop inline-flex items-center rounded-full transition-all duration-700 ease-in-out",
                        showLabels
                          ? "border border-white/15 bg-white/10 py-0.5 pl-0.5 pr-3 backdrop-blur-md"
                          : "border border-transparent bg-transparent p-0",
                      ].join(" ")}
                      style={{
                        animationDelay: `${Math.min(idx * 85, 420)}ms`,
                      }}
                    >
                      <EmojiBubble
                        warningId={entry.warningId}
                        intensity={entry.intensity}
                        note={entry.note}
                        size={dims.bubbleSize}
                        showLevelBadge={showLevelBadges}
                      />
                      <span
                        className={[
                          "overflow-hidden whitespace-nowrap font-semibold text-white/95 transition-all duration-700 ease-in-out",
                          dims.labelText,
                          showLabels
                            ? "ml-2 max-w-36 opacity-100"
                            : "ml-0 max-w-0 opacity-0",
                        ].join(" ")}
                      >
                        {cat.shortLabel}
                      </span>
                    </div>
                  );
                })
              ) : (
                <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-md">
                  <span>🌿</span>
                  <span>Sin advertencias destacadas</span>
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
