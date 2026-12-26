"use client";

/**
 * @file CatalogExplorer.tsx
 * @description Sección dedicada del catálogo (`/catalogo`): cabecera con navegación unificada,
 * Modo seguro, barra de búsqueda, desplegable de filtros avanzados (año, categoría, estudio, autoría,
 * género, edad, emoji, intensidad, cambio de tono), chips de filtros activos y persistencia local.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  MEDIA_TYPES,
  WARNING_MAP,
  getMaxIntensity,
  isWorkAllowedInSafeMode,
} from "@/data/warnings";
import { MediaType, MediaWork, WarningId } from "@/types/content";
import type { CatalogFilters } from "./FilterModal";
import { AgeBadge } from "./AgeBadge";
import { CatalogRail } from "./CatalogRail";
import { EmojiBubble } from "./EmojiBubble";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WorkCard } from "./WorkCard";

const AddWorkModal = dynamic(
  () => import("./AddWorkModal").then((m) => m.AddWorkModal),
  { ssr: false }
);
const FilterModal = dynamic(
  () => import("./FilterModal").then((m) => m.FilterModal),
  { ssr: false }
);
const WorkDetailModal = dynamic(
  () => import("./WorkDetailModal").then((m) => m.WorkDetailModal),
  { ssr: false }
);

const INITIAL_FILTERS: CatalogFilters = {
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

const PAGE_SIZE = 12;
import {
  ArrowRightLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  LayoutGrid,
  Plus,
  Rows3,
  Search,
  ShieldCheck,
  ShieldOff,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

const HERO_ROTATION_COUNT = 6;
const HERO_AUTOPLAY_MS = 5000;

function pickRandomWorks(pool: MediaWork[], count: number): MediaWork[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

const STORAGE_KEY = "caremoji_custom_works_v1";
const LEGACY_STORAGE_KEY = "selloemoji_custom_works_v1";
const SAFE_MODE_STORAGE_KEY = "caremoji_safe_mode_v1";
const LEGACY_SAFE_MODE_STORAGE_KEY = "selloemoji_safe_mode_v1";

export function CatalogExplorer() {
  const [customWorks, setCustomWorks] = useState<MediaWork[]>([]);
  const [safeMode, setSafeMode] = useState(false);
  const [filters, setFilters] = useState<CatalogFilters>(INITIAL_FILTERS);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeWork, setActiveWork] = useState<MediaWork | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"rails" | "grid">("rails");
  const [heroWorks, setHeroWorks] = useState<MediaWork[]>(() =>
    INITIAL_CATALOG.slice(0, HERO_ROTATION_COUNT)
  );
  const [heroIndex, setHeroIndex] = useState(0);

  // Carga obras personalizadas, Modo seguro y parámetros URL (?formato=, ?emoji=, ?estudio=, ?autor=, ?cambioTono=)
  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MediaWork[];
        if (Array.isArray(parsed)) setCustomWorks(parsed);
      }
      const savedSafe =
        window.localStorage.getItem(SAFE_MODE_STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_SAFE_MODE_STORAGE_KEY);
      if (savedSafe === "true") setSafeMode(true);
    } catch {
      // Ignora errores de almacenamiento local
    }

    const params = new URLSearchParams(window.location.search);
    const next: Partial<CatalogFilters> = {};

    const formato = params.get("formato") as MediaType | null;
    if (formato && MEDIA_TYPE_MAP[formato]) next.mediaType = formato;

    const emoji = params.get("emoji") as WarningId | null;
    if (emoji && WARNING_MAP[emoji]) next.warningId = emoji;

    const estudio = params.get("estudio");
    if (estudio) next.studio = estudio;

    const autor = params.get("autor");
    if (autor) next.creator = autor;

    if (params.get("cambioTono") === "true") next.onlyToneShift = true;

    if (Object.keys(next).length > 0) {
      setFilters((prev) => ({ ...prev, ...next }));
    }
  }, []);

  const toggleSafeMode = () => {
    setSafeMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SAFE_MODE_STORAGE_KEY, String(next));
      } catch {
        // Ignora errores de almacenamiento local
      }
      if (next && filters.intensity === "exact-4") {
        setFilters((f) => ({ ...f, intensity: "all" }));
      }
      return next;
    });
  };

  const allWorks = useMemo(
    () => [...customWorks, ...INITIAL_CATALOG],
    [customWorks]
  );

  // Índice ligero precalculado una sola vez por obra para filtrado y ordenación O(1)
  const indexedWorks = useMemo(
    () =>
      allWorks.map((work) => ({
        work,
        searchText: `${work.title} ${work.creator} ${work.studio ?? ""} ${
          work.genre
        } ${work.synopsis} ${work.year}`.toLowerCase(),
        normalizedGenres: new Set(
          work.genre.split("/").map((g) => g.trim().toLowerCase())
        ),
        maxIntensity: getMaxIntensity(work.warnings),
        warningIds: new Set(work.warnings.map((w) => w.warningId)),
        allowedInSafeMode: isWorkAllowedInSafeMode(work),
      })),
    [allWorks]
  );

  const safeFilteredPool = useMemo(() => {
    if (!safeMode) return indexedWorks;
    return indexedWorks.filter((item) => item.allowedInSafeMode);
  }, [indexedWorks, safeMode]);

  const hiddenBySafeModeCount = indexedWorks.length - safeFilteredPool.length;

  // Opciones dinámicas para el desplegable de filtros (extraídas de todas las obras)
  const filterOptions = useMemo(() => {
    const studioSet = new Set<string>();
    const creatorSet = new Set<string>();
    const genreSet = new Set<string>();
    const ageSet = new Set<string>();

    for (const w of allWorks) {
      if (w.studio) studioSet.add(w.studio);
      if (w.creator) creatorSet.add(w.creator);
      if (w.ageGuidance) ageSet.add(w.ageGuidance);
      for (const part of w.genre.split("/")) {
        const clean = part.trim();
        if (clean) genreSet.add(clean);
      }
    }

    return {
      studios: Array.from(studioSet).sort((a, b) => a.localeCompare(b, "es")),
      creators: Array.from(creatorSet).sort((a, b) => a.localeCompare(b, "es")),
      genres: Array.from(genreSet).sort((a, b) => a.localeCompare(b, "es")),
      ages: Array.from(ageSet).sort((a, b) => a.localeCompare(b, "es")),
    };
  }, [allWorks]);

  const handleAddWork = useCallback((work: MediaWork) => {
    setCustomWorks((prev) => {
      const updated = [work, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignora errores de almacenamiento local
      }
      return updated;
    });
  }, []);

  const handleDeleteWork = useCallback((id: string) => {
    setCustomWorks((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignora errores de almacenamiento local
      }
      return updated;
    });
  }, []);

  const countsByMedia = useMemo(() => {
    const counts: Record<MediaType | "all", number> = {
      all: safeFilteredPool.length,
      cine: 0,
      series: 0,
      novelas: 0,
      manga: 0,
      comics: 0,
    };
    for (const item of safeFilteredPool) {
      counts[item.work.mediaType] += 1;
    }
    return counts;
  }, [safeFilteredPool]);

  const filteredWorks = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();
    const yFrom = filters.yearFrom ? parseInt(filters.yearFrom, 10) : null;
    const yTo = filters.yearTo ? parseInt(filters.yearTo, 10) : null;
    const genreFilterLower =
      filters.genre !== "all" ? filters.genre.toLowerCase() : null;

    const list = safeFilteredPool.filter((item) => {
      const { work } = item;

      if (filters.mediaType !== "all" && work.mediaType !== filters.mediaType) {
        return false;
      }

      if (
        filters.warningId !== "all" &&
        !item.warningIds.has(filters.warningId)
      ) {
        return false;
      }

      if (filters.intensity !== "all") {
        const max = item.maxIntensity;
        if (filters.intensity === "max-1" && max > 1) return false;
        if (filters.intensity === "max-2" && max > 2) return false;
        if (filters.intensity === "max-3" && max > 3) return false;
        if (filters.intensity === "exact-4" && max < 4) return false;
      }

      if (filters.studio !== "all" && work.studio !== filters.studio) {
        return false;
      }

      if (filters.creator !== "all" && work.creator !== filters.creator) {
        return false;
      }

      if (genreFilterLower && !item.normalizedGenres.has(genreFilterLower)) {
        return false;
      }

      if (
        filters.ageGuidance !== "all" &&
        work.ageGuidance !== filters.ageGuidance
      ) {
        return false;
      }

      if (yFrom !== null && !Number.isNaN(yFrom) && work.year < yFrom) {
        return false;
      }

      if (yTo !== null && !Number.isNaN(yTo) && work.year > yTo) {
        return false;
      }

      if (filters.onlyToneShift) {
        if (!work.segments || work.segments.length < 2) return false;
      }

      if (query && !item.searchText.includes(query)) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    if (filters.sortBy === "year-desc") {
      sorted.sort((a, b) => b.work.year - a.work.year);
    } else if (filters.sortBy === "year-asc") {
      sorted.sort((a, b) => a.work.year - b.work.year);
    } else if (filters.sortBy === "title-asc") {
      sorted.sort((a, b) => a.work.title.localeCompare(b.work.title, "es"));
    } else if (filters.sortBy === "intensity-desc") {
      sorted.sort((a, b) => b.maxIntensity - a.maxIntensity);
    } else if (filters.sortBy === "intensity-asc") {
      sorted.sort((a, b) => a.maxIntensity - b.maxIntensity);
    }

    return sorted.map((item) => item.work);
  }, [safeFilteredPool, filters, deferredSearchQuery]);

  // Reinicia la paginación cuando cambian filtros, búsqueda o Modo seguro
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters, deferredSearchQuery, safeMode]);

  const visibleWorks = useMemo(
    () => filteredWorks.slice(0, visibleCount),
    [filteredWorks, visibleCount]
  );
  const remainingCount = Math.max(0, filteredWorks.length - visibleWorks.length);

  // Selección aleatoria de 6 obras para el Hero Billboard (en cliente para evitar hydration mismatch)
  const reshuffleHeroWorks = useCallback(() => {
    const pool = safeFilteredPool.map((item) => item.work);
    setHeroWorks(pickRandomWorks(pool, HERO_ROTATION_COUNT));
    setHeroIndex(0);
  }, [safeFilteredPool]);

  useEffect(() => {
    reshuffleHeroWorks();
  }, [reshuffleHeroWorks]);

  const featuredWork =
    heroWorks.length > 0 ? heroWorks[heroIndex % heroWorks.length] : null;

  const isBrowseMode =
    viewMode === "rails" &&
    deferredSearchQuery.trim() === "" &&
    filters.mediaType === "all" &&
    filters.warningId === "all" &&
    filters.intensity === "all" &&
    filters.studio === "all" &&
    filters.creator === "all" &&
    filters.genre === "all" &&
    filters.ageGuidance === "all" &&
    !filters.yearFrom &&
    !filters.yearTo &&
    !filters.onlyToneShift &&
    filters.sortBy === "default";

  // Rotación automática continua del banner cinematográfico cada 5 s (solo se detiene si hay un modal abierto)
  useEffect(() => {
    if (!isBrowseMode || activeWork || isAddOpen || heroWorks.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setHeroIndex((idx) => (idx + 1) % heroWorks.length);
    }, HERO_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isBrowseMode, activeWork, isAddOpen, heroWorks.length, heroIndex]);

  // Filas temáticas estilo Netflix / Prime Video para el modo exploración
  const catalogRails = useMemo(() => {
    const pool = safeFilteredPool.map((item) => item.work);
    const rails: {
      id: string;
      title: string;
      emoji: string;
      works: MediaWork[];
      onViewAll?: () => void;
    }[] = [];

    const customPool = pool.filter((w) => w.isCustom);
    if (customPool.length > 0) {
      rails.push({
        id: "custom",
        title: "Tus obras clasificadas",
        emoji: "✨",
        works: customPool,
      });
    }

    const toneShiftPool = pool.filter(
      (w) => w.segments && w.segments.length >= 2
    );
    if (toneShiftPool.length > 0) {
      rails.push({
        id: "toneshift",
        title: "Con cambio de tono por etapas",
        emoji: "🔀",
        works: toneShiftPool,
        onViewAll: () => setFilters((f) => ({ ...f, onlyToneShift: true })),
      });
    }

    for (const media of MEDIA_TYPES) {
      const items = pool.filter((w) => w.mediaType === media.id);
      if (items.length > 0) {
        rails.push({
          id: media.id,
          title: media.label,
          emoji: media.emoji,
          works: items,
          onViewAll: () => setFilters((f) => ({ ...f, mediaType: media.id })),
        });
      }
    }

    return rails;
  }, [safeFilteredPool]);

  // Cuenta cuántos filtros avanzados están activos para el badge del botón desplegable
  const activeModalFilterCount = useMemo(() => {
    let count = 0;
    if (filters.mediaType !== "all") count++;
    if (filters.warningId !== "all") count++;
    if (filters.intensity !== "all") count++;
    if (filters.studio !== "all") count++;
    if (filters.creator !== "all") count++;
    if (filters.genre !== "all") count++;
    if (filters.ageGuidance !== "all") count++;
    if (filters.yearFrom || filters.yearTo) count++;
    if (filters.onlyToneShift) count++;
    if (filters.sortBy !== "default") count++;
    return count;
  }, [filters]);

  const clearAllFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setSearchQuery("");
  }, []);

  // Chips visibles para desactivar filtros individuales con 1 clic
  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];

    if (filters.studio !== "all") {
      chips.push({
        key: "studio",
        label: `Estudio: ${filters.studio}`,
        onRemove: () => setFilters((f) => ({ ...f, studio: "all" })),
      });
    }
    if (filters.creator !== "all") {
      chips.push({
        key: "creator",
        label: `Autoría: ${filters.creator}`,
        onRemove: () => setFilters((f) => ({ ...f, creator: "all" })),
      });
    }
    if (filters.genre !== "all") {
      chips.push({
        key: "genre",
        label: `Género: ${filters.genre}`,
        onRemove: () => setFilters((f) => ({ ...f, genre: "all" })),
      });
    }
    if (filters.ageGuidance !== "all") {
      chips.push({
        key: "age",
        label: `Edad: ${filters.ageGuidance}`,
        onRemove: () => setFilters((f) => ({ ...f, ageGuidance: "all" })),
      });
    }
    if (filters.yearFrom || filters.yearTo) {
      chips.push({
        key: "year",
        label: `Año: ${filters.yearFrom || "…"} – ${filters.yearTo || "…"}`,
        onRemove: () =>
          setFilters((f) => ({ ...f, yearFrom: "", yearTo: "" })),
      });
    }
    if (filters.warningId !== "all") {
      const w = WARNING_MAP[filters.warningId];
      chips.push({
        key: "warning",
        label: `${w.emoji} ${w.shortLabel}`,
        onRemove: () => setFilters((f) => ({ ...f, warningId: "all" })),
      });
    }
    if (filters.intensity !== "all") {
      const labels: Record<string, string> = {
        "max-1": "🟢 Máx. Leve",
        "max-2": "🟡 Máx. Moderada",
        "max-3": "🟠 Máx. Intensa",
        "exact-4": "🔴 Nivel Extremo",
      };
      chips.push({
        key: "intensity",
        label: labels[filters.intensity],
        onRemove: () => setFilters((f) => ({ ...f, intensity: "all" })),
      });
    }
    if (filters.onlyToneShift) {
      chips.push({
        key: "toneshift",
        label: "🔀 Solo cambio de tono",
        onRemove: () => setFilters((f) => ({ ...f, onlyToneShift: false })),
      });
    }
    if (filters.sortBy !== "default") {
      const sortLabels: Record<string, string> = {
        "year-desc": "Orden: Más recientes",
        "year-asc": "Orden: Más antiguos",
        "title-asc": "Orden: A → Z",
        "intensity-desc": "Orden: Mayor intensidad",
        "intensity-asc": "Orden: Menor intensidad",
      };
      chips.push({
        key: "sort",
        label: sortLabels[filters.sortBy],
        onRemove: () => setFilters((f) => ({ ...f, sortBy: "default" })),
      });
    }

    return chips;
  }, [filters]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a10]">
      <SiteHeader
        active="catalogo"
        actions={
          <>
            <button
              type="button"
              onClick={toggleSafeMode}
              aria-pressed={safeMode}
              title="Oculta obras con intensidad Extrema (4/4), Sexual/Desnudez/Picante/BDSM/Cautiverio (≥ 3/4) o Tortura (≥ 2/4)"
              className={[
                "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                safeMode
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                  : "border-white/15 bg-white/4 text-slate-300 hover:border-white/30 hover:text-white",
              ].join(" ")}
            >
              {safeMode ? (
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <ShieldOff className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>Seguro: {safeMode ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clasificar</span>
            </button>
          </>
        }
      />

      <main className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-12 sm:py-8 space-y-7">
        {/* Banner visible cuando el Modo seguro está activado */}
        {safeMode && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-100">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
              <span>
                <strong className="text-white">Modo seguro activado:</strong> se
                han ocultado{" "}
                <strong className="text-emerald-200">
                  {hiddenBySafeModeCount}
                </strong>{" "}
                obras con intensidad Extrema (4/4), contenido 🔞 Sexual / 🫣
                Desnudez / 🌶️ Picante / 🪢 BDSM / ⛓️ Cautiverio (≥ 3/4) o 🔪
                Tortura (≥ 2/4).
              </span>
            </div>
            <button
              type="button"
              onClick={toggleSafeMode}
              className="rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
            >
              Desactivar
            </button>
          </div>
        )}

        {/* Hero Billboard cinematográfico estilo Netflix / Prime Video con rotación aleatoria */}
        {isBrowseMode && featuredWork && (() => {
          const featuredSortedWarnings = [...featuredWork.warnings].sort(
            (a, b) => b.intensity - a.intensity
          );
          const featuredMax = getMaxIntensity(featuredWork.warnings);
          const featuredMaxConfig = featuredMax
            ? INTENSITY_MAP[featuredMax]
            : null;
          const activeSlide = heroIndex % heroWorks.length;

          return (
            <section
              className={`keep-dark relative flex min-h-85 sm:min-h-97.5 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br ${featuredWork.accentGradient} p-6 sm:p-9 lg:p-10 shadow-2xl transition-colors duration-500`}
            >
              {/* Capas cinematográficas: foco lateral + viñeta profunda */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-r from-slate-950/95 via-slate-950/65 to-slate-950/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/90 via-transparent to-black/30"
              />

              {/* Contenido principal animado al cambiar de obra */}
              <div
                key={featuredWork.id}
                className="animate-fade-in relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
              >
                {/* Columna izquierda: información y acciones */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Sparkles className="h-3 w-3 text-amber-300" />
                      <span>
                        Destacado {activeSlide + 1}/{heroWorks.length} ·{" "}
                        {MEDIA_TYPE_MAP[featuredWork.mediaType].label}
                      </span>
                    </span>
                    <AgeBadge
                      ageGuidance={featuredWork.ageGuidance}
                      size="sm"
                    />
                    {featuredWork.segments &&
                      featuredWork.segments.length >= 2 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                          <ArrowRightLeft className="h-3 w-3" />
                          <span>Cambio de tono</span>
                        </span>
                      )}
                  </div>

                  <div>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
                      {featuredWork.title}
                    </h1>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-slate-300">
                      {featuredWork.year} · {featuredWork.creator}
                      {featuredWork.studio ? ` · ${featuredWork.studio}` : ""} ·{" "}
                      {featuredWork.genre}
                    </p>
                  </div>

                  <p className="line-clamp-3 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-200/90">
                    {featuredWork.synopsis}
                  </p>

                  {/* Burbujas visibles en móvil/tablet */}
                  <div className="flex flex-wrap items-center gap-2 lg:hidden">
                    {featuredSortedWarnings.slice(0, 6).map((w) => (
                      <EmojiBubble
                        key={w.warningId}
                        warningId={w.warningId}
                        intensity={w.intensity}
                        note={w.note}
                        size="sm"
                      />
                    ))}
                  </div>
                </div>

                {/* Columna derecha (escritorio): panel resumen de advertencias */}
                <div className="hidden lg:flex lg:col-span-5 flex-col gap-3 rounded-2xl border border-white/15 bg-black/45 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      Advertencias ({featuredSortedWarnings.length})
                    </span>
                    {featuredMaxConfig ? (
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${featuredMaxConfig.badgeBg} ${featuredMaxConfig.badgeText}`}
                      >
                        Pico: {featuredMaxConfig.label}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-emerald-300">
                        Sin alertas destacadas
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {featuredSortedWarnings.length > 0 ? (
                      featuredSortedWarnings.slice(0, 6).map((w) => (
                        <EmojiBubble
                          key={w.warningId}
                          warningId={w.warningId}
                          intensity={w.intensity}
                          note={w.note}
                          size="md"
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

              {/* Barra inferior: CTAs + controles de rotación e indicadores */}
              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveWork(featuredWork)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-lg transition hover:bg-slate-200 cursor-pointer"
                  >
                    <Info className="h-4 w-4" />
                    <span>Ver ficha sin spoilers</span>
                  </button>

                  <button
                    type="button"
                    onClick={reshuffleHeroWorks}
                    title="Generar otra selección aleatoria de 6 obras"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Otra selección</span>
                  </button>
                </div>

                {heroWorks.length > 1 && (
                  <div className="flex items-center gap-3">
                    {/* Indicadores de los 6 destacados */}
                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Obras destacadas"
                    >
                      {heroWorks.map((w, idx) => {
                        const isCurrent = idx === activeSlide;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Ver destacado ${idx + 1}: ${w.title}`}
                            title={w.title}
                            onClick={() => setHeroIndex(idx)}
                            className={[
                              "relative h-1.5 overflow-hidden rounded-full transition-all duration-300 cursor-pointer",
                              isCurrent
                                ? "w-9 bg-white/30"
                                : "w-2 bg-white/35 hover:bg-white/60",
                            ].join(" ")}
                          >
                            {isCurrent && (
                              <span
                                key={`progress-${featuredWork.id}-${heroIndex}`}
                                className="animate-hero-progress absolute inset-0 rounded-full bg-white"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Botones anterior / siguiente */}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setHeroIndex(
                            (idx) =>
                              (idx - 1 + heroWorks.length) % heroWorks.length
                          )
                        }
                        aria-label="Destacado anterior"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/20 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHeroIndex((idx) => (idx + 1) % heroWorks.length)
                        }
                        aria-label="Siguiente destacado"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/20 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })()}

        {/* Controles del catálogo: pestañas de formato + búsqueda + desplegable de filtros + vista */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0f131d] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Pestañas rápidas de los 5 formatos */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() =>
                  setFilters((f) => ({ ...f, mediaType: "all" }))
                }
                className={[
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                  filters.mediaType === "all"
                    ? "border-white/30 bg-white text-slate-950 shadow"
                    : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white",
                ].join(" ")}
              >
                <span>✨ Todos</span>
                <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                  {countsByMedia.all}
                </span>
              </button>

              {MEDIA_TYPES.map((media) => {
                const active = filters.mediaType === media.id;
                return (
                  <button
                    key={media.id}
                    type="button"
                    onClick={() =>
                      setFilters((f) => ({ ...f, mediaType: media.id }))
                    }
                    className={[
                      "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                      active
                        ? "border-indigo-400 bg-indigo-500/25 text-white"
                        : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white",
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

            {/* Buscador + Desplegable de filtros + Selector Filas / Cuadrícula */}
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar título, autor, estudio..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <button
                type="button"
                aria-expanded={isFilterOpen}
                aria-controls="catalog-advanced-filters"
                onClick={() => setIsFilterOpen((prev) => !prev)}
                className={[
                  "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer",
                  activeModalFilterCount > 0 || isFilterOpen
                    ? "border-indigo-400 bg-indigo-500/25 text-white"
                    : "border-white/15 bg-slate-950/80 text-slate-200 hover:border-white/30 hover:text-white",
                ].join(" ")}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-300" />
                <span>Filtros</span>
                {activeModalFilterCount > 0 && (
                  <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-indigo-400 px-1 text-[10px] font-bold text-slate-950">
                    {activeModalFilterCount}
                  </span>
                )}
                <ChevronDown
                  className={[
                    "h-3.5 w-3.5 text-slate-300 transition-transform duration-200",
                    isFilterOpen ? "rotate-180" : "rotate-0",
                  ].join(" ")}
                />
              </button>

              {/* Conmutador Filas (streaming) / Cuadrícula */}
              <div
                className="inline-flex items-center rounded-xl border border-white/15 bg-slate-950/80 p-0.5"
                role="group"
                aria-label="Modo de vista"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("rails")}
                  title="Vista por filas estilo streaming"
                  className={[
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer",
                    viewMode === "rails"
                      ? "bg-white text-slate-950"
                      : "text-slate-400 hover:text-white",
                  ].join(" ")}
                >
                  <Rows3 className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Filas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  title="Vista en cuadrícula completa"
                  className={[
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer",
                    viewMode === "grid"
                      ? "bg-white text-slate-950"
                      : "text-slate-400 hover:text-white",
                  ].join(" ")}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Cuadrícula</span>
                </button>
              </div>
            </div>
          </div>

          {/* Desplegable de filtros avanzados */}
          {isFilterOpen && (
            <FilterModal
              open={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onChange={setFilters}
              onReset={clearAllFilters}
              safeMode={safeMode}
              resultCount={filteredWorks.length}
              studios={filterOptions.studios}
              creators={filterOptions.creators}
              genres={filterOptions.genres}
              ageOptions={filterOptions.ages}
            />
          )}

          {/* Chips de filtros activos */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
              <span className="text-[11px] font-medium text-slate-400">
                Filtros activos:
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-100 transition hover:bg-indigo-500/30 cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-200 transition hover:bg-rose-500/25 cursor-pointer"
              >
                <X className="h-3 w-3" />
                Limpiar todo
              </button>
            </div>
          )}
        </section>

        {/* Vista de filas estilo Netflix / Prime Video o cuadrícula filtrada */}
        {isBrowseMode ? (
          <div className="space-y-9">
            {catalogRails.map((rail) => (
              <CatalogRail
                key={rail.id}
                title={rail.title}
                emoji={rail.emoji}
                count={rail.works.length}
                works={rail.works}
                onSelectWork={setActiveWork}
                onViewAll={rail.onViewAll}
              />
            ))}
          </div>
        ) : (
          <section>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-400">
                Mostrando{" "}
                <strong className="text-white">{filteredWorks.length}</strong>{" "}
                de {safeFilteredPool.length} obras disponibles
                {safeMode ? " (en Modo seguro)" : ""}. Haz clic en cualquier
                tarjeta para abrir la ficha sin spoilers.
              </p>
            </div>

            {filteredWorks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
                <span className="text-4xl">🔎</span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  No hay obras que coincidan con esos filtros
                </h3>
                <p className="mt-1 max-w-md text-xs text-slate-400">
                  {safeMode
                    ? "El Modo seguro está activo y puede estar ocultando resultados. Prueba ajustar los filtros o desactivar el Modo seguro."
                    : "Prueba abriendo los filtros avanzados para relajar algún criterio o clasifica tú mismo una nueva obra."}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                  >
                    Limpiar filtros
                  </button>
                  {safeMode && (
                    <button
                      type="button"
                      onClick={toggleSafeMode}
                      className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
                    >
                      Desactivar Modo seguro
                    </button>
                  )}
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
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                  {visibleWorks.map((work) => (
                    <WorkCard
                      key={work.id}
                      work={work}
                      onSelect={setActiveWork}
                    />
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-indigo-400/40 bg-indigo-500/15 px-6 py-2.5 text-xs font-semibold text-indigo-100 shadow-lg transition hover:border-indigo-400/70 hover:bg-indigo-500/25 hover:text-white cursor-pointer"
                    >
                      <span>
                        Mostrar más obras (quedan {remainingCount})
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      <SiteFooter sectionLabel="Catálogo de advertencias de contenido" />

      {/* Modales de detalle y creación (carga diferida y montaje condicional) */}
      {activeWork && (
        <WorkDetailModal
          work={activeWork}
          onClose={() => setActiveWork(null)}
          onDelete={handleDeleteWork}
        />
      )}

      {isAddOpen && (
        <AddWorkModal
          open={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          onAdd={handleAddWork}
        />
      )}
    </div>
  );
}
