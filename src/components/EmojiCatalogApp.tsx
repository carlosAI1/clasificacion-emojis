"use client";

import { useEffect, useMemo, useState } from "react";
import {
  EMOJI_CATEGORIES,
  EMOJI_CLUSTERS,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { INITIAL_MEDIA_CATALOG } from "@/data/mediaCatalog";
import {
  localizeCategoryDescription,
  localizeMediaItem,
} from "@/data/mediaTranslations";
import { EmojiGroupId, MediaItem, MediaType, Severity } from "@/types/content";
import { LOCALES, RATING_SYSTEMS, useI18n } from "@/lib/i18n";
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
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

type ViewMode = "grouped" | "catalog" | "glossary";
type EmojiFilterMode = "include" | "exclude";

const STORAGE_KEY = "senalemoji_custom_catalog_v1";

export function EmojiCatalogApp() {
  const { locale, setLocale, ratingSystem, setRatingSystem, t } = useI18n();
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
    "serie-young-justice"
  );
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
    () =>
      [...customItems, ...INITIAL_MEDIA_CATALOG].map((item) =>
        localizeMediaItem(item, locale)
      ),
    [customItems, locale]
  );

  const activeItemLocalized = useMemo(
    () => (activeItem ? localizeMediaItem(activeItem, locale) : null),
    [activeItem, locale]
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

  const activeFilterCount =
    (mediaFilter !== "todos" ? 1 : 0) +
    (searchQuery.trim() !== "" ? 1 : 0) +
    (minSeverity !== "todas" ? 1 : 0) +
    selectedEmojis.length;

  const minSeverityRank =
    minSeverity === "todas" ? 0 : SEVERITY_META[minSeverity].rank;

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
          const hasAny = selectedEmojis.some((id) => itemCats.has(id));
          if (!hasAny) return false;
        } else {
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

  const emojiGroups = useMemo(() => {
    const visibleCategories = EMOJI_CATEGORIES.filter((cat) => {
      if (selectedEmojis.length === 0) return true;
      if (emojiFilterMode === "include") {
        return selectedEmojis.includes(cat.id);
      }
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

  // Pre-compute category counts once per catalog/mediaFilter for faster mobile renders
  const countsByCategory = useMemo(() => {
    const counts = {} as Record<EmojiGroupId, number>;
    for (const item of catalog) {
      if (mediaFilter !== "todos" && item.type !== mediaFilter) continue;
      for (const w of item.warnings) {
        counts[w.categoryId] = (counts[w.categoryId] ?? 0) + 1;
      }
    }
    return counts;
  }, [catalog, mediaFilter]);

  const handleExploreFromGlossary = (categoryId: EmojiGroupId) => {
    setEmojiFilterMode("include");
    setSelectedEmojis([categoryId]);
    setViewMode("grouped");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full px-3 py-4 sm:px-6 sm:py-6 lg:px-8 xl:px-10">
      {/* Full-width responsive top bar */}
      <header className="mb-5 flex flex-col gap-3.5 border-b border-zinc-800/80 pb-4 sm:mb-6 sm:gap-4 sm:pb-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start justify-between gap-3 xl:block">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                {t.appTitle}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-200 sm:px-2.5 sm:text-[11px]">
                <Sparkles className="h-3 w-3 shrink-0" />
                {EMOJI_CATEGORIES.length} emojis · {t.headerBadgeSuffix}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {t.headerSubtitleStart}{" "}
              <span className="font-medium text-emerald-300">
                {t.safeModeHighlight}
              </span>{" "}
              {t.headerSubtitleEnd}
            </p>
          </div>

          {/* Mobile quick CTA */}
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors cursor-pointer sm:hidden"
          >
            <Plus className="h-4 w-4" />
            {t.addBtnShort}
          </button>
        </div>

        {/* Navigation tabs + language switcher + stats + desktop CTA */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 xl:justify-end">
          {/* Language & Rating System Switchers */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-0.5 text-[11px]"
            >
              {LOCALES.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setLocale(loc.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold transition-colors cursor-pointer ${
                    locale === loc.id
                      ? "bg-white/15 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span aria-hidden="true">{loc.flag}</span>
                  <span>{loc.label}</span>
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Rating system"
              className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-0.5 text-[11px]"
            >
              {RATING_SYSTEMS.map((sys) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setRatingSystem(sys.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold transition-colors cursor-pointer ${
                    ratingSystem === sys.id
                      ? "bg-amber-500/20 text-amber-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span aria-hidden="true">{sys.flag}</span>
                  <span>{sys.label}</span>
                </button>
              ))}
            </div>
          </div>

          <nav
            aria-label="Modos de visualización"
            className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-1 sm:inline-flex sm:w-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode("grouped")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:px-3 sm:py-1.5 ${
                viewMode === "grouped"
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t.tabByEmoji}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("catalog")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:px-3 sm:py-1.5 ${
                viewMode === "catalog"
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {t.tabCatalog} ({filteredItems.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("glossary")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:px-3 sm:py-1.5 ${
                viewMode === "glossary"
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t.tabGlossary}</span>
            </button>
          </nav>

          <div className="hidden items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-300 md:flex">
            <span>🎬 {countsByMedium.cine}</span>
            <span className="text-zinc-700">·</span>
            <span>📺 {countsByMedium.serie}</span>
            <span className="text-zinc-700">·</span>
            <span>📖 {countsByMedium.novela}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-2xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {t.addBtnFull}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet compact quick-filter bar (hidden on lg+ where sidebar is always visible) */}
      {viewMode !== "glossary" && (
        <div className="mb-4 flex items-center gap-2 lg:hidden">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((o) => !o)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              mobileFiltersOpen || activeFilterCount > 0
                ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                : "border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {t.filters}
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold leading-none text-zinc-950">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* Decentralized Asymmetric Layout: Left Sticky Filter Sidebar on lg+ / Collapsible on Mobile & Tablet */}
      <div
        className={
          viewMode === "glossary"
            ? "w-full"
            : "grid grid-cols-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)] lg:gap-6 items-start"
        }
      >
        {/* LEFT SIDEBAR: Always visible on lg+, collapsible drawer on phones & tablets */}
        {viewMode !== "glossary" && (
          <aside
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } lg:block space-y-4 rounded-3xl border border-zinc-800/90 bg-zinc-900/60 p-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300">
                <Filter className="h-3.5 w-3.5 text-amber-300" />
                {t.filters}
              </span>
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {t.clear}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label={t.lgClose}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 p-1 text-zinc-400 hover:text-white lg:hidden cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Search (hidden on < lg because quick-filter bar already shows it) */}
            <div className="relative hidden lg:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholderShort}
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/90 py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            {/* Responsive 2-col layout on tablets for Format + Severity */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {/* Medium */}
              <div>
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  {t.format}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["todos", "cine", "serie", "novela"] as const).map((m) => {
                    const active = mediaFilter === m;
                    const label =
                      m === "todos"
                        ? t.allFormats
                        : `${MEDIA_TYPE_META[m].emoji} ${t.mediaTypes[m].plural}`;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMediaFilter(m)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition-all cursor-pointer lg:py-1.5 ${
                          active
                            ? "border-amber-400/50 bg-amber-500/15 text-amber-100"
                            : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimum Severity */}
              <div>
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  {t.minIntensity}
                </p>
                <select
                  aria-label={t.minIntensity}
                  value={minSeverity}
                  onChange={(e) =>
                    setMinSeverity(e.target.value as Severity | "todas")
                  }
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-3 py-2 text-xs font-medium text-zinc-200 focus:border-amber-400/60 focus:outline-none cursor-pointer"
                >
                  <option value="todas">{t.allIntensities}</option>
                  <option value="moderado">
                    🟡 {t.severities.moderado.label} {t.intensityOrHigher}
                  </option>
                  <option value="intenso">
                    🟠 {t.severities.intenso.label} {t.intensityOrHigher}
                  </option>
                  <option value="extremo">🔴 {t.onlyExtreme}</option>
                </select>
              </div>
            </div>

            {/* Include vs Safe Mode */}
            <div className="border-t border-zinc-800/80 pt-3">
              <div className="mb-2.5 grid grid-cols-2 gap-1 rounded-xl border border-zinc-800 bg-zinc-950/90 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setEmojiFilterMode("include")}
                  className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 font-medium transition-colors cursor-pointer ${
                    emojiFilterMode === "include"
                      ? "bg-amber-500/20 text-amber-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <ShieldAlert className="h-3 w-3" />
                  {t.filterMode}
                </button>
                <button
                  type="button"
                  onClick={() => setEmojiFilterMode("exclude")}
                  className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 font-medium transition-colors cursor-pointer ${
                    emojiFilterMode === "exclude"
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" />
                  {t.avoidMode}
                </button>
              </div>

              <p className="mb-2 text-[11px] text-zinc-400">
                {emojiFilterMode === "include"
                  ? t.filterHintInclude
                  : t.filterHintExclude}
              </p>

              <div className="space-y-3">
                {EMOJI_CLUSTERS.map((cluster) => {
                  const clusterCats = EMOJI_CATEGORIES.filter(
                    (c) => c.clusterId === cluster.id
                  );
                  return (
                    <div key={cluster.id}>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                        {t.clusters[cluster.id].label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {clusterCats.map((cat) => {
                          const isSelected = selectedEmojis.includes(cat.id);
                          const count = countsByCategory[cat.id] ?? 0;

                          let buttonStyle =
                            "border-zinc-800 bg-zinc-950/75 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900";
                          if (isSelected && emojiFilterMode === "include") {
                            buttonStyle = `${cat.pillClasses} ring-1 ring-white/30 font-semibold`;
                          } else if (
                            isSelected &&
                            emojiFilterMode === "exclude"
                          ) {
                            buttonStyle =
                              "border-emerald-500/45 bg-emerald-500/15 text-emerald-200 line-through decoration-emerald-400/70";
                          }

                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => toggleEmoji(cat.id)}
                              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs transition-all cursor-pointer ${buttonStyle}`}
                            >
                              <span
                                className="text-sm leading-none"
                                aria-hidden="true"
                              >
                                {cat.emoji}
                              </span>
                              <span>{t.emojiShortLabels[cat.id]}</span>
                              <span className="rounded bg-black/30 px-1 py-0.5 text-[10px] text-zinc-400">
                                {count}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        )}

        {/* RIGHT WIDE CANVAS */}
        <div className="min-w-0">
          {/* Liquid Glass Single-Line Animated Rating Bar */}
          {featuredItem && (
            <LiquidGlassRatingBar
              item={featuredItem}
              catalog={catalog}
              onSelectItem={(selected) => setFeaturedItemId(selected.id)}
              variant="showcase"
            />
          )}

          {/* VIEW 1: GROUPED BY EMOJI */}
          {viewMode === "grouped" && (
            <div className="space-y-5">
              {emojiGroups.length === 0 ? (
                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-10">
                  <p className="text-3xl" aria-hidden="true">
                    🔍
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-white">
                    No hay obras que coincidan con estos filtros
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    Ajusta el formato, la intensidad mínima o los emojis en el
                    panel lateral.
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
                  const serieCount = items.filter(
                    (i) => i.type === "serie"
                  ).length;
                  const novelaCount = items.filter(
                    (i) => i.type === "novela"
                  ).length;

                  return (
                    <section
                      key={category.id}
                      className={`cv-auto overflow-hidden rounded-3xl border bg-linear-to-b ${category.cardBorderClasses} bg-zinc-950/40`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setCollapsedGroups((prev) => ({
                            ...prev,
                            [category.id]: !prev[category.id],
                          }))
                        }
                        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left transition-colors hover:bg-white/2 cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950/90 text-2xl shadow-inner"
                            aria-hidden="true"
                          >
                            {category.emoji}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-base font-bold text-white sm:text-lg">
                                {locale === "es"
                                  ? category.label
                                  : t.emojiShortLabels[category.id]}
                              </h2>
                              <span className="rounded-full border border-zinc-700/80 bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold text-zinc-200">
                                {items.length}{" "}
                                {items.length === 1
                                  ? t.workSingular
                                  : t.workPlural}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                              {localizeCategoryDescription(category, locale)}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <div className="hidden items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-1 text-xs text-zinc-300 sm:flex">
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

                      {!isCollapsed && (
                        <div className="border-t border-zinc-800/60 p-3.5 sm:p-5 pt-4">
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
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
                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-10">
                  <p className="text-3xl" aria-hidden="true">
                    🛡️
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-white">
                    Ninguna obra cumple los criterios actuales
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    Ajusta tu búsqueda o desactiva alguno de los filtros
                    activos.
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
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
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
        </div>
      </div>

      {/* Modals */}
      <MediaDetailModal
        item={activeItemLocalized}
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
