"use client";

/**
 * @file LiquidGlassBar.tsx
 * @description Representación visual de la barra Liquid Glass de CareMoji con
 * sistema hover interactivo: círculo de color con la edad en Quicksand según la
 * normativa española y burbujas de advertencia coloreadas según su intensidad (1 a 4).
 * Al pasar el cursor sobre la barra, la edad o cada advertencia, responde con realce,
 * foco selectivo, cambio dinámico de halo y tooltips informativos.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useMemo, useState } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import { INTENSITY_MAP, WARNING_MAP, getMaxIntensity } from "@/data/warnings";
import { WarningEntry, WarningId } from "@/types/content";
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

type HoverTarget =
  | null
  | { type: "bar" }
  | { type: "age" }
  | { type: "warning"; id: WarningId };

export function LiquidGlassBar({
  ageId,
  ageLabel,
  warnings,
  size = "sm",
  showLevelBadges = true,
}: LiquidGlassBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const dims = BAR_SIZE_STYLES[size];

  const [hoverTarget, setHoverTarget] = useState<HoverTarget>(null);
  const isBarHovered = hoverTarget !== null;
  const isAgeHovered = hoverTarget?.type === "age";
  const hoveredWarningId =
    hoverTarget?.type === "warning" ? hoverTarget.id : null;

  const sortedWarnings = useMemo(
    () => [...warnings].sort((a, b) => b.intensity - a.intensity),
    [warnings]
  );

  const hoveredEntry = useMemo(
    () =>
      hoveredWarningId
        ? sortedWarnings.find((w) => w.warningId === hoveredWarningId) ?? null
        : null,
    [hoveredWarningId, sortedWarnings]
  );

  const maxIntensity = getMaxIntensity(sortedWarnings);
  const defaultAuraHex = maxIntensity
    ? INTENSITY_MAP[maxIntensity].accentHex
    : ageConfig.accentHex;

  // El halo responde en directo al elemento sobre el que está el cursor
  const activeAuraLeft = hoveredEntry
    ? INTENSITY_MAP[hoveredEntry.intensity].accentHex
    : ageConfig.accentHex;
  const activeAuraRight = isAgeHovered
    ? ageConfig.accentHex
    : hoveredEntry
      ? INTENSITY_MAP[hoveredEntry.intensity].accentHex
      : defaultAuraHex;

  const hasFocusTarget = isAgeHovered || hoveredWarningId !== null;

  return (
    <div
      className="group/glass relative inline-flex max-w-full items-center justify-center"
      onMouseEnter={() => setHoverTarget((prev) => prev ?? { type: "bar" })}
      onMouseLeave={() => setHoverTarget(null)}
    >
      {/* Halo ambiental reactivo al hover */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute -inset-4 rounded-full blur-2xl transition-all duration-300 ease-out",
          isBarHovered ? "opacity-75 scale-105" : "opacity-40 scale-100",
        ].join(" ")}
        style={{
          background: `linear-gradient(90deg, ${activeAuraLeft}aa 0%, ${activeAuraRight}88 100%)`,
        }}
      />

      {/* Contenedor principal Liquid Glass con respuesta táctil al hover */}
      <div
        className={[
          "liquid-glass-bar relative flex max-w-full flex-wrap items-center justify-center rounded-4xl sm:rounded-full transition-all duration-300 ease-out",
          isBarHovered
            ? "-translate-y-1 scale-[1.02] ring-1 ring-white/35"
            : "translate-y-0 scale-100",
          dims.container,
        ].join(" ")}
      >
        {/* Capas de reflejo especular que se activan suavemente al hacer hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div
            className={[
              "absolute inset-y-0 w-1/2 -skew-x-20 bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out",
              isBarHovered ? "translate-x-[220%]" : "translate-x-[-140%]",
            ].join(" ")}
          />
          <div
            className={[
              "absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent transition-opacity duration-300",
              isBarHovered ? "opacity-90" : "opacity-55",
            ].join(" ")}
          />
          <div className="absolute inset-x-8 bottom-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Círculo de color con la edad en tipografía Quicksand + tooltip en hover */}
        <div
          className={[
            "group/age relative flex shrink-0 items-center justify-center",
            isAgeHovered ? "z-30" : "z-10",
          ].join(" ")}
          onMouseEnter={() => setHoverTarget({ type: "age" })}
          onMouseLeave={() => setHoverTarget({ type: "bar" })}
        >
          <div
            aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
            className={[
              "relative flex shrink-0 items-center justify-center rounded-full border-2 select-none transition-all duration-250 ease-out cursor-pointer",
              dims.circle,
              ageConfig.circleBg,
              ageConfig.circleBorder,
              ageConfig.circleGlow,
              isAgeHovered
                ? "scale-112 ring-2 ring-white/50"
                : hasFocusTarget
                  ? "opacity-75 scale-95"
                  : "hover:scale-110",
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

          {/* Tooltip flotante al hacer hover sobre la edad */}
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
                "relative z-10 hidden w-px shrink-0 bg-linear-to-b from-transparent via-white/30 to-transparent transition-opacity duration-200 sm:block",
                isBarHovered ? "opacity-100" : "opacity-70",
                dims.divider,
              ].join(" ")}
            />

            <div
              className={[
                "relative flex flex-wrap items-center justify-center",
                hoveredWarningId ? "z-30" : "z-10",
                dims.gap,
              ].join(" ")}
            >
              {sortedWarnings.map((entry) => {
                const isThisHovered = hoveredWarningId === entry.warningId;
                const isDimmed = hasFocusTarget && !isThisHovered;
                const cat = WARNING_MAP[entry.warningId];

                return (
                  <div
                    key={entry.warningId}
                    onMouseEnter={() =>
                      setHoverTarget({ type: "warning", id: entry.warningId })
                    }
                    onMouseLeave={() => setHoverTarget({ type: "bar" })}
                    className={[
                      "relative inline-flex items-center rounded-full transition-all duration-250 ease-out",
                      isThisHovered
                        ? "z-30 border border-white/25 bg-white/12 py-0.5 pl-0.5 pr-2.5 shadow-lg backdrop-blur-md"
                        : isDimmed
                          ? "z-10 border border-transparent opacity-55 scale-95"
                          : "z-10 border border-transparent",
                    ].join(" ")}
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
                        "overflow-hidden whitespace-nowrap text-[11px] font-semibold text-white transition-all duration-250 ease-out",
                        isThisHovered
                          ? "ml-1.5 max-w-28 opacity-100"
                          : "ml-0 max-w-0 opacity-0",
                      ].join(" ")}
                    >
                      {cat.shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
