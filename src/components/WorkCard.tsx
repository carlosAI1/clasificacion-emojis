"use client";

/**
 * @file WorkCard.tsx
 * @description Tarjeta cinematográfica centrada en el póster vertical de la obra,
 * con marco especular, degradado limpio para respetar el arte del póster, cabecera
 * flotante (formato, cambio de tono y marcador de edad) y bandeja translúcida inferior
 * con todas las burbujas de advertencia en tamaño compacto.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo, useState } from "react";
import { INTENSITY_MAP, getMaxIntensity } from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { ArrowRightLeft, Sparkles } from "lucide-react";

interface WorkCardProps {
  work: MediaWork;
  onSelect: (work: MediaWork) => void;
  showWarnings?: boolean;
}

export const WorkCard = memo(function WorkCard({
  work,
  onSelect,
  showWarnings = true,
}: WorkCardProps) {
  const hasSegments = Boolean(work.segments && work.segments.length > 0);
  const [posterFailed, setPosterFailed] = useState(false);

  const maxIntensity = getMaxIntensity(work.warnings);
  const maxConfig = maxIntensity ? INTENSITY_MAP[maxIntensity] : null;

  const sortedWarnings = useMemo(
    () => [...work.warnings].sort((a, b) => b.intensity - a.intensity),
    [work.warnings]
  );

  const coverSrc = !posterFailed
    ? work.posterUrl ?? work.backdropUrl
    : undefined;

  return (
    <article
      onClick={() => onSelect(work)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(work);
        }
      }}
      role="button"
      tabIndex={0}
      className={`keep-dark group relative z-0 hover:z-20 focus-within:z-20 flex aspect-2/3 w-full flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br ${work.accentGradient} ring-1 ring-white/10 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:ring-white/20 hover:shadow-[0_18px_34px_-12px_rgba(0,0,0,0.72)] focus:outline-none focus:ring-2 focus:ring-indigo-400/70 cursor-pointer contain-[layout_style]`}
    >
      {/* Póster a sangre completa */}
      {coverSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={coverSrc}
          alt={`Póster de ${work.title}`}
          loading="lazy"
          decoding="async"
          onError={() => setPosterFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      )}

      {/* Viñeta superior discreta para no tapar el arte del póster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-black/55 via-black/15 to-transparent"
      />

      {/* Viñeta inferior cinematográfica progresiva */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/92 via-black/60 via-45% to-transparent",
          showWarnings ? "h-[56%]" : "h-[42%]",
        ].join(" ")}
      />

      {/* Barra superior flotante: indicadores + edad */}
      <div className="relative z-10 flex items-start justify-end gap-1.5 p-2.5">
        {hasSegments && (
          <span
            title="Esta obra cambia de tono entre etapas o temporadas"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-amber-400/45 bg-black/60 text-amber-200 backdrop-blur-md shadow-sm"
          >
            <ArrowRightLeft className="h-3 w-3" />
          </span>
        )}
        {work.isCustom && (
          <span
            title="Obra propia"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-fuchsia-400/45 bg-black/60 text-fuchsia-200 backdrop-blur-md shadow-sm"
          >
            <Sparkles className="h-3 w-3" />
          </span>
        )}
        <AgeBadge ageGuidance={work.ageGuidance} size="sm" />
      </div>

      {/* Zona inferior: metadato breve + título + bandeja translúcida de burbujas */}
      <div className="relative z-10 space-y-2 p-3">
        <div className="space-y-0.5 px-0.5">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-white/75">
            <span>{work.year}</span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  maxConfig ? maxConfig.barColor : "bg-emerald-400"
                }`}
              />
              <span>{maxConfig ? maxConfig.label : "Sin alertas"}</span>
            </span>
          </div>

          <h3 className="line-clamp-2 text-[15px] sm:text-base font-extrabold leading-snug tracking-tight text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.85)] transition-colors group-hover:text-indigo-200">
            {work.title}
          </h3>
        </div>

        {/* Bandeja translúcida para que todas las burbujas destaquen sobre cualquier póster */}
        {showWarnings && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/12 bg-black/45 p-1.5 backdrop-blur-md">
            {sortedWarnings.length > 0 ? (
              sortedWarnings.map((w) => (
                <EmojiBubble
                  key={w.warningId}
                  warningId={w.warningId}
                  intensity={w.intensity}
                  note={w.note}
                  size="xs"
                />
              ))
            ) : (
              <span className="px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-200">
                🌿 Apta sin alertas destacadas
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
});
