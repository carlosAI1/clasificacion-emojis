"use client";

/**
 * @file RtveGraphicBar.tsx
 * @description Línea gráfica 2D plana basada en la renovación visual de RTVE 2026:
 * cápsula broadcast con 5 zonas semicirculares escalonadas (izquierda más clara y amplia
 * oscureciéndose y estrechándose hacia la derecha) con animación melódica, 9 canales
 * oficiales (La 1, La 2, La 2 Cat, 24h, Teledeporte, Clan, RTVE Play, TVE Internacional
 * y Star TVE), logotipo blanco SVG, círculo de edad 2D y burbujas `flat`.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo } from "react";
import { AGE_RATING_MAP, AgeRatingId } from "@/data/ageRules";
import { RTVE_CHANNEL_MAP, RtveChannelId } from "@/data/rtveChannels";
import { WarningEntry } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";

interface RtveGraphicBarProps {
  ageId: AgeRatingId;
  ageLabel?: string;
  warnings: WarningEntry[];
  channelId: RtveChannelId;
  showLevelBadges?: boolean;
}

export const RtveGraphicBar = memo(function RtveGraphicBar({
  ageId,
  ageLabel,
  warnings,
  channelId,
  showLevelBadges = true,
}: RtveGraphicBarProps) {
  const ageConfig = AGE_RATING_MAP[ageId];
  const channel = RTVE_CHANNEL_MAP[channelId];

  const sortedWarnings = useMemo(
    () => [...warnings].sort((a, b) => b.intensity - a.intensity),
    [warnings]
  );

  // 5 zonas semicirculares escalonadas (1 color sólido por zona):
  // izquierda más clara y amplia (38%) → oscurece y se estrecha hacia la derecha (24% → 17% → 12% → 9%)
  const [z1, z2, z3, z4, z5] = channel.zoneColors;

  return (
    <div className="relative inline-flex max-w-full items-center justify-center">
      {/* Cápsula principal estilo broadcast RTVE 2026 en estética 2D plana con zonas semicirculares */}
      <div
        style={{
          backgroundColor: z5,
        }}
        className={[
          "animate-bar-rtve-in relative flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 overflow-hidden rounded-2xl border px-4 py-2 sm:px-5 sm:py-2.5",
          channel.borderClass,
        ].join(" ")}
      >
        {/* Capas de zonas semicirculares 2D planas con despliegue orgánico y melódico de izquierda a derecha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {/* Zona 4 (derecha-media oscura, 12% visible) */}
          <div
            className="animate-bar-rtve-circle-normal absolute inset-y-[-22%] left-0 rounded-r-full"
            style={{
              width: "91%",
              backgroundColor: z4,
              animationDelay: "40ms",
            }}
          />
          {/* Zona 3 (centro-derecha, 17% visible) */}
          <div
            className="animate-bar-rtve-circle-normal absolute inset-y-[-22%] left-0 rounded-r-full"
            style={{
              width: "79%",
              backgroundColor: z3,
              animationDelay: "130ms",
            }}
          />
          {/* Zona 2 (centro-izquierda, 24% visible) */}
          <div
            className="animate-bar-rtve-circle-normal absolute inset-y-[-22%] left-0 rounded-r-full"
            style={{
              width: "62%",
              backgroundColor: z2,
              animationDelay: "220ms",
            }}
          />
          {/* Zona 1 (izquierda más clara y amplia, 38% visible) */}
          <div
            className="animate-bar-rtve-circle-normal absolute inset-y-[-22%] left-0 rounded-r-full"
            style={{
              width: "38%",
              backgroundColor: z1,
              animationDelay: "310ms",
            }}
          />
        </div>

        {/* Logotipo oficial 2026 en blanco (SVG) */}
        <div
          style={{ animationDelay: "200ms" }}
          className="animate-bar-rtve-item-in relative z-10 flex items-center justify-center pr-1 select-none"
          title={`Línea gráfica RTVE 2026 · ${channel.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={channel.logoSrc}
            alt={channel.name}
            draggable={false}
            className={`${channel.logoHeightClass} w-auto max-w-28 object-contain`}
          />
        </div>

        {/* Separador vertical plano de alto contraste */}
        <div
          aria-hidden="true"
          style={{ animationDelay: "320ms" }}
          className="animate-bar-divider-in relative z-10 h-7 w-0.5 shrink-0 rounded-full bg-white/75"
        />

        {/* Círculo de edad normativa española en 2D plano */}
        <div
          aria-label={`Clasificación por edad: ${ageConfig.label}, ${ageConfig.title}`}
          style={{
            animationDelay: "370ms",
            backgroundColor: ageConfig.accentHex,
          }}
          className="animate-bar-rtve-item-in relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/25 select-none"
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

        {/* Separador y burbujas de advertencia en 2D (solo visibles si hay advertencias) */}
        {sortedWarnings.length > 0 && (
          <>
            <div
              aria-hidden="true"
              style={{ animationDelay: "470ms" }}
              className="animate-bar-divider-in relative z-10 hidden h-7 w-0.5 shrink-0 rounded-full bg-white/75 sm:block"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {sortedWarnings.map((entry, idx) => (
                <div
                  key={entry.warningId}
                  className="animate-bar-rtve-bubble-in"
                  style={{ animationDelay: `${520 + idx * 95}ms` }}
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
    </div>
  );
});
