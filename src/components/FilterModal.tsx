"use client";

/**
 * @file FilterModal.tsx
 * @description Pop-up modal de filtros avanzados para el catálogo de SelloEmoji.
 * Permite filtrar por formato/categoría, estudio/editorial, autoría, género, rango de años,
 * edad orientativa, emoji de advertencia, intensidad máxima, cambio de tono y ordenación.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect } from "react";
import { MEDIA_TYPES, WARNING_CATEGORIES } from "@/data/warnings";
import { MediaType, WarningId } from "@/types/content";
import {
  ArrowRightLeft,
  Calendar,
  RotateCcw,
  SlidersHorizontal,
  X,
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

export function FilterModal({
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
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const setField = <K extends keyof CatalogFilters>(
    key: K,
    value: CatalogFilters[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-modal-title"
    >
      <div
        className="animate-modal-pop relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/40 bg-indigo-500/20">
              <SlidersHorizontal className="h-4 w-4 text-indigo-300" />
            </div>
            <div>
              <h2
                id="filter-modal-title"
                className="text-lg font-bold text-white"
              >
                Filtros avanzados del catálogo
              </h2>
              <p className="text-xs text-slate-400">
                Combina categoría, estudio, autoría, género, año, edad y
                advertencias por emoji.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar filtros"
            className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cuerpo desplazable */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* 1. Categoría / Formato */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Categoría / Formato
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setField("mediaType", "all")}
                className={[
                  "rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                  filters.mediaType === "all"
                    ? "border-white/30 bg-white text-slate-950"
                    : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                ].join(" ")}
              >
                ✨ Todos
              </button>
              {MEDIA_TYPES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setField("mediaType", m.id)}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                    filters.mediaType === m.id
                      ? "border-indigo-400 bg-indigo-500/25 text-white"
                      : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                  ].join(" ")}
                >
                  <span>{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Estudio, Autoría, Género y Edad */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="filter-studio"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Estudio / Editorial
              </label>
              <select
                id="filter-studio"
                value={filters.studio}
                onChange={(e) => setField("studio", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
              >
                <option value="all">Todos los estudios y editoriales</option>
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
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Autoría / Dirección / Mangaka
              </label>
              <select
                id="filter-creator"
                value={filters.creator}
                onChange={(e) => setField("creator", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
              >
                <option value="all">Todos los autores y creadores</option>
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
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Género / Temática
              </label>
              <select
                id="filter-genre"
                value={filters.genre}
                onChange={(e) => setField("genre", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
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
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Edad orientativa
              </label>
              <select
                id="filter-age"
                value={filters.ageGuidance}
                onChange={(e) => setField("ageGuidance", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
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

          {/* 3. Año / Rango de publicación */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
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
                        : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25",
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

          {/* 4. Intensidad, Orden y Cambio de tono */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="filter-intensity"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Intensidad máxima
              </label>
              <select
                id="filter-intensity"
                value={filters.intensity}
                onChange={(e) =>
                  setField("intensity", e.target.value as IntensityFilterMode)
                }
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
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
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Ordenar resultados
              </label>
              <select
                id="filter-sort"
                value={filters.sortBy}
                onChange={(e) => setField("sortBy", e.target.value as SortMode)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white focus:border-indigo-400 focus:outline-none cursor-pointer"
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

          {/* 5. Emoji de advertencia */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Advertencia por emoji
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setField("warningId", "all")}
                className={[
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                  filters.warningId === "all"
                    ? "border-indigo-400 bg-indigo-500/25 text-white"
                    : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                ].join(" ")}
              >
                Todas
              </button>
              {WARNING_CATEGORIES.map((cat) => (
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
                      ? "border-indigo-400 bg-indigo-500/30 text-white"
                      : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25",
                  ].join(" ")}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 6. Solo obras con cambio de tono */}
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/5 p-3.5 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <ArrowRightLeft className="h-4 w-4 text-amber-300" />
              <div>
                <span className="block text-xs font-semibold text-amber-100">
                  Solo obras con cambio de tono por etapas
                </span>
                <span className="block text-[11px] text-slate-400">
                  Muestra obras como Young Justice o Gravity Falls con evolución
                  entre temporadas.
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

        {/* Pie fijo del pop-up */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950 px-6 py-4">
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
            className="rounded-xl bg-indigo-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 cursor-pointer"
          >
            Ver {resultCount} {resultCount === 1 ? "obra" : "obras"}
          </button>
        </div>
      </div>
    </div>
  );
}
