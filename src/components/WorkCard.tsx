"use client";

/**
 * @file WorkCard.tsx
 * @description Tarjeta individual animada del catálogo. Muestra el formato, edad orientativa,
 * burbujas de advertencia ordenadas por intensidad y selector de etapas para obras con cambio de tono.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useMemo, useState } from "react";
import {
  AGE_RATING_MAP,
  formatAgeLabel,
  resolveAgeRatingId,
} from "@/data/ageRules";
import { INTENSITY_MAP, MEDIA_TYPE_MAP, getMaxIntensity } from "@/data/warnings";
import { MediaWork } from "@/types/content";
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
  const displayedAge = formatAgeLabel(
    activeSegment?.ageGuidance ?? work.ageGuidance
  );
  const ageConfig = AGE_RATING_MAP[resolveAgeRatingId(displayedAge)];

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
      className="animate-fade-in-up group relative z-0 hover:z-20 focus-within:z-20 flex flex-col justify-between overflow-visible rounded-2xl border border-white/10 bg-slate-900/75 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-slate-900/95 hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.7)] focus:outline-none focus:ring-2 focus:ring-indigo-400/60 cursor-pointer [content-visibility:auto] [contain-intrinsic-size:auto_360px]"
    >
      {/* Top gradient banner */}
      <div
        className={`relative rounded-t-2xl bg-linear-to-br ${work.accentGradient} p-4 pb-3 border-b border-white/10`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${media.accentClass}`}
          >
            <span>{media.emoji}</span>
            <span>{media.label}</span>
          </span>

          <div className="flex items-center gap-1.5">
            {hasSegments && (
              <span
                title="Esta obra cambia de tono entre etapas o temporadas"
                className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
              >
                <ArrowRightLeft className="h-3 w-3" />
                Cambio de tono
              </span>
            )}
            {work.isCustom && (
              <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/20 px-2 py-0.5 text-[10px] font-semibold text-fuchsia-200">
                <Sparkles className="h-3 w-3" />
                Propia
              </span>
            )}
            <span
              className={[
                "font-quicksand rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-sm",
                ageConfig.circleBg,
                ageConfig.circleBorder,
                ageConfig.textColor,
              ].join(" ")}
            >
              {displayedAge}
            </span>
          </div>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
          {work.title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-300/90">
          {work.creator} · {work.year}
          {work.studio ? ` · ${work.studio}` : ""}
        </p>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-4 pt-3.5">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {work.genre}
          </span>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
            {work.synopsis}
          </p>

          {/* Interactive stage switcher for tonal-shift works */}
          {hasSegments && work.segments && (
            <div
              className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/75 p-1"
              onClick={(e) => e.stopPropagation()}
            >
              {work.segments.map((seg, idx) => {
                const segMax = getMaxIntensity(seg.warnings);
                const segDot = segMax ? INTENSITY_MAP[segMax].barColor : "bg-emerald-400";
                const isSelected = idx === segmentIndex;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setSegmentIndex(idx)}
                    className={[
                      "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer",
                      isSelected
                        ? "bg-white/15 text-white shadow-sm"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                    ].join(" ")}
                  >
                    <span className={`h-2 w-2 rounded-full ${segDot}`} />
                    <span>{seg.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Colored Emoji Intensity Bubbles */}
        <div className="mt-4 pt-3.5 border-t border-white/10">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400">
              {activeSegment
                ? `${activeSegment.label} · Advertencias (${displayedWarnings.length})`
                : `Advertencias (${displayedWarnings.length})`}
            </span>
            {maxConfig ? (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
              >
                Máx: {maxConfig.label}
              </span>
            ) : (
              <span className="text-[10px] font-medium text-emerald-300">
                Sin advertencias
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200">
                🌿 Apta sin alertas destacadas
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
});
