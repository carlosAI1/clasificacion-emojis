"use client";

/**
 * @file WorkCard.tsx
 * @description Tarjeta estilo plataforma de streaming (Netflix / Prime Video) con
 * portada panorámica degradada, marcador circular de edad, conmutador de etapas
 * para obras con cambio de tono y burbujas de advertencia ordenadas por intensidad.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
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
      className="group relative z-0 hover:z-20 focus-within:z-20 flex h-full flex-col justify-between overflow-visible rounded-2xl border border-white/10 bg-[#0f131d] transition-[transform,border-color,box-shadow] duration-200 hover:scale-[1.02] hover:border-white/30 hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.85)] focus:outline-none focus:ring-2 focus:ring-indigo-400/70 cursor-pointer contain-[layout_style]"
    >
      {/* Portada panorámica estilo Netflix / Prime Video */}
      <div
        className={`keep-dark relative flex min-h-36 flex-col justify-between overflow-hidden rounded-t-2xl bg-linear-to-br ${work.accentGradient} p-4 border-b border-white/10`}
      >
        {/* Viñeta cinematográfica inferior para máxima legibilidad del título */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/25 to-black/20"
        />

        {/* Fila superior: formato + badges + edad circular */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${media.accentClass}`}
          >
            <span>{media.emoji}</span>
            <span>{media.label}</span>
          </span>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {hasSegments && (
              <span
                title="Esta obra cambia de tono entre etapas o temporadas"
                className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
              >
                <ArrowRightLeft className="h-2.5 w-2.5" />
                <span>Tono</span>
              </span>
            )}
            {work.isCustom && (
              <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/20 px-2 py-0.5 text-[10px] font-semibold text-fuchsia-200">
                <Sparkles className="h-2.5 w-2.5" />
                <span>Propia</span>
              </span>
            )}
            <AgeBadge ageGuidance={displayedAgeGuidance} size="sm" />
          </div>
        </div>

        {/* Bloque inferior sobre portada: título + metadatos */}
        <div className="relative z-10 mt-5">
          <h3 className="line-clamp-1 text-base sm:text-lg font-extrabold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
            {work.title}
          </h3>
          <p className="mt-0.5 truncate text-[11px] font-medium text-slate-300/90">
            {work.year} · {work.genre}
          </p>
        </div>
      </div>

      {/* Cuerpo compacto estilo ficha rápida */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div className="space-y-2.5">
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-300">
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

        {/* Fila inferior: burbujas + pico máximo */}
        <div className="border-t border-white/10 pt-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="truncate text-[10px] font-medium text-slate-400">
              {work.creator}
              {work.studio ? ` · ${work.studio}` : ""}
            </span>
            {maxConfig ? (
              <span
                className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
              >
                {maxConfig.label}
              </span>
            ) : (
              <span className="shrink-0 text-[10px] font-medium text-emerald-300">
                Sin alertas
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-200">
                🌿 Apta sin alertas destacadas
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
});
