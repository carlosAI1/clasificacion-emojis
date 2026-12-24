"use client";

/**
 * @file RtveGraphicBar.tsx
 * @description Línea gráfica alternativa basada en la última identidad visual de RTVE:
 * mosca minimalista blanca con sombra sutil, haz luminoso y degradado en el color oficial
 * de cada canal (La 1, La 2, 24h, Teledeporte, Clan y RTVE Play), círculo de edad español
 * en Quicksand y burbujas de advertencia con sistema hover interactivo.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useMemo, useState } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import { RTVE_CHANNEL_MAP, RtveChannelId } from "@/data/rtveChannels";
import { INTENSITY_MAP, WARNING_MAP } from "@/data/warnings";
import { WarningEntry, WarningId } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";

interface RtveGraphicBarProps {
  ageId: AgeRatingId;
  ageLabel?: string;
  warnings: WarningEntry[];
  channelId: RtveChannelId;
  showLevelBadges?: boolean;
}

type HoverTarget =
  | null
  | { type: "bar" }
  | { type: "age" }
  | { type: "warning"; id: WarningId };

export function RtveGraphicBar({
  ageId,
  ageLabel,
  warnings,
  channelId,
  showLevelBadges = true,
}: RtveGraphicBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const channel = RTVE_CHANNEL_MAP[channelId];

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

  const auraHex = hoveredEntry
    ? INTENSITY_MAP[hoveredEntry.intensity].accentHex
    : channel.primaryHex;

  const hasFocusTarget = isAgeHovered || hoveredWarningId !== null;

  return (
    <div
      className="group/rtve relative inline-flex max-w-full items-center justify-center"
      onMouseEnter={() => setHoverTarget((prev) => prev ?? { type: "bar" })}
      onMouseLeave={() => setHoverTarget(null)}
    >
      {/* Haz de luz exterior en el color del canal RTVE */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute -inset-3 rounded-2xl blur-2xl transition-all duration-300 ease-out",
          isBarHovered ? "opacity-75 scale-105" : "opacity-45 scale-100",
        ].join(" ")}
        style={{
          background: `linear-gradient(90deg, ${channel.primaryHex}cc 0%, ${auraHex}77 100%)`,
        }}
      />

      {/* Contenedor principal estilo broadcast RTVE */}
      <div
        style={{ background: channel.barGradient }}
        className={[
          "relative flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 rounded-2xl border px-3 py-2 sm:px-4 sm:py-2.5 shadow-[0_18px_45px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 ease-out",
          channel.borderClass,
          isBarHovered
            ? "-translate-y-1 scale-[1.02] ring-1 ring-white/30"
            : "translate-y-0 scale-100",
        ].join(" ")}
      >
        {/* Haz luminoso superior + barrido de luz en hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Franja luminosa izquierda estilo continuidad RTVE */}
          <div
            className="absolute inset-y-0 left-0 w-1.5"
            style={{
              background: `linear-gradient(180deg, ${channel.secondaryHex} 0%, ${channel.primaryHex} 100%)`,
            }}
          />
          {/* Línea de luz superior */}
          <div
            className="absolute inset-x-0 top-0 h-0.5 opacity-85"
            style={{
              background: `linear-gradient(90deg, ${channel.secondaryHex} 0%, ${channel.primaryHex} 45%, transparent 100%)`,
            }}
          />
          {/* Barrido de luz en hover */}
          <div
            className={[
              "absolute inset-y-0 w-1/2 -skew-x-20 bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out",
              isBarHovered ? "translate-x-[220%]" : "translate-x-[-140%]",
            ].join(" ")}
          />
        </div>

        {/* Mosca limpia blanca minimalista de la nueva línea gráfica de RTVE */}
        <div
          className="relative z-10 flex items-center gap-1.5 pl-1.5 pr-1 select-none"
          title={`Línea gráfica RTVE · ${channel.name}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            rtve
          </span>
          <span className="font-quicksand text-lg sm:text-xl font-extrabold leading-none tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
            {channel.mosca}
          </span>
        </div>

        {/* Separador vertical luminoso */}
        <div
          aria-hidden="true"
          className="relative z-10 h-7 w-px shrink-0 bg-white/25"
        />

        {/* Círculo de edad normativa española en Quicksand + tooltip hover */}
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
              "relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 select-none transition-all duration-250 ease-out cursor-pointer",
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
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1.5 h-3 w-4 -rotate-20 rounded-full bg-white/50 blur-[2px]"
            />
            <span
              className={[
                "font-quicksand relative z-10 text-base font-bold leading-none tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]",
                ageConfig.textColor,
              ].join(" ")}
            >
              {ageLabel ?? ageConfig.label}
            </span>
          </div>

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
              className="relative z-10 hidden h-7 w-px shrink-0 bg-white/20 sm:block"
            />

            <div
              className={[
                "relative flex flex-wrap items-center justify-center gap-1.5 sm:gap-2",
                hoveredWarningId ? "z-30" : "z-10",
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
                        ? "z-30 border border-white/25 bg-white/15 py-0.5 pl-0.5 pr-2.5 shadow-lg backdrop-blur-md"
                        : isDimmed
                          ? "z-10 border border-transparent opacity-55 scale-95"
                          : "z-10 border border-transparent",
                    ].join(" ")}
                  >
                    <EmojiBubble
                      warningId={entry.warningId}
                      intensity={entry.intensity}
                      note={entry.note}
                      size="sm"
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
