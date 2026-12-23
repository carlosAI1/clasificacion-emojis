"use client";

/**
 * @file CatalogExplorer.tsx
 * @description Vista principal de SelloEmoji: cabecera, leyenda interactiva de burbujas,
 * filtros por formato/emoji/intensidad, cuadrícula de obras y persistencia local.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useMemo, useState } from "react";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_LEVELS,
  MEDIA_TYPES,
  WARNING_CATEGORIES,
  getMaxIntensity,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaType,
  MediaWork,
  WarningId,
} from "@/types/content";
import { AddWorkModal } from "./AddWorkModal";
import { EmojiBubble } from "./EmojiBubble";
import { WorkCard } from "./WorkCard";
import { WorkDetailModal } from "./WorkDetailModal";
import { Plus, Search, ShieldAlert, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "selloemoji_custom_works_v1";

type IntensityFilterMode = "all" | "max-1" | "max-2" | "max-3" | "exact-4";

export function CatalogExplorer() {
  const [customWorks, setCustomWorks] = useState<MediaWork[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaType | "all">("all");
  const [selectedWarning, setSelectedWarning] = useState<WarningId | "all">(
    "all"
  );
  const [intensityFilter, setIntensityFilter] =
    useState<IntensityFilterMode>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeWork, setActiveWork] = useState<MediaWork | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Load user-created works from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MediaWork[];
        if (Array.isArray(parsed)) {
          setCustomWorks(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const allWorks = useMemo(
    () => [...customWorks, ...INITIAL_CATALOG],
    [customWorks]
  );

  const handleAddWork = (work: MediaWork) => {
    setCustomWorks((prev) => {
      const updated = [work, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleDeleteWork = (id: string) => {
    setCustomWorks((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const countsByMedia = useMemo(() => {
    const counts: Record<MediaType | "all", number> = {
      all: allWorks.length,
      cine: 0,
      series: 0,
      novelas: 0,
      manga: 0,
      comics: 0,
    };
    for (const w of allWorks) {
      counts[w.mediaType] += 1;
    }
    return counts;
  }, [allWorks]);

  const filteredWorks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allWorks.filter((work) => {
      if (selectedMedia !== "all" && work.mediaType !== selectedMedia) {
        return false;
      }

      if (selectedWarning !== "all") {
        const hasWarning = work.warnings.some(
          (w) => w.warningId === selectedWarning
        );
        if (!hasWarning) return false;
      }

      if (intensityFilter !== "all") {
        const max = getMaxIntensity(work.warnings);
        if (intensityFilter === "max-1" && max > 1) return false;
        if (intensityFilter === "max-2" && max > 2) return false;
        if (intensityFilter === "max-3" && max > 3) return false;
        if (intensityFilter === "exact-4" && max < 4) return false;
      }

      if (query) {
        const haystack =
          `${work.title} ${work.creator} ${work.genre} ${work.synopsis}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [allWorks, selectedMedia, selectedWarning, intensityFilter, searchQuery]);

  const hasActiveFilters =
    selectedMedia !== "all" ||
    selectedWarning !== "all" ||
    intensityFilter !== "all" ||
    searchQuery.trim().length > 0;

  const clearAllFilters = () => {
    setSelectedMedia("all");
    setSelectedWarning("all");
    setIntensityFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(244,63,94,0.12),transparent_50%)]"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060812]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-indigo-400/40 bg-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.35)]">
              <ShieldAlert className="h-5 w-5 text-indigo-300" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-white">
                SelloEmoji
              </span>
              <span className="block text-[11px] text-slate-400">
                Advertencias en burbujas · Cine, Series, Novelas, Manga y Cómics
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Clasificar obra</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Hero + Intensity Bubble Legend */}
        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Sistema visual sin spoilers
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Advertencias de contenido en{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                  burbujas de color
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                Identifica de un vistazo la intensidad emocional y temática de{" "}
                <strong className="text-white">
                  cine, series, novelas, manga y cómics
                </strong>
                . Cada emoji representa una advertencia y el color de su burbuja
                indica cuán intensa es dentro de la obra.
              </p>
            </div>

            {/* Live 4-level bubble legend */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {INTENSITY_LEVELS.map((lvl, idx) => {
                  const demoWarnings: WarningId[] = [
                    "terror",
                    "sustancias",
                    "salud_mental",
                    "violencia",
                  ];
                  const filterKey: IntensityFilterMode =
                    lvl.level === 4
                      ? "exact-4"
                      : (`max-${lvl.level}` as IntensityFilterMode);
                  const isActive = intensityFilter === filterKey;

                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      onClick={() =>
                        setIntensityFilter(isActive ? "all" : filterKey)
                      }
                      className={[
                        "flex flex-col items-center rounded-2xl border p-3.5 text-center transition cursor-pointer",
                        isActive
                          ? "border-white/40 bg-slate-800/90 ring-2 " +
                            lvl.ringColor
                          : "border-white/10 bg-slate-950/60 hover:border-white/25 hover:bg-slate-900/90",
                      ].join(" ")}
                    >
                      <EmojiBubble
                        warningId={demoWarnings[idx]}
                        intensity={lvl.level as IntensityLevel}
                        size="md"
                        showTooltip={false}
                      />
                      <span
                        className={`mt-2.5 text-xs font-bold ${lvl.badgeText}`}
                      >
                        {lvl.label}
                      </span>
                      <span className="mt-0.5 text-[10px] leading-tight text-slate-400">
                        {lvl.level === 4
                          ? "Solo nivel 4"
                          : `Hasta nivel ${lvl.level}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Media Type Tabs + Search & Intensity Controls */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* 5 Media Types + All */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedMedia("all")}
                className={[
                  "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer",
                  selectedMedia === "all"
                    ? "border-white/30 bg-white text-slate-950 shadow"
                    : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white",
                ].join(" ")}
              >
                <span>✨ Todos</span>
                <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                  {countsByMedia.all}
                </span>
              </button>

              {MEDIA_TYPES.map((media) => {
                const active = selectedMedia === media.id;
                return (
                  <button
                    key={media.id}
                    type="button"
                    onClick={() => setSelectedMedia(media.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer",
                      active
                        ? "border-indigo-400 bg-indigo-500/25 text-white shadow-[0_0_15px_rgba(99,102,241,0.25)]"
                        : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white",
                    ].join(" ")}
                  >
                    <span>{media.emoji}</span>
                    <span>{media.label}</span>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-200">
                      {countsByMedia[media.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Tolerance select */}
            <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar título, autor o género..."
                  className="w-full rounded-xl border border-white/15 bg-slate-900/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
                <select
                  aria-label="Filtrar por intensidad máxima"
                  value={intensityFilter}
                  onChange={(e) =>
                    setIntensityFilter(e.target.value as IntensityFilterMode)
                  }
                  className="rounded-xl border border-white/15 bg-slate-900/80 py-2 pl-8 pr-3 text-xs font-medium text-slate-200 focus:border-indigo-400 focus:outline-none cursor-pointer"
                >
                  <option value="all">Cualquier intensidad</option>
                  <option value="max-1">🟢 Máx. Leve (1)</option>
                  <option value="max-2">🟡 Máx. Moderada (2)</option>
                  <option value="max-3">🟠 Máx. Intensa (3)</option>
                  <option value="exact-4">🔴 Con nivel Extremo (4)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Emoji warning filter bar */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/50 p-3">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Filtrar por emoji:
            </span>
            <button
              type="button"
              onClick={() => setSelectedWarning("all")}
              className={[
                "rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                selectedWarning === "all"
                  ? "border-indigo-400/60 bg-indigo-500/25 text-white"
                  : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25",
              ].join(" ")}
            >
              Todas
            </button>

            {WARNING_CATEGORIES.map((cat) => {
              const active = selectedWarning === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedWarning(active ? "all" : cat.id)
                  }
                  className={[
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                    active
                      ? "border-indigo-400 bg-indigo-500/30 text-white"
                      : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white",
                  ].join(" ")}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.shortLabel}</span>
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-200 transition hover:bg-rose-500/25 cursor-pointer"
              >
                <X className="h-3 w-3" />
                Limpiar filtros
              </button>
            )}
          </div>
        </section>

        {/* Results Grid */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Mostrando{" "}
              <strong className="text-white">{filteredWorks.length}</strong> de{" "}
              {allWorks.length} obras clasificadas. Pasa el cursor sobre
              cualquier burbuja o haz clic en una tarjeta para ver detalles sin
              spoilers.
            </p>
          </div>

          {filteredWorks.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
              <span className="text-4xl">🔎</span>
              <h3 className="mt-3 text-base font-semibold text-white">
                No hay obras que coincidan con esos filtros
              </h3>
              <p className="mt-1 max-w-md text-xs text-slate-400">
                Prueba relajando el umbral de intensidad, cambiando de formato o
                clasificando tú mismo una nueva obra.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  Ver todo el catálogo
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Clasificar obra
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredWorks.map((work) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  onSelect={(item) => setActiveWork(item)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Pie de página con aviso de copyright */}
      <footer className="mt-12 border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
          <span>
            🛡️ <strong className="text-slate-200">SelloEmoji</strong> ·
            Clasificación visual de advertencias de contenido
          </span>
          <span>© 2026 carlosAI1 · Licencia MIT</span>
        </div>
      </footer>

      {/* Modals */}
      <WorkDetailModal
        work={activeWork}
        onClose={() => setActiveWork(null)}
        onDelete={handleDeleteWork}
      />

      <AddWorkModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddWork}
      />
    </div>
  );
}
