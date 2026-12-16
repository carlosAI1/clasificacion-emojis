"use client";

import { useEffect, useMemo, useState } from "react";
import {
  EMOJI_CATEGORIES,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { INITIAL_MEDIA_CATALOG } from "@/data/mediaCatalog";
import { EmojiGroupId, MediaItem, MediaType, Severity } from "@/types/content";
import { AddMediaModal } from "./AddMediaModal";
import { EmojiGlossary } from "./EmojiGlossary";
import { LiquidGlassRatingBar } from "./LiquidGlassRatingBar";
import { MediaCard } from "./MediaCard";
import { MediaDetailModal } from "./MediaDetailModal";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Filter,
  Grid2x2,
  Layers,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type ViewMode = "grouped" | "catalog" | "glossary";
type EmojiFilterMode = "include" | "exclude";

const STORAGE_KEY = "senalemoji_custom_catalog_v1";

export function EmojiCatalogApp() {
  const [customItems, setCustomItems] = useState<MediaItem[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("grouped");
  const [mediaFilter, setMediaFilter] = useState<MediaType | "todos">("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmojis, setSelectedEmojis] = useState<EmojiGroupId[]>([]);
  const [emojiFilterMode, setEmojiFilterMode] =
    useState<EmojiFilterMode>("include");
  const [minSeverity, setMinSeverity] = useState<Severity | "todas">("todas");
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({});

  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [featuredItemId, setFeaturedItemId] = useState<string>(
    INITIAL_MEDIA_CATALOG[2]?.id ?? INITIAL_MEDIA_CATALOG[0].id
  );
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Load user-added works from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MediaItem[];
        if (Array.isArray(parsed)) {
          setCustomItems(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const catalog = useMemo(
    () => [...customItems, ...INITIAL_MEDIA_CATALOG],
    [customItems]
  );

  const featuredItem = useMemo(
    () => catalog.find((i) => i.id === featuredItemId) ?? catalog[0],
    [catalog, featuredItemId]
  );

  const handleAddItem = (newItem: MediaItem) => {
    const updated = [newItem, ...customItems];
    setCustomItems(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDeleteCustom = (id: string) => {
    const updated = customItems.filter((item) => item.id !== id);
    setCustomItems(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleEmoji = (id: EmojiGroupId) => {
    setSelectedEmojis((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setMediaFilter("todos");
    setSearchQuery("");
    setSelectedEmojis([]);
    setEmojiFilterMode("include");
    setMinSeverity("todas");
  };

  const hasActiveFilters =
    mediaFilter !== "todos" ||
    searchQuery.trim() !== "" ||
    selectedEmojis.length > 0 ||
    minSeverity !== "todas";

  const minSeverityRank =
    minSeverity === "todas" ? 0 : SEVERITY_META[minSeverity].rank;

  // Filtered works
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return catalog.filter((item) => {
      if (mediaFilter !== "todos" && item.type !== mediaFilter) {
        return false;
      }

      if (q) {
        const inTitle = item.title.toLowerCase().includes(q);
        const inOriginal =
          item.originalTitle?.toLowerCase().includes(q) ?? false;
        const inCreator = item.creator.toLowerCase().includes(q);
        const inGenres = item.genres.some((g) => g.toLowerCase().includes(q));
        const inWarnings = item.warnings.some((w) =>
          w.summary.toLowerCase().includes(q)
        );
        if (
          !inTitle &&
          !inOriginal &&
          !inCreator &&
          !inGenres &&
          !inWarnings
        ) {
          return false;
        }
      }

      if (minSeverityRank > 0) {
        const hasMatchingSeverity = item.warnings.some(
          (w) => SEVERITY_META[w.severity].rank >= minSeverityRank
        );
        if (!hasMatchingSeverity) return false;
      }

      if (selectedEmojis.length > 0) {
        const itemCats = new Set(item.warnings.map((w) => w.categoryId));
        if (emojiFilterMode === "include") {
          // Matches if the work contains at least one selected emoji
          const hasAny = selectedEmojis.some((id) => itemCats.has(id));
          if (!hasAny) return false;
        } else {
          // Safe mode: exclude works containing ANY of the selected emojis
          const hasForbidden = selectedEmojis.some((id) => itemCats.has(id));
          if (hasForbidden) return false;
        }
      }

      return true;
    });
  }, [
    catalog,
    mediaFilter,
    searchQuery,
    minSeverityRank,
    selectedEmojis,
    emojiFilterMode,
  ]);

  // Grouped by emoji category
  const emojiGroups = useMemo(() => {
    const visibleCategories = EMOJI_CATEGORIES.filter((cat) => {
      if (selectedEmojis.length === 0) return true;
      if (emojiFilterMode === "include") {
        return selectedEmojis.includes(cat.id);
      }
      // In exclude (safe) mode, hide the avoided emoji groups themselves
      return !selectedEmojis.includes(cat.id);
    });

    return visibleCategories
      .map((category) => {
        const items = filteredItems
          .filter((item) =>
            item.warnings.some(
              (w) =>
                w.categoryId === category.id &&
                SEVERITY_META[w.severity].rank >= minSeverityRank
            )
          )
          .sort((a, b) => {
            const sevA =
              a.warnings.find((w) => w.categoryId === category.id)?.severity ??
              "leve";
            const sevB =
              b.warnings.find((w) => w.categoryId === category.id)?.severity ??
              "leve";
            return SEVERITY_META[sevB].rank - SEVERITY_META[sevA].rank;
          });

        return { category, items };
      })
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedEmojis, emojiFilterMode, minSeverityRank]);

  const countsByMedium = useMemo(
    () => ({
      todos: catalog.length,
      cine: catalog.filter((i) => i.type === "cine").length,
      serie: catalog.filter((i) => i.type === "serie").length,
      novela: catalog.filter((i) => i.type === "novela").length,
    }),
    [catalog]
  );

  const handleExploreFromGlossary = (categoryId: EmojiGroupId) => {
    setEmojiFilterMode("include");
    setSelectedEmojis([categoryId]);
    setViewMode("grouped");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
            <Sparkles className="h-3.5 w-3.5" />
            Guía visual de advertencias de contenido
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            SeñalEmoji{" "}
            <span className="bg-linear-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
              Cine, Series y Novelas
            </span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Clasificación agrupada por emojis para identificar de un vistazo
            temáticas sensibles, niveles de intensidad y activar el{" "}
            <span className="font-medium text-emerald-300">Modo Seguro</span>{" "}
            para ocultar lo que prefieras evitar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-xs text-zinc-300">
            <span>🎬 {countsByMedium.cine}</span>
            <span className="text-zinc-700">·</span>
            <span>📺 {countsByMedium.serie}</span>
            <span className="text-zinc-700">·</span>
            <span>📖 {countsByMedium.novela}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Clasificar obra
          </button>
        </div>
      </header>

      {/* Liquid Glass Single-Line Animated Rating Bar */}
      {featuredItem && (
        <LiquidGlassRatingBar
          item={featuredItem}
          catalog={catalog}
          onSelectItem={(selected) => setFeaturedItemId(selected.id)}
          variant="showcase"
        />
      )}

      {/* Main View Tabs */}
      <nav
        aria-label="Modos de visualización"
        className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 pb-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("grouped")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
              viewMode === "grouped"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            }`}
          >
            <Layers className="h-4 w-4" />
            Agrupado por Emoji
          </button>
          <button
            type="button"
            onClick={() => setViewMode("catalog")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
              viewMode === "catalog"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            }`}
          >
            <Grid2x2 className="h-4 w-4" />
            Catálogo ({filteredItems.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("glossary")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
              viewMode === "glossary"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Glosario de Emojis
          </button>
        </div>

        {hasActiveFilters && viewMode !== "glossary" && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpiar filtros
          </button>
        )}
      </nav>

      {/* Filter Panel (shown in grouped & catalog views) */}
      {viewMode !== "glossary" && (
        <section className="mb-8 space-y-4 rounded-3xl border border-zinc-800/90 bg-zinc-900/45 p-4 sm:p-5">
          {/* Top row: Search + Medium + Severity */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar título, director, autor, género o advertencia..."
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/90 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            {/* Medium segmented control */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-1">
              {(["todos", "cine", "serie", "novela"] as const).map((m) => {
                const active = mediaFilter === m;
                const label =
                  m === "todos"
                    ? "Todos"
                    : `${MEDIA_TYPE_META[m].emoji} ${MEDIA_TYPE_META[m].plural}`;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMediaFilter(m)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-zinc-800 text-white shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Minimum severity */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-zinc-500 shrink-0" />
              <select
                aria-label="Intensidad mínima"
                value={minSeverity}
                onChange={(e) =>
                  setMinSeverity(e.target.value as Severity | "todas")
                }
                className="rounded-2xl border border-zinc-800 bg-zinc-950/90 px-3 py-2 text-xs font-medium text-zinc-200 focus:border-amber-400/60 focus:outline-none cursor-pointer"
              >
                <option value="todas">Intensidad: Todas</option>
                <option value="moderado">🟡 Moderado o superior</option>
                <option value="intenso">🟠 Intenso o superior</option>
                <option value="extremo">🔴 Solo Extremo</option>
              </select>
            </div>
          </div>

          {/* Emoji filter strip + Include / Safe Mode toggle */}
          <div className="border-t border-zinc-800/80 pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-400">
                {emojiFilterMode === "include"
                  ? "Selecciona emojis para ver únicamente esos grupos:"
                  : "Modo Seguro activo — haz clic en los emojis que quieres EVITAR:"}
              </span>

              <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950/90 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setEmojiFilterMode("include")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    emojiFilterMode === "include"
                      ? "bg-amber-500/20 text-amber-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Filtrar emojis
                </button>
                <button
                  type="button"
                  onClick={() => setEmojiFilterMode("exclude")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    emojiFilterMode === "exclude"
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Modo Seguro (Evitar)
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {EMOJI_CATEGORIES.map((cat) => {
                const isSelected = selectedEmojis.includes(cat.id);
                const count = catalog.filter(
                  (item) =>
                    (mediaFilter === "todos" || item.type === mediaFilter) &&
                    item.warnings.some((w) => w.categoryId === cat.id)
                ).length;

                let buttonStyle =
                  "border-zinc-800 bg-zinc-950/75 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900";
                if (isSelected && emojiFilterMode === "include") {
                  buttonStyle = `${cat.pillClasses} ring-1 ring-white/30 font-semibold`;
                } else if (isSelected && emojiFilterMode === "exclude") {
                  buttonStyle =
                    "border-emerald-500/45 bg-emerald-500/15 text-emerald-200 line-through decoration-emerald-400/70";
                }

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleEmoji(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition-all cursor-pointer ${buttonStyle}`}
                  >
                    <span className="text-base leading-none" aria-hidden="true">
                      {cat.emoji}
                    </span>
                    <span>{cat.shortLabel}</span>
                    <span className="rounded-md bg-black/30 px-1.5 py-0.5 text-[10px] text-zinc-400">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* VIEW 1: GROUPED BY EMOJI */}
      {viewMode === "grouped" && (
        <div className="space-y-6">
          {emojiGroups.length === 0 ? (
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-12 text-center">
              <p className="text-4xl" aria-hidden="true">
                🔍
              </p>
              <h2 className="mt-3 text-lg font-semibold text-white">
                No hay obras que coincidan con estos filtros
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Prueba ajustando el tipo de obra, la intensidad mínima o los
                emojis seleccionados.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700 cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            emojiGroups.map(({ category, items }) => {
              const isCollapsed = !!collapsedGroups[category.id];
              const cineCount = items.filter((i) => i.type === "cine").length;
              const serieCount = items.filter((i) => i.type === "serie").length;
              const novelaCount = items.filter(
                (i) => i.type === "novela"
              ).length;

              return (
                <section
                  key={category.id}
                  className={`overflow-hidden rounded-3xl border bg-linear-to-b ${category.cardBorderClasses} bg-zinc-950/40`}
                >
                  {/* Group header */}
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedGroups((prev) => ({
                        ...prev,
                        [category.id]: !prev[category.id],
                      }))
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-white/2 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950/90 text-2xl shadow-inner"
                        aria-hidden="true"
                      >
                        {category.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-bold text-white sm:text-xl">
                            {category.label}
                          </h2>
                          <span className="rounded-full border border-zinc-700/80 bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold text-zinc-200">
                            {items.length}{" "}
                            {items.length === 1 ? "obra" : "obras"}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400 sm:text-sm">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="hidden items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-1.5 text-xs text-zinc-300 sm:flex">
                        {cineCount > 0 && <span>🎬 {cineCount}</span>}
                        {serieCount > 0 && <span>📺 {serieCount}</span>}
                        {novelaCount > 0 && <span>📖 {novelaCount}</span>}
                      </div>
                      <span className="rounded-xl border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400">
                        {isCollapsed ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronUp className="h-4 w-4" />
                        )}
                      </span>
                    </div>
                  </button>

                  {/* Grouped cards */}
                  {!isCollapsed && (
                    <div className="border-t border-zinc-800/60 p-5 pt-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                          <MediaCard
                            key={`${category.id}-${item.id}`}
                            item={item}
                            highlightedCategoryId={category.id}
                            onSelect={setActiveItem}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      )}

      {/* VIEW 2: FLAT CATALOG */}
      {viewMode === "catalog" && (
        <div>
          {filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-12 text-center">
              <p className="text-4xl" aria-hidden="true">
                🛡️
              </p>
              <h2 className="mt-3 text-lg font-semibold text-white">
                Ninguna obra cumple los criterios actuales
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Ajusta tu búsqueda o desactiva alguno de los filtros activos.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700 cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  onSelect={setActiveItem}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: EMOJI GLOSSARY */}
      {viewMode === "glossary" && (
        <EmojiGlossary
          catalog={catalog}
          onExploreCategory={handleExploreFromGlossary}
        />
      )}

      {/* Modals */}
      <MediaDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onDeleteCustom={handleDeleteCustom}
      />

      <AddMediaModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddItem}
      />
    </div>
  );
}
