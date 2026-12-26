"use client";

/**
 * @file FilterModal.tsx
 * @description Panel desplegable de filtros avanzados para el catálogo de CareMoji.
 * Permite filtrar por estudio/editorial, autoría, género, rango de años, edad orientativa,
 * emoji de advertencia, intensidad máxima, cambio de tono y ordenación.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo } from "react";
import { WARNING_CATEGORIES, WARNING_GROUPS } from "@/data/warnings";
import { MediaType, WarningId } from "@/types/content";
import {
  ArrowRightLeft,
  Calendar,
  ChevronUp,
  RotateCcw,
} from "lucide-react";

export type IntensityFilterMode =
  | "all"
  | "max-1"
  | "max-2"
  | "max-3"
  | "exact-4";

export type SortMode =
  | "default"
  | "year-desc"
  | "year-asc"
  | "title-asc"
  | "intensity-desc"
  | "intensity-asc";

export interface CatalogFilters {
  mediaType: MediaType | "all";
  warningId: WarningId | "all";
  intensity: IntensityFilterMode;
  studio: string;
  creator: string;
  genre: string;
  ageGuidance: string;
  yearFrom: string;
  yearTo: string;
  onlyToneShift: boolean;
  sortBy: SortMode;
}

export const DEFAULT_FILTERS: CatalogFilters = {
  mediaType: "all",
  warningId: "all",
  intensity: "all",
  studio: "all",
  creator: "all",
  genre: "all",
  ageGuidance: "all",
  yearFrom: "",
  yearTo: "",
  onlyToneShift: false,
  sortBy: "default",
};

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  onReset: () => void;
  safeMode: boolean;
  resultCount: number;
  studios: string[];
  creators: string[];
  genres: string[];
  ageOptions: string[];
}

const YEAR_PRESETS = [
  { label: "Todos", from: "", to: "" },
  { label: "Clásicos (< 2000)", from: "", to: "1999" },
  { label: "2000 – 2015", from: "2000", to: "2015" },
  { label: "2016 – 2022", from: "2016", to: "2022" },
  { label: "Recientes (2023+)", from: "2023", to: "" },
];

const GROUPED_WARNINGS = WARNING_GROUPS.map((group) => ({
  group,
  items: WARNING_CATEGORIES.filter((c) => c.group === group.id),
}));

export const FilterModal = memo(function FilterModal({
  open,
  onClose,
  filters,
  onChange,
  onReset,
  safeMode,
  resultCount,
  studios,
  creators,
  genres,
  ageOptions,
}: FilterModalProps) {
  if (!open) return null;

  const setField = <K extends keyof CatalogFilters>(
    key: K,
    value: CatalogFilters[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div
      id="catalog-advanced-filters"
      className="animate-fade-in border-t border-white/10 pt-5 space-y-5"
    >
      {/* 1. Estudio, Autoría, Género y Edad */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="filter-studio"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Estudio / Editorial
          </label>
          <select
            id="filter-studio"
            value={filters.studio}
            onChange={(e) => setField("studio", e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
          >
            <option value="all">Todos los estudios</option>
            {studios.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-creator"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Autoría / Dirección
          </label>
          <select
            id="filter-creator"
            value={filters.creator}
            onChange={(e) => setField("creator", e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
          >
            <option value="all">Todos los autores</option>
            {creators.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-genre"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Género / Temática
          </label>
          <select
            id="filter-genre"
            value={filters.genre}
            onChange={(e) => setField("genre", e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
          >
            <option value="all">Todos los géneros</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-age"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Edad orientativa
          </label>
          <select
            id="filter-age"
            value={filters.ageGuidance}
            onChange={(e) => setField("ageGuidance", e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
          >
            <option value="all">Todas las edades</option>
            {ageOptions.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Rango de años + Intensidad, Orden y Cambio de tono */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            <Calendar className="h-3.5 w-3.5 text-indigo-300" />
            <span>Año de estreno o publicación</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {YEAR_PRESETS.map((preset) => {
              const active =
                filters.yearFrom === preset.from &&
                filters.yearTo === preset.to;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...filters,
                      yearFrom: preset.from,
                      yearTo: preset.to,
                    })
                  }
                  className={[
                    "rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                    active
                      ? "border-indigo-400 bg-indigo-500/25 text-white"
                      : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                  ].join(" ")}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="filter-year-from"
                className="mb-1 block text-[11px] text-slate-400"
              >
                Desde el año
              </label>
              <input
                id="filter-year-from"
                type="number"
                min={1900}
                max={2100}
                placeholder="Ej. 1990"
                value={filters.yearFrom}
                onChange={(e) => setField("yearFrom", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="filter-year-to"
                className="mb-1 block text-[11px] text-slate-400"
              >
                Hasta el año
              </label>
              <input
                id="filter-year-to"
                type="number"
                min={1900}
                max={2100}
                placeholder="Ej. 2026"
                value={filters.yearTo}
                onChange={(e) => setField("yearTo", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="filter-intensity"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
              >
                Intensidad máxima
              </label>
              <select
                id="filter-intensity"
                value={filters.intensity}
                onChange={(e) =>
                  setField("intensity", e.target.value as IntensityFilterMode)
                }
                className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
              >
                <option value="all">Cualquier intensidad</option>
                <option value="max-1">🟢 Máx. Leve (1)</option>
                <option value="max-2">🟡 Máx. Moderada (2)</option>
                <option value="max-3">🟠 Máx. Intensa (3)</option>
                {!safeMode && (
                  <option value="exact-4">🔴 Con nivel Extremo (4)</option>
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
              >
                Ordenar resultados
              </label>
              <select
                id="filter-sort"
                value={filters.sortBy}
                onChange={(e) => setField("sortBy", e.target.value as SortMode)}
                className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
              >
                <option value="default">Orden del catálogo</option>
                <option value="year-desc">Año (más recientes primero)</option>
                <option value="year-asc">Año (más antiguos primero)</option>
                <option value="title-asc">Título (A → Z)</option>
                <option value="intensity-desc">Mayor intensidad primero</option>
                <option value="intensity-asc">Menor intensidad primero</option>
              </select>
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/5 p-3.5 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <ArrowRightLeft className="h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <span className="block text-xs font-semibold text-amber-100">
                  Solo obras con cambio de tono por etapas
                </span>
                <span className="block text-[11px] text-slate-400">
                  Obras con evolución entre temporadas o arcos.
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={filters.onlyToneShift}
              onChange={(e) => setField("onlyToneShift", e.target.checked)}
              className="h-4 w-4 accent-amber-400 cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* 3. Emoji de advertencia agrupado por categoría general */}
      <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Advertencia por emoji
          </label>
          <button
            type="button"
            onClick={() => setField("warningId", "all")}
            className={[
              "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer",
              filters.warningId === "all"
                ? "border-white bg-white text-slate-950 font-semibold"
                : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
            ].join(" ")}
          >
            Todas
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {GROUPED_WARNINGS.map(({ group, items }) => (
              <div key={group.id} className="space-y-1.5">
                <span className="block text-[11px] font-medium text-slate-400">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        setField(
                          "warningId",
                          filters.warningId === cat.id ? "all" : cat.id
                        )
                      }
                      className={[
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                        filters.warningId === cat.id
                          ? "border-white bg-white text-slate-950 font-semibold"
                          : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                      ].join(" ")}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
          ))}
        </div>
      </div>

      {/* Pie del desplegable */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Restablecer todo</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 cursor-pointer"
        >
          <span>
            Ocultar filtros ({resultCount}{" "}
            {resultCount === 1 ? "obra" : "obras"})
          </span>
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
});
