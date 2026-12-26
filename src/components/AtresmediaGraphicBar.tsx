"use client";

/**
 * @file AtresmediaGraphicBar.tsx
 * @description Línea gráfica alternativa basada en la identidad visual de los canales
 * de Atresmedia: cápsula broadcast uniforme de bordes redondeados, degradado en el color
 * oficial de cada canal (Antena 3, laSexta, Neox, Nova, Mega, Atreseries y atresplayer),
 * logotipo oficial blanco en formato SVG, círculo de edad español y burbujas de advertencia.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import {
  ATRESMEDIA_CHANNEL_MAP,
  AtresmediaChannelId,
} from "@/data/atresmediaChannels";
import { WarningEntry } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";

interface AtresmediaGraphicBarProps {
  ageId: AgeRatingId;
  ageLabel?: string;
  warnings: WarningEntry[];
  channelId: AtresmediaChannelId;
  showLevelBadges?: boolean;
}

export const AtresmediaGraphicBar = memo(function AtresmediaGraphicBar({
  ageId,
  ageLabel,
  warnings,
  channelId,
  showLevelBadges = true,
}: AtresmediaGraphicBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const channel = ATRESMEDIA_CHANNEL_MAP[channelId];

  const sortedWarnings = useMemo(
    () => [...warnings].sort((a, b) => b.intensity - a.intensity),
    [warnings]
  );

  return (
    <div className="relative inline-flex max-w-full items-center justify-center">
      {/* Cápsula principal estilo broadcast Atresmedia */}
      <div
        style={{
          background: channel.barGradient,
          boxShadow:
            "0 16px 36px -14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.45)",
        }}
        className={[
          "animate-bar-rtve-in relative flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 rounded-2xl border px-4 py-2 sm:px-5 sm:py-2.5 ring-1 ring-inset ring-white/10",
          channel.borderClass,
        ].join(" ")}
      >
        {/* Capas ópticas internas continuas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Difusión luminosa suave integrada en el degradado del canal */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(ellipse 55% 130% at 8% 50%, ${channel.secondaryHex}50 0%, ${channel.primaryHex}22 48%, transparent 100%)`,
            }}
          />

          {/* Brillo cristalino sutil en la mitad superior */}
          <div
            className="absolute inset-x-0 top-0 h-1/2"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)",
            }}
          />

          {/* Filete de luz superior continuo dentro del radio */}
          <div
            className="absolute inset-x-3 top-0 h-px opacity-85"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${channel.secondaryHex} 22%, ${channel.primaryHex} 55%, rgba(255,255,255,0.2) 85%, transparent 100%)`,
            }}
          />
        </div>

        {/* Logotipo oficial del canal en blanco (SVG) */}
        <div
          style={{ animationDelay: "140ms" }}
          className="animate-bar-rtve-item-in relative z-10 flex items-center justify-center pr-1 select-none"
          title={`Línea gráfica Atresmedia · ${channel.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={channel.logoSrc}
            alt={channel.name}
            draggable={false}
            className={`${channel.logoHeightClass} w-auto max-w-28 object-contain`}
          />
        </div>

        {/* Separador vertical luminoso con desvanecido suave */}
        <div
          aria-hidden="true"
          style={{ animationDelay: "240ms" }}
          className="animate-bar-divider-in relative z-10 h-7 w-px shrink-0 bg-linear-to-b from-transparent via-white/35 to-transparent"
        />

        {/* Círculo de edad normativa española en Quicksand */}
        <div
          aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
          style={{ animationDelay: "280ms" }}
          className={[
            "animate-bar-rtve-item-in relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 select-none",
            ageConfig.circleBg,
            ageConfig.circleBorder,
            ageConfig.circleGlow,
          ].join(" ")}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1.5 h-3 w-4 -rotate-20 rounded-full bg-white/35"
          />
          <span
            className={[
              "font-quicksand relative z-10 text-xl font-bold leading-none tracking-tight antialiased [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]",
              ageConfig.textColor,
            ].join(" ")}
          >
            {ageLabel ?? ageConfig.label}
          </span>
        </div>

        {/* Separador y burbujas de advertencia (solo visibles si hay advertencias) */}
        {sortedWarnings.length > 0 && (
          <>
            <div
              aria-hidden="true"
              style={{ animationDelay: "380ms" }}
              className="animate-bar-divider-in relative z-10 hidden h-7 w-px shrink-0 bg-linear-to-b from-transparent via-white/25 to-transparent sm:block"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {sortedWarnings.map((entry, idx) => (
                <div
                  key={entry.warningId}
                  className="animate-bar-rtve-bubble-in"
                  style={{ animationDelay: `${430 + idx * 100}ms` }}
                >
                  <EmojiBubble
                    warningId={entry.warningId}
                    intensity={entry.intensity}
                    note={entry.note}
                    size="sm"
                    showLevelBadge={showLevelBadges}
                    showTooltip={false}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
});
