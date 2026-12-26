"use client";

/**
 * From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/great-bat-98
 * MIT License, Copyright (c) Smit-Prajapati (Smit Prajapati)
 *
 * @file WorkCard.tsx
 * @description Tarjeta de obra adaptada del diseño de Uiverse.io (Smit-Prajapati/great-bat-98)
 * a la línea gráfica de CareMoji: cabecera degradada con muesca diagonal superior, marcador
 * circular de edad, burbujas de advertencia por intensidad, conmutador de etapas para obras
 * con cambio de tono y fila inferior de métricas rápidas.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo, useState } from "react";
import { INTENSITY_MAP, MEDIA_TYPE_MAP, getMaxIntensity } from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { ArrowRightLeft, Sparkles } from "lucide-react";

interface WorkCardProps {
  work: MediaWork;
  onSelect: (work: MediaWork) => void;
}

export const WorkCard = memo(function WorkCard({
  work,
  onSelect,
}: WorkCardProps) {
  const hasSegments = Boolean(work.segments && work.segments.length > 0);
  const [segmentIndex, setSegmentIndex] = useState(0);

  const activeSegment = hasSegments
    ? work.segments![segmentIndex] ?? work.segments![0]
    : null;

  const displayedWarnings = activeSegment
    ? activeSegment.warnings
    : work.warnings;
  const displayedAgeGuidance = activeSegment?.ageGuidance ?? work.ageGuidance;

  const media = MEDIA_TYPE_MAP[work.mediaType];
  const maxIntensity = getMaxIntensity(displayedWarnings);
  const maxConfig = maxIntensity ? INTENSITY_MAP[maxIntensity] : null;

  const sortedWarnings = useMemo(
    () => [...displayedWarnings].sort((a, b) => b.intensity - a.intensity),
    [displayedWarnings]
  );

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
      className="caremoji-work-card group focus:outline-none focus:ring-2 focus:ring-indigo-400/70 cursor-pointer"
    >
      {/* Sección superior con degradado de la obra y muesca diagonal superior */}
      <div className="caremoji-work-card-top">
        {/* Fondo degradado + muesca recortados al radio interior sin recortar tooltips */}
        <div
          aria-hidden="true"
          className={`caremoji-work-card-top-bg keep-dark bg-linear-to-br ${work.accentGradient}`}
        >
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/20 to-black/15" />
          <div className="caremoji-work-card-notch" />
        </div>

        {/* Barra superior: formato en la muesca izquierda + indicadores y edad a la derecha */}
        <div className="caremoji-work-card-icons">
          <div className="caremoji-work-card-logo">
            <span aria-hidden="true">{media.emoji}</span>
            <span className="truncate">{media.label}</span>
          </div>

          <div className="caremoji-work-card-badges keep-dark">
            {hasSegments && (
              <span
                title="Esta obra cambia de tono entre etapas o temporadas"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-amber-400/45 bg-slate-950/65 text-amber-200 transition hover:bg-amber-500/30 hover:text-white"
              >
                <ArrowRightLeft className="h-3 w-3" />
              </span>
            )}
            {work.isCustom && (
              <span
                title="Obra añadida por ti"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-fuchsia-400/45 bg-slate-950/65 text-fuchsia-200 transition hover:bg-fuchsia-500/30 hover:text-white"
              >
                <Sparkles className="h-3 w-3" />
              </span>
            )}
            <AgeBadge ageGuidance={displayedAgeGuidance} size="sm" />
          </div>
        </div>

        {/* Burbujas de advertencia centradas sobre la portada degradada */}
        <div className="relative z-10 flex flex-1 flex-wrap items-center justify-center gap-2 px-3 pb-3.5 pt-4">
          {sortedWarnings.length > 0 ? (
            sortedWarnings.map((w) => (
              <EmojiBubble
                key={`${activeSegment?.id ?? "base"}-${w.warningId}`}
                warningId={w.warningId}
                intensity={w.intensity}
                note={w.note}
                size="sm"
              />
            ))
          ) : (
            <span className="keep-dark rounded-full border border-emerald-400/40 bg-slate-950/65 px-3 py-1 text-[11px] font-semibold text-emerald-200">
              🌿 Apta sin alertas destacadas
            </span>
          )}
        </div>
      </div>

      {/* Sección inferior: título, sinopsis/etapas y fila de 3 métricas */}
      <div className="caremoji-work-card-bottom">
        <div className="space-y-2">
          <div>
            <h3 className="caremoji-work-card-title line-clamp-1">
              {work.title}
            </h3>
            <p className="mt-1 truncate text-center text-[11px] font-medium text-slate-400">
              {work.genre}
              {work.creator ? ` · ${work.creator}` : ""}
            </p>
          </div>

          <p className="line-clamp-2 text-center text-[11px] leading-relaxed text-slate-300">
            {work.synopsis}
          </p>

          {/* Selector de etapas si la obra cambia de tono */}
          {hasSegments && work.segments && (
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/75 p-1"
              onClick={(e) => e.stopPropagation()}
            >
              {work.segments.map((seg, idx) => {
                const segMax = getMaxIntensity(seg.warnings);
                const segDot = segMax
                  ? INTENSITY_MAP[segMax].barColor
                  : "bg-emerald-400";
                const isSelected = idx === segmentIndex;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setSegmentIndex(idx)}
                    className={[
                      "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-semibold transition cursor-pointer",
                      isSelected
                        ? "bg-white/15 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                    ].join(" ")}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${segDot}`} />
                    <span className="truncate">{seg.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Fila de 3 columnas al estilo de la tarjeta original */}
        <div className="caremoji-work-card-row">
          <div className="caremoji-work-card-item">
            <span className="caremoji-work-card-big">{work.year}</span>
            <span className="caremoji-work-card-regular">Año</span>
          </div>
          <div className="caremoji-work-card-item">
            <span
              className={[
                "caremoji-work-card-big",
                maxIntensity
                  ? `caremoji-intensity-${maxIntensity}`
                  : "caremoji-intensity-1",
              ].join(" ")}
            >
              {maxConfig ? maxConfig.label : "Apta"}
            </span>
            <span className="caremoji-work-card-regular">Intensidad</span>
          </div>
          <div className="caremoji-work-card-item">
            <span className="caremoji-work-card-big">
              {sortedWarnings.length}
            </span>
            <span className="caremoji-work-card-regular">
              {sortedWarnings.length === 1 ? "Alerta" : "Alertas"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
});
