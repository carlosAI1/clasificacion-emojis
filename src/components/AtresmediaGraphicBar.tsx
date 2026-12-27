"use client";

/**
 * @file AtresmediaGraphicBar.tsx
 * @description Línea gráfica broadcast propia de Atresmedia: pastilla arquitectónica
 * en dos bloques con bloque lateral de color sólido corporativo y corte diagonal
 * (inspirado en las formas geométricas del grupo), cuerpo oscuro de alto contraste,
 * filete inferior luminoso en el color del canal, círculo de edad español y burbujas
 * de advertencia.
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
      {/* Contenedor broadcast Atresmedia en estética 2D plana: bloque corporativo diagonal + cuerpo oscuro */}
      <div className="animate-bar-atresmedia-in relative flex max-w-full flex-wrap sm:flex-nowrap items-stretch overflow-hidden rounded-xl border border-white/15 bg-[#0b0e16]">
        {/* Bloque izquierdo corporativo plano con corte diagonal hacia el cuerpo oscuro */}
        <div
          style={{
            backgroundColor: channel.blockColor,
          }}
          className="relative flex shrink-0 items-center justify-center pl-4 pr-7 py-2.5 sm:pl-5 sm:pr-8 sm:py-3 select-none"
          title={`Línea gráfica Atresmedia · ${channel.name}`}
        >
          {/* Corte diagonal limpio del lado derecho integrando el cuerpo oscuro */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 top-0 bottom-0 w-6 -skew-x-18 bg-[#0b0e16]"
          />

          {/* Logotipo oficial del canal en blanco (SVG) */}
          <div
            style={{ animationDelay: "240ms" }}
            className="animate-bar-atresmedia-logo relative z-10 flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={channel.logoSrc}
              alt={channel.name}
              draggable={false}
              className={`${channel.logoHeightClass} w-auto max-w-28 object-contain`}
            />
          </div>
        </div>

        {/* Cuerpo principal oscuro: círculo de edad 2D + burbujas 2D */}
        <div className="relative flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 px-4 py-2.5 sm:px-5 sm:py-3">
          {/* Círculo de edad normativa española en 2D plano */}
          <div
            aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
            style={{
              animationDelay: "380ms",
              backgroundColor: ageConfig.accentHex,
            }}
            className="animate-bar-atresmedia-pop relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/25 select-none"
          >
            <span
              className={[
                "font-quicksand relative z-10 text-xl font-bold leading-none tracking-tight antialiased",
                ageConfig.textColor,
              ].join(" ")}
            >
              {ageLabel ?? ageConfig.label}
            </span>
          </div>

          {/* Separador inclinado y burbujas de advertencia en 2D */}
          {sortedWarnings.length > 0 && (
            <>
              <div
                aria-hidden="true"
                style={{
                  animationDelay: "460ms",
                  backgroundColor: channel.blockColor,
                }}
                className="animate-bar-divider-in relative z-10 hidden h-6 w-0.5 -skew-x-18 shrink-0 rounded-full sm:block"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {sortedWarnings.map((entry, idx) => (
                  <div
                    key={entry.warningId}
                    className="animate-bar-atresmedia-pop"
                    style={{ animationDelay: `${520 + idx * 120}ms` }}
                  >
                    <EmojiBubble
                      warningId={entry.warningId}
                      intensity={entry.intensity}
                      note={entry.note}
                      size="sm"
                      variant="flat"
                      showLevelBadge={showLevelBadges}
                      showTooltip={false}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Filete inferior corporativo sólido 2D en el color del canal */}
        <div
          aria-hidden="true"
          className="animate-bar-atresmedia-accent pointer-events-none absolute inset-x-0 bottom-0 h-0.75"
          style={{
            backgroundColor: channel.blockColor,
          }}
        />
      </div>
    </div>
  );
});
