"use client";

/**
 * @file GlossaryWorksModal.tsx
 * @description Pop-up simplificado dentro del glosario que lista de forma compacta
 * las obras filtradas por un emoji de advertencia, con filtro rápido por intensidad
 * y acceso directo a la ficha sin spoilers sin salir del glosario.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  INTENSITY_LEVELS,
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  WARNING_MAP,
} from "@/data/warnings";
import { IntensityLevel, MediaWork, WarningId } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";

interface GlossaryWorksModalProps {
  warningId: WarningId;
  works: MediaWork[];
  disableEscape?: boolean;
  onClose: () => void;
  onSelectWork: (work: MediaWork) => void;
}

function getWarningIntensityInWork(
  work: MediaWork,
  warningId: WarningId
): IntensityLevel | 0 {
  let max: IntensityLevel | 0 = 0;
  for (const w of work.warnings) {
    if (w.warningId === warningId && w.intensity > max) {
      max = w.intensity;
    }
  }
  if (work.segments) {
    for (const seg of work.segments) {
      for (const w of seg.warnings) {
        if (w.warningId === warningId && w.intensity > max) {
          max = w.intensity;
        }
      }
    }
  }
  return max;
}

export const GlossaryWorksModal = memo(function GlossaryWorksModal({
  warningId,
  works,
  disableEscape = false,
  onClose,
  onSelectWork,
}: GlossaryWorksModalProps) {
  const [selectedIntensity, setSelectedIntensity] = useState<
    IntensityLevel | "all"
  >("all");

  const category = WARNING_MAP[warningId];

  useEffect(() => {
    if (disableEscape) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [disableEscape, onClose]);

  const matchingWorks = useMemo(() => {
    return works
      .map((work) => ({
        work,
        intensity: getWarningIntensityInWork(work, warningId),
      }))
      .filter((entry) => entry.intensity > 0)
      .sort(
        (a, b) =>
          b.intensity - a.intensity ||
          a.work.title.localeCompare(b.work.title, "es")
      );
  }, [works, warningId]);

  const countsByIntensity = useMemo(() => {
    const counts: Record<IntensityLevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const entry of matchingWorks) {
      if (entry.intensity > 0) {
        counts[entry.intensity as IntensityLevel] += 1;
      }
    }
    return counts;
  }, [matchingWorks]);

  const visibleEntries = useMemo(() => {
    if (selectedIntensity === "all") return matchingWorks;
    return matchingWorks.filter(
      (entry) => entry.intensity === selectedIntensity
    );
  }, [matchingWorks, selectedIntensity]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-works-modal-title"
    >
      <div
        className="animate-modal-pop relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera compacta */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl">
              {category.emoji}
            </span>
            <div className="min-w-0">
              <h2
                id="glossary-works-modal-title"
                className="truncate text-base font-bold text-white"
              >
                {category.label}
              </h2>
              <p className="text-xs text-slate-400">
                {matchingWorks.length}{" "}
                {matchingWorks.length === 1 ? "obra" : "obras"} en el catálogo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar listado de obras"
            className="shrink-0 rounded-full border border-white/15 bg-white/5 p-1.5 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filtro rápido por intensidad */}
        {matchingWorks.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-slate-900/40 px-5 py-2.5">
            <button
              type="button"
              onClick={() => setSelectedIntensity("all")}
              className={[
                "rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                selectedIntensity === "all"
                  ? "border-white bg-white text-slate-950"
                  : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white",
              ].join(" ")}
            >
              Todas ({matchingWorks.length})
            </button>
            {INTENSITY_LEVELS.map((lvl) => {
              const count = countsByIntensity[lvl.level];
              if (count === 0) return null;
              const active = selectedIntensity === lvl.level;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() =>
                    setSelectedIntensity(active ? "all" : lvl.level)
                  }
                  className={[
                    "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                    active
                      ? `${lvl.badgeBg} ${lvl.badgeText}`
                      : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white",
                  ].join(" ")}
                >
                  <span>{lvl.dotEmoji}</span>
                  <span>Nv. {lvl.level}</span>
                  <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Lista compacta de obras */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/10">
          {visibleEntries.length === 0 ? (
            <div className="px-6 py-10 text-center text-xs text-slate-400">
              No hay obras clasificadas con este nivel.
            </div>
          ) : (
            visibleEntries.map(({ work, intensity }) => {
              const media = MEDIA_TYPE_MAP[work.mediaType];
              const lvl = INTENSITY_MAP[intensity as IntensityLevel];
              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => onSelectWork(work)}
                  className="group flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition hover:bg-white/5 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-base shrink-0"
                      title={media.singularLabel}
                    >
                      {media.emoji}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {work.title}
                      </span>
                      <span className="block truncate text-[11px] text-slate-400">
                        {work.creator} · {work.year}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <AgeBadge
                      ageGuidance={work.ageGuidance}
                      size="xs"
                      shape="circle"
                    />
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${lvl.badgeBg} ${lvl.badgeText}`}
                    >
                      <span>{lvl.dotEmoji}</span>
                      <span>{intensity}/4</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-200" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Pie compacto */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950 px-5 py-3">
          <Link
            href={`/catalogo?emoji=${warningId}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition hover:text-white"
          >
            <span>Abrir en catálogo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
});
