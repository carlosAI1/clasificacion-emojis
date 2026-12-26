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
      {/* Contenedor broadcast Atresmedia: bloque corporativo diagonal + cuerpo oscuro */}
      <div
        style={{
          boxShadow: `0 18px 40px -14px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.14), 0 0 28px -12px ${channel.primaryHex}66`,
        }}
        className="animate-bar-atresmedia-in relative flex max-w-full flex-wrap sm:flex-nowrap items-stretch overflow-hidden rounded-xl bg-[#0b0e16]"
      >
        {/* Bloque izquierdo corporativo con corte diagonal hacia el cuerpo oscuro */}
        <div
          style={{
            background: `linear-gradient(135deg, ${channel.primaryHex} 0%, ${channel.secondaryHex} 100%)`,
          }}
          className="relative flex shrink-0 items-center justify-center pl-4 pr-7 py-2.5 sm:pl-5 sm:pr-8 sm:py-3 select-none"
          title={`Línea gráfica Atresmedia · ${channel.name}`}
        >
          {/* Reflejo diagonal sutil sobre el bloque de color */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-black/20"
          />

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
              className={`${channel.logoHeightClass} w-auto max-w-28 object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]`}
            />
          </div>
        </div>

        {/* Cuerpo principal oscuro: círculo de edad + burbujas de advertencia */}
        <div className="relative flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 px-4 py-2.5 sm:px-5 sm:py-3">
          {/* Halo ambiental sutil del color del canal desde la izquierda */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background: `linear-gradient(90deg, ${channel.primaryHex}40 0%, transparent 45%)`,
            }}
          />

          {/* Círculo de edad normativa española en Quicksand */}
          <div
            aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
            style={{ animationDelay: "380ms" }}
            className={[
              "animate-bar-atresmedia-pop relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 select-none",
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

          {/* Separador inclinado y burbujas de advertencia */}
          {sortedWarnings.length > 0 && (
            <>
              <div
                aria-hidden="true"
                style={{
                  animationDelay: "460ms",
                  backgroundColor: `${channel.primaryHex}88`,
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
                      showLevelBadge={showLevelBadges}
                      showTooltip={false}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Filete inferior corporativo en el color del canal */}
        <div
          aria-hidden="true"
          className="animate-bar-atresmedia-accent pointer-events-none absolute inset-x-0 bottom-0 h-0.75"
          style={{
            background: `linear-gradient(90deg, ${channel.primaryHex} 0%, ${channel.secondaryHex} 55%, ${channel.primaryHex}33 100%)`,
          }}
        />
      </div>
    </div>
  );
});
