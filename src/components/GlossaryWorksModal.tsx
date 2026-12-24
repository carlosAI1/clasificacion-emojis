"use client";

/**
 * @file GlossaryWorksModal.tsx
 * @description Pop-up modal dentro del glosario que muestra las obras filtradas por un emoji
 * de advertencia concreto, con filtros rápidos por intensidad, formato y búsqueda sin salir del glosario.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  INTENSITY_LEVELS,
  MEDIA_TYPES,
  WARNING_MAP,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaType,
  MediaWork,
  WarningId,
} from "@/types/content";
import { WorkCard } from "./WorkCard";
import { ArrowUpRight, Search, X } from "lucide-react";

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

export function GlossaryWorksModal({
  warningId,
  works,
  disableEscape = false,
  onClose,
  onSelectWork,
}: GlossaryWorksModalProps) {
  const [selectedIntensity, setSelectedIntensity] = useState<
    IntensityLevel | "all"
  >("all");
  const [selectedMedia, setSelectedMedia] = useState<MediaType | "all">("all");
  const [search, setSearch] = useState("");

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

  const countsByMedia = useMemo(() => {
    const counts: Record<MediaType, number> = {
      cine: 0,
      series: 0,
      novelas: 0,
      manga: 0,
      comics: 0,
    };
    for (const entry of matchingWorks) {
      counts[entry.work.mediaType] += 1;
    }
    return counts;
  }, [matchingWorks]);

  const visibleWorks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return matchingWorks
      .filter((entry) => {
        if (
          selectedIntensity !== "all" &&
          entry.intensity !== selectedIntensity
        ) {
          return false;
        }
        if (
          selectedMedia !== "all" &&
          entry.work.mediaType !== selectedMedia
        ) {
          return false;
        }
        if (q) {
          const hay =
            `${entry.work.title} ${entry.work.creator} ${entry.work.studio ?? ""} ${entry.work.genre} ${entry.work.year}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .map((entry) => entry.work);
  }, [matchingWorks, selectedIntensity, selectedMedia, search]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-works-modal-title"
    >
      <div
        className="animate-modal-pop relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/6 text-2xl">
              {category.emoji}
            </span>
            <div className="min-w-0">
              <h2
                id="glossary-works-modal-title"
                className="truncate text-lg font-bold text-white"
              >
                Obras con {category.label}
              </h2>
              <p className="text-xs text-slate-400">
                {matchingWorks.length}{" "}
                {matchingWorks.length === 1
                  ? "obra clasificada"
                  : "obras clasificadas"}{" "}
                con esta advertencia. Haz clic en una tarjeta para ver su ficha
                sin spoilers.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar listado de obras"
            className="shrink-0 rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Barra de filtros rápidos dentro del pop-up */}
        <div className="space-y-3 border-b border-white/10 bg-slate-900/50 px-6 py-3.5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            {/* Filtro por nivel de intensidad de este emoji */}
            <div className="flex flex-wrap items-center gap-1.5">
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
                Todos ({matchingWorks.length})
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
                        ? `${lvl.badgeBg} ${lvl.badgeText} ring-1 ${lvl.ringColor}`
                        : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white",
                    ].join(" ")}
                  >
                    <span>{lvl.dotEmoji}</span>
                    <span>{lvl.label}</span>
                    <span className="opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Búsqueda rápida */}
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrar título o autor..."
                className="w-full rounded-lg border border-white/15 bg-slate-950/80 py-1.5 pl-8 pr-2.5 text-xs text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Filtro por formato */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedMedia("all")}
              className={[
                "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                selectedMedia === "all"
                  ? "border-indigo-400 bg-indigo-500/25 text-white font-semibold"
                  : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white",
              ].join(" ")}
            >
              ✨ Todos los formatos
            </button>
            {MEDIA_TYPES.map((media) => {
              const count = countsByMedia[media.id];
              if (count === 0) return null;
              const active = selectedMedia === media.id;
              return (
                <button
                  key={media.id}
                  type="button"
                  onClick={() =>
                    setSelectedMedia(active ? "all" : media.id)
                  }
                  className={[
                    "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                    active
                      ? "border-indigo-400 bg-indigo-500/25 text-white font-semibold"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white",
                  ].join(" ")}
                >
                  <span>{media.emoji}</span>
                  <span>{media.label}</span>
                  <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Resultados */}
        <div className="flex-1 overflow-y-auto p-6">
          {visibleWorks.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-12 text-center">
              <span className="text-3xl">{category.emoji}</span>
              <p className="mt-3 text-sm font-semibold text-white">
                No hay obras con esa combinación de filtros
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedIntensity("all");
                  setSelectedMedia("all");
                  setSearch("");
                }}
                className="mt-3 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleWorks.map((work) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  onSelect={onSelectWork}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pie del pop-up */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-950 px-6 py-3.5">
          <span className="text-xs text-slate-400">
            Mostrando <strong className="text-white">{visibleWorks.length}</strong>{" "}
            de {matchingWorks.length}{" "}
            {matchingWorks.length === 1 ? "obra" : "obras"}
          </span>

          <div className="flex items-center gap-2.5">
            <Link
              href={`/catalogo?emoji=${warningId}`}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/4 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              <span>Abrir en el catálogo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
