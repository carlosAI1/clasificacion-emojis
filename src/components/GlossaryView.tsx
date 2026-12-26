"use client";

/**
 * @file GlossaryView.tsx
 * @description Sección independiente de glosario detallado de emojis y burbujas de intensidad.
 * Organiza las 15 advertencias por categorías generales en modo desplegable (acordeón), permite
 * probar interactivamente los 4 colores de intensidad sobre cada advertencia, consultar ejemplos
 * por nivel y abrir un pop-up simplificado con las obras filtradas dentro del propio glosario.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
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
  INTENSITY_LEVELS,
  MEDIA_TYPES,
  WARNING_CATEGORIES,
  WARNING_GROUPS,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaWork,
  WarningGroupId,
  WarningId,
} from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";
import { SiteFooter } from "./SiteFooter";
import { CUSTOM_WORKS_EVENT } from "./SiteSettingsMenu";
import {
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Film,
  Search,
  ShieldCheck,
} from "lucide-react";

const GlossaryWorksModal = dynamic(
  () => import("./GlossaryWorksModal").then((m) => m.GlossaryWorksModal),
  { ssr: false }
);
const WorkDetailModal = dynamic(
  () => import("./WorkDetailModal").then((m) => m.WorkDetailModal),
  { ssr: false }
);

const STORAGE_KEY = "caremoji_custom_works_v1";
const LEGACY_STORAGE_KEY = "selloemoji_custom_works_v1";

const INITIAL_OPEN_GROUPS: Record<WarningGroupId, boolean> =
  WARNING_GROUPS.reduce(
    (acc, group) => {
      acc[group.id] = false;
      return acc;
    },
    {} as Record<WarningGroupId, boolean>
  );

const INDEXED_WARNINGS = WARNING_CATEGORIES.map((cat) => ({
  cat,
  haystack:
    `${cat.emoji} ${cat.label} ${cat.shortLabel} ${cat.description} ${cat.formatNotes} ${Object.values(cat.levelExamples).join(" ")}`.toLowerCase(),
}));

const BASE_WARNING_COUNTS: Partial<Record<WarningId, number>> = (() => {
  const counts: Partial<Record<WarningId, number>> = {};
  for (const work of INITIAL_CATALOG) {
    const seen = new Set<WarningId>();
    for (const w of work.warnings) seen.add(w.warningId);
    if (work.segments) {
      for (const seg of work.segments) {
        for (const w of seg.warnings) seen.add(w.warningId);
      }
    }
    for (const id of seen) {
      counts[id] = (counts[id] ?? 0) + 1;
    }
  }
  return counts;
})();

export function GlossaryView() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedGroup, setSelectedGroup] = useState<WarningGroupId | "all">(
    "all"
  );
  const [openGroups, setOpenGroups] =
    useState<Record<WarningGroupId, boolean>>(INITIAL_OPEN_GROUPS);
  const [customWorks, setCustomWorks] = useState<MediaWork[]>([]);
  const [worksModalWarningId, setWorksModalWarningId] =
    useState<WarningId | null>(null);
  const [selectedWork, setSelectedWork] = useState<MediaWork | null>(null);

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MediaWork[];
        if (Array.isArray(parsed)) setCustomWorks(parsed);
      }
    } catch {
      // Ignora errores de almacenamiento local
    }

    const handleCustomWorksEvent = (e: Event) => {
      const updated = (e as CustomEvent<MediaWork[]>).detail;
      if (Array.isArray(updated)) setCustomWorks(updated);
    };
    window.addEventListener(CUSTOM_WORKS_EVENT, handleCustomWorksEvent);
    return () =>
      window.removeEventListener(CUSTOM_WORKS_EVENT, handleCustomWorksEvent);
  }, []);

  const allWorks = useMemo(
    () => [...customWorks, ...INITIAL_CATALOG],
    [customWorks]
  );

  const workCountsByWarning = useMemo(() => {
    if (customWorks.length === 0) return BASE_WARNING_COUNTS;
    const counts: Partial<Record<WarningId, number>> = {
      ...BASE_WARNING_COUNTS,
    };
    for (const work of customWorks) {
      const seen = new Set<WarningId>();
      for (const w of work.warnings) seen.add(w.warningId);
      if (work.segments) {
        for (const seg of work.segments) {
          for (const w of seg.warnings) seen.add(w.warningId);
        }
      }
      for (const id of seen) {
        counts[id] = (counts[id] ?? 0) + 1;
      }
    }
    return counts;
  }, [customWorks]);
  const [previewLevels, setPreviewLevels] = useState<
    Partial<Record<WarningId, IntensityLevel>>
  >({
    violencia: 3,
    terror: 2,
    sexual: 3,
    desnudez: 2,
    picante: 2,
    lenguaje: 2,
    sustancias: 2,
    salud_mental: 3,
    abuso: 3,
    estimulos: 2,
    guerra: 3,
    muerte: 3,
    secuestro_esclavitud: 3,
    tortura: 3,
    bdsm: 2,
  });

  const filteredCategories = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return INDEXED_WARNINGS.filter(({ cat, haystack }) => {
      if (selectedGroup !== "all" && cat.group !== selectedGroup) return false;
      if (!q) return true;
      return haystack.includes(q);
    }).map(({ cat }) => cat);
  }, [deferredQuery, selectedGroup]);

  const groupedCategories = useMemo(
    () =>
      WARNING_GROUPS.map((group) => ({
        group,
        items: filteredCategories.filter((cat) => cat.group === group.id),
      })).filter((entry) => entry.items.length > 0),
    [filteredCategories]
  );

  const isSearching = deferredQuery.trim().length > 0;

  const allVisibleExpanded =
    groupedCategories.length > 0 &&
    groupedCategories.every(({ group }) => isSearching || openGroups[group.id]);

  const toggleGroup = (id: WarningGroupId) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAllGroups = () => {
    const nextState = !allVisibleExpanded;
    setOpenGroups((prev) => {
      const updated = { ...prev };
      for (const { group } of groupedCategories) {
        updated[group.id] = nextState;
      }
      return updated;
    });
  };

  const handleSelectGroup = (groupId: WarningGroupId | "all") => {
    setSelectedGroup(groupId);
    if (groupId !== "all") {
      setOpenGroups((prev) => ({ ...prev, [groupId]: true }));
    }
  };

  const setLevel = useCallback((id: WarningId, level: IntensityLevel) => {
    setPreviewLevels((prev) => ({ ...prev, [id]: level }));
  }, []);

  const cycleLevel = useCallback((id: WarningId) => {
    setPreviewLevels((prev) => {
      const current = prev[id] ?? 2;
      const next = (current < 4 ? current + 1 : 1) as IntensityLevel;
      return { ...prev, [id]: next };
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a10]">
      <main className="w-full px-4 py-8 sm:px-6 lg:px-10 xl:px-12 space-y-6">
        {/* Cabecera explicativa */}
        <section className="rounded-2xl border border-white/10 bg-[#0f131d] p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Glosario de emojis y niveles de intensidad
            </h1>
            <p className="text-sm leading-relaxed text-slate-400">
              Cada advertencia se compone de un <strong className="text-slate-200">emoji</strong>{" "}
              (el tema) y una <strong className="text-slate-200">burbuja de color</strong>{" "}
              (la intensidad de 1 a 4), aplicada de forma homogénea a{" "}
              {MEDIA_TYPES.map((m) => `${m.emoji} ${m.label}`).join(", ")}.
            </p>
          </div>

          {/* Escala de 4 colores */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INTENSITY_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4"
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold text-slate-950 ${lvl.barColor} ${lvl.bubbleBorder}`}
                >
                  {lvl.level}
                </span>
                <div>
                  <span className={`block text-sm font-bold ${lvl.badgeText}`}>
                    {lvl.dotEmoji} {lvl.label} (Nivel {lvl.level})
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {lvl.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Aviso sobre el Modo seguro */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-100">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
            <p className="leading-relaxed">
              <strong className="text-white">Cómo actúa el Modo seguro:</strong>{" "}
              cuando lo activas en el catálogo, se ocultan automáticamente todas
              las obras que alcancen intensidad{" "}
              <strong className="text-rose-200">Extrema (4/4)</strong> en
              cualquier categoría, las que tengan{" "}
              <strong className="text-orange-200">🔞 Sexual</strong>,{" "}
              <strong className="text-orange-200">🫣 Desnudez</strong>,{" "}
              <strong className="text-orange-200">🌶️ Picante</strong>,{" "}
              <strong className="text-orange-200">🪢 BDSM</strong> o{" "}
              <strong className="text-orange-200">⛓️ Cautiverio</strong> en nivel{" "}
              <strong className="text-white">Intenso o superior (≥ 3/4)</strong>,
              así como <strong className="text-amber-200">🔪 Tortura</strong> en
              nivel <strong className="text-white">Moderado o superior (≥ 2/4)</strong>.
            </p>
          </div>
        </section>

        {/* Buscador y filtro por categoría general */}
        <section className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar emoji, tema o ejemplo..."
              className="w-full rounded-xl border border-white/15 bg-[#0f131d] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-white/35 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectGroup("all")}
              className={[
                "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer",
                selectedGroup === "all"
                  ? "border-white bg-white text-slate-950 font-semibold"
                  : "border-white/10 bg-[#0f131d] text-slate-300 hover:border-white/25 hover:text-white",
              ].join(" ")}
            >
              Todas ({WARNING_CATEGORIES.length})
            </button>
            {WARNING_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => handleSelectGroup(group.id)}
                className={[
                  "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer",
                  selectedGroup === group.id
                    ? "border-white bg-white text-slate-950 font-semibold"
                    : "border-white/10 bg-[#0f131d] text-slate-300 hover:border-white/25 hover:text-white",
                ].join(" ")}
              >
                {group.label}
              </button>
            ))}

            {!isSearching && groupedCategories.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAllGroups}
                className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/4 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/8 hover:text-white cursor-pointer"
              >
                {allVisibleExpanded ? (
                  <>
                    <ChevronsDownUp className="h-3.5 w-3.5" />
                    <span>Contraer todas</span>
                  </>
                ) : (
                  <>
                    <ChevronsUpDown className="h-3.5 w-3.5" />
                    <span>Desplegar todas</span>
                  </>
                )}
              </button>
            )}
          </div>
        </section>

        {/* Tarjetas agrupadas por categoría general en modo desplegable */}
        {groupedCategories.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0f131d] p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-300">
              No se encontraron advertencias para &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedGroup("all");
              }}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10 cursor-pointer"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedCategories.map(({ group, items }) => {
              const isExpanded = isSearching || Boolean(openGroups[group.id]);
              return (
                <section
                  key={group.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f131d]/60 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`glossary-group-${group.id}`}
                    onClick={() => toggleGroup(group.id)}
                    disabled={isSearching}
                    className={[
                      "flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition",
                      isSearching
                        ? "cursor-default"
                        : "cursor-pointer hover:bg-white/3",
                    ].join(" ")}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h2 className="text-base sm:text-lg font-semibold text-white">
                        {group.label}
                      </h2>
                      <p className="text-xs text-slate-400">
                        {group.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-lg border border-white/10 bg-white/4 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                        {items.length}{" "}
                        {items.length === 1 ? "advertencia" : "advertencias"}
                      </span>

                      <span
                        className={[
                          "flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/4 text-slate-300 transition-transform duration-200",
                          isExpanded ? "rotate-180" : "rotate-0",
                        ].join(" ")}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div
                      id={`glossary-group-${group.id}`}
                      className="border-t border-white/10 p-4 sm:p-5"
                    >
                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
                        {items.map((cat) => {
                          const currentLevel = previewLevels[cat.id] ?? 2;
                          return (
                            <article
                              key={cat.id}
                              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f131d] p-5 sm:p-6"
                            >
                              <div>
                                {/* Cabecera de la categoría con burbuja interactiva */}
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                  <div className="flex items-center gap-4">
                                    <EmojiBubble
                                      warningId={cat.id}
                                      intensity={currentLevel}
                                      size="lg"
                                      showTooltip={false}
                                      onClick={() => cycleLevel(cat.id)}
                                    />
                                    <div>
                                      <h3 className="text-base font-bold text-white">
                                        {cat.label}
                                      </h3>
                                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                                        {cat.description}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Selector de nivel de prueba */}
                                  <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 p-1">
                                    {INTENSITY_LEVELS.map((lvl) => {
                                      const active = currentLevel === lvl.level;
                                      return (
                                        <button
                                          key={lvl.level}
                                          type="button"
                                          onClick={() =>
                                            setLevel(cat.id, lvl.level)
                                          }
                                          title={`Probar nivel ${lvl.label}`}
                                          className={[
                                            "flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition cursor-pointer",
                                            active
                                              ? "bg-white/15 text-white"
                                              : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                                          ].join(" ")}
                                        >
                                          <span
                                            className={`h-2 w-2 rounded-full ${lvl.barColor}`}
                                          />
                                          <span>{lvl.level}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>

                                {/* Desglose detallado de los 4 niveles */}
                                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  {INTENSITY_LEVELS.map((lvl) => {
                                    const highlighted =
                                      currentLevel === lvl.level;
                                    return (
                                      <button
                                        key={lvl.level}
                                        type="button"
                                        onClick={() =>
                                          setLevel(cat.id, lvl.level)
                                        }
                                        className={[
                                          "rounded-xl border p-3 text-left transition cursor-pointer",
                                          highlighted
                                            ? `${lvl.badgeBg} ring-1 ${lvl.ringColor}`
                                            : "border-white/5 bg-black/25 hover:border-white/15",
                                        ].join(" ")}
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span
                                            className={`text-[11px] font-bold ${lvl.badgeText}`}
                                          >
                                            {lvl.dotEmoji} {lvl.label} (
                                            {lvl.level}/4)
                                          </span>
                                        </div>
                                        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                                          {cat.levelExamples[lvl.level]}
                                        </p>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Nota por formatos y enlace directo al catálogo */}
                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                                <p className="flex-1 text-[11px] leading-snug text-slate-400">
                                  <strong className="text-slate-300">
                                    En formatos:
                                  </strong>{" "}
                                  {cat.formatNotes}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => setWorksModalWarningId(cat.id)}
                                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/4 px-3 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/8 hover:text-white cursor-pointer"
                                >
                                  <Film className="h-3.5 w-3.5 text-indigo-300" />
                                  <span>
                                    Ver obras ({workCountsByWarning[cat.id] ?? 0})
                                  </span>
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter sectionLabel="Glosario de advertencias por emoji" />

      {worksModalWarningId && (
        <GlossaryWorksModal
          warningId={worksModalWarningId}
          works={allWorks}
          disableEscape={Boolean(selectedWork)}
          onClose={() => setWorksModalWarningId(null)}
          onSelectWork={setSelectedWork}
        />
      )}

      {selectedWork && (
        <WorkDetailModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </div>
  );
}
