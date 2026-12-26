"use client";

/**
 * @file SimulatorView.tsx
 * @description Sección interactiva y responsive del Simulador (`/simulador`) de CareMoji con
 * desplegable de estilos (Liquid Glass, Línea Gráfica RTVE y Línea Gráfica Atresmedia),
 * selector de canales oficiales, animaciones naturales de aparición, sonidos sintetizados
 * vinculados a la edad vía Web Audio API, botón de repetición, desplegable de obras en
 * Modo Obras y Modo Personalizado con bloqueo automático según la normativa española.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  AGE_RATINGS,
  AGE_RATING_MAP,
  AgeRatingId,
  clampWarningsToAge,
  getMinAgeForWarning,
  resolveAgeRatingId,
} from "@/data/ageRules";
import {
  ATRESMEDIA_CHANNELS,
  AtresmediaChannelId,
} from "@/data/atresmediaChannels";
import { INITIAL_CATALOG } from "@/data/catalog";
import { RTVE_CHANNELS, RtveChannelId } from "@/data/rtveChannels";
import {
  INTENSITY_LEVELS,
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  WARNING_CATEGORIES,
  WARNING_GROUPS,
  WARNING_MAP,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaWork,
  WarningEntry,
  WarningId,
} from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { AtresmediaGraphicBar } from "./AtresmediaGraphicBar";
import { LiquidGlassBar } from "./LiquidGlassBar";
import { RtveGraphicBar } from "./RtveGraphicBar";
import { SiteFooter } from "./SiteFooter";
import { CUSTOM_WORKS_EVENT } from "./SiteSettingsMenu";
import { playAgeSound } from "@/lib/ageSounds";
import {
  ArrowRightLeft,
  Check,
  ChevronDown,
  Copy,
  Film,
  Lock,
  RotateCcw,
  RotateCw,
  Search,
  Sliders,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from "lucide-react";

const STORAGE_KEY = "caremoji_custom_works_v1";
const LEGACY_STORAGE_KEY = "selloemoji_custom_works_v1";

type SimulatorMode = "obras" | "personalizado";

type GraphicLine = "liquid-glass" | "rtve" | "atresmedia";

type BackdropId = "cinema" | "neon" | "emerald" | "work";

interface BackdropOption {
  id: BackdropId;
  label: string;
  className: string;
}

const BACKDROPS: BackdropOption[] = [
  {
    id: "cinema",
    label: "Cine oscuro",
    className:
      "bg-[radial-gradient(circle_at_20%_25%,rgba(99,102,241,0.22),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(244,63,94,0.18),transparent_52%),linear-gradient(135deg,#070b18_0%,#111827_55%,#090d1a_100%)]",
  },
  {
    id: "neon",
    label: "Neón",
    className:
      "bg-[radial-gradient(circle_at_15%_30%,rgba(236,72,153,0.24),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(245,158,11,0.2),transparent_50%),radial-gradient(circle_at_85%_25%,rgba(6,182,212,0.24),transparent_48%),linear-gradient(135deg,#120824_0%,#0f172a_100%)]",
  },
  {
    id: "emerald",
    label: "Bosque",
    className:
      "bg-[radial-gradient(circle_at_22%_30%,rgba(16,185,129,0.24),transparent_48%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.2),transparent_50%),linear-gradient(135deg,#041a17_0%,#082032_100%)]",
  },
  {
    id: "work",
    label: "Tono obra",
    className: "",
  },
];

const DEFAULT_CUSTOM_AGE: AgeRatingId = "12";
const DEFAULT_CUSTOM_WARNINGS: WarningEntry[] = [
  { warningId: "violencia", intensity: 2 },
  { warningId: "terror", intensity: 2 },
  { warningId: "salud_mental", intensity: 1 },
  { warningId: "picante", intensity: 1 },
];

const GROUPED_WARNING_CATEGORIES = WARNING_GROUPS.map((group) => ({
  group,
  items: WARNING_CATEGORIES.filter((c) => c.group === group.id),
}));

export function SimulatorView() {
  const [mode, setMode] = useState<SimulatorMode>("obras");
  const [graphicLine, setGraphicLine] = useState<GraphicLine>("liquid-glass");
  const [rtveChannel, setRtveChannel] = useState<RtveChannelId>("la1");
  const [atresmediaChannel, setAtresmediaChannel] =
    useState<AtresmediaChannelId>("antena3");
  const [backdrop, setBackdrop] = useState<BackdropId>("cinema");
  const [showLevelBadges, setShowLevelBadges] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [hideRotateNotice, setHideRotateNotice] = useState(false);

  const triggerAgeSound = (ageId: AgeRatingId) => {
    if (soundEnabled) {
      playAgeSound(ageId);
    }
  };

  // Catálogo (incluye obras propias guardadas en localStorage)
  const [customWorks, setCustomWorks] = useState<MediaWork[]>([]);
  const [workSearch, setWorkSearch] = useState("");
  const deferredWorkSearch = useDeferredValue(workSearch);
  const [selectedWorkId, setSelectedWorkId] = useState<string>(
    "series-young-justice"
  );
  const [segmentIndex, setSegmentIndex] = useState<number>(0);
  const [isWorksDropdownOpen, setIsWorksDropdownOpen] = useState(false);
  const worksDropdownRef = useRef<HTMLDivElement | null>(null);

  // Estado del Modo Personalizado (con bloqueo por edad)
  const [customAge, setCustomAge] = useState<AgeRatingId>(DEFAULT_CUSTOM_AGE);
  const [customWarnings, setCustomWarnings] = useState<WarningEntry[]>(
    DEFAULT_CUSTOM_WARNINGS
  );
  const [lockNotice, setLockNotice] = useState<string | null>(null);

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

  // Cierra el desplegable de obras al hacer clic fuera o pulsar Escape
  useEffect(() => {
    if (!isWorksDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        worksDropdownRef.current &&
        !worksDropdownRef.current.contains(e.target as Node)
      ) {
        setIsWorksDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsWorksDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isWorksDropdownOpen]);

  const allWorks = useMemo(
    () => [...customWorks, ...INITIAL_CATALOG],
    [customWorks]
  );

  // Precalcula texto de búsqueda y edad resuelta una sola vez por obra
  const indexedWorks = useMemo(
    () =>
      allWorks.map((work) => ({
        work,
        searchText: `${work.title} ${work.creator} ${work.studio ?? ""} ${
          work.genre
        } ${work.ageGuidance} ${work.year}`.toLowerCase(),
        resolvedAgeId: resolveAgeRatingId(work.ageGuidance),
      })),
    [allWorks]
  );

  const selectedWork = useMemo(
    () =>
      allWorks.find((w) => w.id === selectedWorkId) ??
      allWorks[0] ??
      INITIAL_CATALOG[0],
    [allWorks, selectedWorkId]
  );

  const filteredWorks = useMemo(() => {
    const q = deferredWorkSearch.trim().toLowerCase();
    if (!q) return indexedWorks;
    return indexedWorks.filter((item) => item.searchText.includes(q));
  }, [indexedWorks, deferredWorkSearch]);

  const handleSelectWork = (work: MediaWork) => {
    setSelectedWorkId(work.id);
    setSegmentIndex(0);
    setIsWorksDropdownOpen(false);
    const nextAge = resolveAgeRatingId(
      work.segments?.[0]?.ageGuidance ?? work.ageGuidance
    );
    triggerAgeSound(nextAge);
  };

  // Datos activos de la obra (respetando el segmento si tiene cambio de tono)
  const activeSegment =
    selectedWork.segments && selectedWork.segments.length > 0
      ? selectedWork.segments[segmentIndex] ?? selectedWork.segments[0]
      : null;

  const workAgeId = resolveAgeRatingId(
    activeSegment?.ageGuidance ?? selectedWork.ageGuidance
  );
  const workWarnings = activeSegment
    ? activeSegment.warnings
    : selectedWork.warnings;

  // Datos que finalmente alimentan la barra Liquid Glass
  const activeAgeId = mode === "obras" ? workAgeId : customAge;
  const activeWarnings = mode === "obras" ? workWarnings : customWarnings;
  const activeAgeConfig = AGE_RATING_MAP[activeAgeId];

  // Cambio de edad en modo Personalizado: bloquea advertencias e intensidades incompatibles
  const handleCustomAgeChange = (nextAge: AgeRatingId) => {
    setCustomAge(nextAge);
    triggerAgeSound(nextAge);
    const { warnings: clamped, removedCount, clampedCount } =
      clampWarningsToAge(customWarnings, nextAge);
    setCustomWarnings(clamped);

    if (removedCount > 0 || clampedCount > 0) {
      const parts: string[] = [];
      if (removedCount > 0) {
        parts.push(
          `${removedCount} ${
            removedCount === 1
              ? "advertencia bloqueada"
              : "advertencias bloqueadas"
          }`
        );
      }
      if (clampedCount > 0) {
        parts.push(
          `${clampedCount} ${
            clampedCount === 1 ? "intensidad reducida" : "intensidades reducidas"
          }`
        );
      }
      setLockNotice(
        `Bloqueo de edad (${nextAge}) aplicado: ${parts.join(" y ")} para respetar el límite.`
      );
    } else {
      setLockNotice(null);
    }
  };

  // Activar/desactivar advertencia en modo Personalizado (respetando bloqueo por edad)
  const handleToggleCustomWarning = (warningId: WarningId) => {
    const maxAllowed = AGE_RATING_MAP[customAge].maxByWarning[warningId];
    if (maxAllowed === 0) return;

    setLockNotice(null);
    setCustomWarnings((prev) => {
      const exists = prev.some((w) => w.warningId === warningId);
      if (exists) {
        return prev.filter((w) => w.warningId !== warningId);
      }
      const initialLevel = Math.min(2, maxAllowed) as IntensityLevel;
      return [...prev, { warningId, intensity: initialLevel }];
    });
  };

  // Cambiar intensidad de una advertencia en modo Personalizado (bloqueado al máximo de la edad)
  const handleSetCustomIntensity = (
    warningId: WarningId,
    level: IntensityLevel
  ) => {
    const maxAllowed = AGE_RATING_MAP[customAge].maxByWarning[warningId];
    if (maxAllowed === 0 || level > maxAllowed) return;

    setLockNotice(null);
    setCustomWarnings((prev) => {
      const exists = prev.some((w) => w.warningId === warningId);
      if (exists) {
        return prev.map((w) =>
          w.warningId === warningId ? { ...w, intensity: level } : w
        );
      }
      return [...prev, { warningId, intensity: level }];
    });
  };

  // Cargar la obra actual en el modo Personalizado aplicando el bloqueo de su edad
  const handleForkWorkToCustom = () => {
    const targetAge = workAgeId;
    const { warnings: clamped, removedCount, clampedCount } =
      clampWarningsToAge(workWarnings, targetAge);
    setCustomAge(targetAge);
    setCustomWarnings(clamped);
    setIsWorksDropdownOpen(false);
    setMode("personalizado");
    if (removedCount > 0 || clampedCount > 0) {
      setLockNotice(
        `Obra cargada en modo Personalizado (${targetAge}): se ajustaron advertencias al tope de esa edad.`
      );
    } else {
      setLockNotice(null);
    }
  };

  // Rellenar con todas las advertencias permitidas al máximo nivel de la edad actual
  const handleFillMaxForAge = () => {
    const rules = AGE_RATING_MAP[customAge].maxByWarning;
    const filled: WarningEntry[] = [];
    for (const cat of WARNING_CATEGORIES) {
      const maxAllowed = rules[cat.id];
      if (maxAllowed > 0) {
        filled.push({
          warningId: cat.id,
          intensity: maxAllowed as IntensityLevel,
        });
      }
    }
    setCustomWarnings(filled);
    setLockNotice(null);
  };

  // Resumen de desbloqueos para la edad seleccionada en modo Personalizado
  const customAgeStats = useMemo(() => {
    const rules = AGE_RATING_MAP[customAge].maxByWarning;
    let unlocked = 0;
    let maxGlobal = 0;
    for (const cat of WARNING_CATEGORIES) {
      const val = rules[cat.id];
      if (val > 0) unlocked += 1;
      if (val > maxGlobal) maxGlobal = val;
    }
    return {
      unlocked,
      locked: WARNING_CATEGORIES.length - unlocked,
      maxGlobal,
    };
  }, [customAge]);

  const handleCopySummary = async () => {
    const sorted = [...activeWarnings].sort(
      (a, b) => b.intensity - a.intensity
    );
    const bubblesText =
      sorted.length > 0
        ? sorted
            .map((w) => {
              const cat = WARNING_MAP[w.warningId];
              const lvl = INTENSITY_MAP[w.intensity];
              return `${lvl.dotEmoji}${cat.emoji} ${cat.shortLabel} (${w.intensity}/4)`;
            })
            .join(" · ")
        : "🌿 Sin advertencias destacadas";

    const header =
      mode === "obras"
        ? `[${activeAgeId}] ${selectedWork.title}${
            activeSegment ? ` (${activeSegment.label})` : ""
          }`
        : `[${activeAgeId}] Barra personalizada CareMoji`;

    try {
      await navigator.clipboard.writeText(`${header}\n${bubblesText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignora error de portapapeles si no está disponible
    }
  };

  const activeBackdropObj =
    BACKDROPS.find((b) => b.id === backdrop) ?? BACKDROPS[0];

  const stageBgClass =
    backdrop === "work"
      ? `bg-linear-to-br ${selectedWork.accentGradient}`
      : activeBackdropObj.className;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a10]">
      <main className="w-full px-3 py-6 sm:px-6 lg:px-10 xl:px-12 sm:py-8 space-y-6">
        {/* Aviso en móvil vertical recomendando girar el dispositivo a horizontal */}
        {!hideRotateNotice && (
          <div className="hidden portrait:flex sm:hidden items-center justify-between gap-3 rounded-2xl border border-indigo-400/30 bg-indigo-500/12 px-3.5 py-2.5 text-xs text-indigo-100">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/20 text-indigo-300">
                <RotateCw className="h-4 w-4" />
              </span>
              <p className="leading-snug">
                <strong className="font-semibold text-white">
                  Mejor en horizontal:
                </strong>{" "}
                gira el móvil para previsualizar la barra broadcast al completo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHideRotateNotice(true)}
              aria-label="Ocultar aviso de rotación"
              className="shrink-0 rounded-full p-1 text-indigo-200/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Barra superior de modo y desplegable de obras */}
        <div className="relative z-30 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Simulador de barras
            </h1>
            <p className="text-xs text-slate-400">
              {mode === "obras"
                ? "Previsualiza obras del catálogo en Liquid Glass, Línea RTVE o Línea Atresmedia."
                : "Personaliza advertencias con bloqueo automático según la edad española."}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {/* Desplegable simplificado de obras al lado de Modo Obras */}
            {mode === "obras" && (
              <div ref={worksDropdownRef} className="relative w-full sm:w-auto">
                <button
                  type="button"
                  aria-expanded={isWorksDropdownOpen}
                  aria-haspopup="listbox"
                  onClick={() => setIsWorksDropdownOpen((open) => !open)}
                  className={[
                    "flex w-full sm:w-64 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition cursor-pointer",
                    isWorksDropdownOpen
                      ? "border-white/35 bg-[#151a27] text-white"
                      : "border-white/15 bg-[#0f131d] text-slate-100 hover:border-white/30",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <AgeBadge ageGuidance={selectedWork.ageGuidance} size="xs" />
                    <span className="truncate text-xs font-semibold">
                      {selectedWork.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={[
                      "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                      isWorksDropdownOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                {isWorksDropdownOpen && (
                  <div
                    role="listbox"
                    aria-label="Selector de obras"
                    className="animate-modal-pop absolute left-0 sm:right-0 sm:left-auto top-full z-50 mt-2 w-full sm:w-80 rounded-2xl border border-white/15 bg-[#0d1018]/98 p-2.5 shadow-2xl space-y-2"
                  >
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={workSearch}
                        onChange={(e) => setWorkSearch(e.target.value)}
                        placeholder="Buscar obra..."
                        className="w-full rounded-xl border border-white/10 bg-black/40 py-1.5 pl-8 pr-2.5 text-xs text-white placeholder:text-slate-500 focus:border-white/35 focus:outline-none"
                      />
                    </div>

                    <div className="max-h-64 overflow-y-auto pr-0.5 space-y-1">
                      {filteredWorks.length > 0 ? (
                        filteredWorks.map(({ work }) => {
                          const isSelected = work.id === selectedWork.id;
                          const media = MEDIA_TYPE_MAP[work.mediaType];

                          return (
                            <button
                              key={work.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => handleSelectWork(work)}
                              className={[
                                "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition cursor-pointer",
                                isSelected
                                  ? "bg-white/12 text-white"
                                  : "text-slate-300 hover:bg-white/6 hover:text-white",
                              ].join(" ")}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <AgeBadge
                                  ageGuidance={work.ageGuidance}
                                  size="xs"
                                  className="shrink-0"
                                />
                                <span className="truncate text-xs font-medium">
                                  {work.title}
                                </span>
                              </span>
                              <span className="shrink-0 text-xs opacity-75">
                                {media.emoji}
                              </span>
                            </button>
                          );
                        })
                      ) : (
                        <p className="py-4 text-center text-xs text-slate-400">
                          Sin resultados
                        </p>
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-2">
                      <button
                        type="button"
                        onClick={handleForkWorkToCustom}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        <Wand2 className="h-3 w-3" />
                        <span>Editar en Personalizado</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Selector de modo: Obras vs Personalizado */}
            <div className="grid grid-cols-2 sm:inline-flex items-center rounded-xl border border-white/15 bg-[#0f131d] p-1">
              <button
                type="button"
                onClick={() => setMode("obras")}
                className={[
                  "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                  mode === "obras"
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                <Film className="h-3.5 w-3.5" />
                <span>Obras</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsWorksDropdownOpen(false);
                  setMode("personalizado");
                }}
                className={[
                  "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                  mode === "personalizado"
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                <Sliders className="h-3.5 w-3.5" />
                <span>Personalizado</span>
              </button>
            </div>
          </div>
        </div>

        {/* Escenario interactivo */}
        <section
          className={[
            "keep-dark relative z-10 overflow-visible rounded-2xl border border-white/15 p-4 sm:p-8 lg:p-10 shadow-xl transition-colors duration-300",
            stageBgClass,
          ].join(" ")}
        >
          <div className="relative z-10 flex flex-col items-center space-y-5 sm:space-y-6">
            {/* Encabezado contextual */}
            <div className="text-center space-y-1 max-w-2xl px-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {mode === "obras"
                  ? selectedWork.title
                  : `Clasificación ${activeAgeConfig.label} · ${activeAgeConfig.title}`}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300">
                {mode === "obras" ? (
                  <>
                    {MEDIA_TYPE_MAP[selectedWork.mediaType].emoji}{" "}
                    {MEDIA_TYPE_MAP[selectedWork.mediaType].singularLabel} ·{" "}
                    {selectedWork.creator} · {selectedWork.year}
                    {activeSegment ? ` · ${activeSegment.label}` : ""}
                  </>
                ) : (
                  activeAgeConfig.description
                )}
              </p>
            </div>

            {/* Selector de etapas si la obra tiene cambio de tono (en Modo Obras) */}
            {mode === "obras" &&
              selectedWork.segments &&
              selectedWork.segments.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/20 bg-black/45 p-1.5">
                  <span className="inline-flex items-center gap-1 px-2 text-[11px] font-semibold text-amber-200">
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    Cambio de tono:
                  </span>
                  {selectedWork.segments.map((seg, idx) => {
                    const isSelected = idx === segmentIndex;
                    const segAge = resolveAgeRatingId(
                      seg.ageGuidance ?? selectedWork.ageGuidance
                    );
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => {
                          setSegmentIndex(idx);
                          triggerAgeSound(segAge);
                        }}
                        className={[
                          "inline-flex items-center gap-2 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                          isSelected
                            ? "bg-white/20 text-white shadow-sm ring-1 ring-white/30"
                            : "text-slate-300 hover:bg-white/10 hover:text-white",
                        ].join(" ")}
                      >
                        <span
                          className="font-quicksand inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                          style={{
                            backgroundColor: AGE_RATING_MAP[segAge].accentHex,
                          }}
                        >
                          {segAge}
                        </span>
                        <span>{seg.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

            {/* BARRA ACTIVA (Liquid Glass, Línea Gráfica RTVE o Línea Gráfica Atresmedia) */}
            <div className="relative z-20 py-4 sm:py-6 flex min-h-24 sm:min-h-28 w-full items-center justify-center">
              {graphicLine === "liquid-glass" ? (
                <LiquidGlassBar
                  key={`glass-${mode === "obras" ? `${selectedWork.id}-${segmentIndex}` : `custom-${customAge}`}-${replayCount}`}
                  ageId={activeAgeId}
                  warnings={activeWarnings}
                  size="sm"
                  showLevelBadges={showLevelBadges}
                />
              ) : graphicLine === "rtve" ? (
                <RtveGraphicBar
                  key={`rtve-${rtveChannel}-${mode === "obras" ? `${selectedWork.id}-${segmentIndex}` : `custom-${customAge}`}-${replayCount}`}
                  ageId={activeAgeId}
                  warnings={activeWarnings}
                  channelId={rtveChannel}
                  showLevelBadges={showLevelBadges}
                />
              ) : (
                <AtresmediaGraphicBar
                  key={`atresmedia-${atresmediaChannel}-${mode === "obras" ? `${selectedWork.id}-${segmentIndex}` : `custom-${customAge}`}-${replayCount}`}
                  ageId={activeAgeId}
                  warnings={activeWarnings}
                  channelId={atresmediaChannel}
                  showLevelBadges={showLevelBadges}
                />
              )}
            </div>

            {/* Selector desplegable de línea gráfica y canales broadcast */}
            <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-white/15 bg-black/50 px-3.5 py-3 text-slate-200">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                {/* Desplegable simple de estilos */}
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="simulator-graphic-line"
                    className="text-[11px] font-semibold opacity-75"
                  >
                    Estilo:
                  </label>
                  <div className="relative inline-flex items-center">
                    <select
                      id="simulator-graphic-line"
                      value={graphicLine}
                      onChange={(e) => {
                        setGraphicLine(e.target.value as GraphicLine);
                        triggerAgeSound(activeAgeId);
                      }}
                      className="appearance-none rounded-lg border border-white/20 bg-slate-950/90 py-1.5 pl-3 pr-8 text-[11px] font-semibold text-white transition hover:border-white/35 focus:border-indigo-400 focus:outline-none cursor-pointer"
                    >
                      <option value="liquid-glass" className="bg-slate-950 text-white">
                        Liquid Glass
                      </option>
                      <option value="rtve" className="bg-slate-950 text-white">
                        Línea RTVE
                      </option>
                      <option value="atresmedia" className="bg-slate-950 text-white">
                        Línea Atresmedia
                      </option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-300" />
                  </div>
                </div>

                {/* Canales RTVE (solo visibles en estilo Línea RTVE) */}
                {graphicLine === "rtve" && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-0.5 text-[11px] font-semibold opacity-75">
                      Canal:
                    </span>
                    {RTVE_CHANNELS.map((ch) => {
                      const isActive = rtveChannel === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          aria-label={ch.name}
                          aria-pressed={isActive}
                          title={ch.name}
                          onClick={() => {
                            setRtveChannel(ch.id);
                            triggerAgeSound(activeAgeId);
                          }}
                          style={
                            isActive
                              ? {
                                  borderColor: ch.primaryHex,
                                  boxShadow: `0 0 0 1px ${ch.primaryHex}66`,
                                }
                              : undefined
                          }
                          className={[
                            "inline-flex h-8 items-center justify-center rounded-lg border px-2.5 transition cursor-pointer",
                            isActive
                              ? "bg-slate-950/90"
                              : "border-white/10 bg-white/5 opacity-80 hover:border-white/25 hover:bg-white/10 hover:opacity-100",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden="true"
                            className={`block ${ch.selectorSizeClass}`}
                            style={{
                              backgroundColor: ch.primaryHex,
                              WebkitMaskImage: `url(${ch.logoSrc})`,
                              maskImage: `url(${ch.logoSrc})`,
                              WebkitMaskRepeat: "no-repeat",
                              maskRepeat: "no-repeat",
                              WebkitMaskPosition: "center",
                              maskPosition: "center",
                              WebkitMaskSize: "contain",
                              maskSize: "contain",
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Canales Atresmedia (solo visibles en estilo Línea Atresmedia) */}
                {graphicLine === "atresmedia" && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-0.5 text-[11px] font-semibold opacity-75">
                      Canal:
                    </span>
                    {ATRESMEDIA_CHANNELS.map((ch) => {
                      const isActive = atresmediaChannel === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          aria-label={ch.name}
                          aria-pressed={isActive}
                          title={ch.name}
                          onClick={() => {
                            setAtresmediaChannel(ch.id);
                            triggerAgeSound(activeAgeId);
                          }}
                          style={
                            isActive
                              ? {
                                  borderColor: ch.primaryHex,
                                  boxShadow: `0 0 0 1px ${ch.primaryHex}66`,
                                }
                              : undefined
                          }
                          className={[
                            "inline-flex h-8 items-center justify-center rounded-lg border px-2.5 transition cursor-pointer",
                            isActive
                              ? "bg-slate-950/90"
                              : "border-white/10 bg-white/5 opacity-80 hover:border-white/25 hover:bg-white/10 hover:opacity-100",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden="true"
                            className={`block ${ch.selectorSizeClass}`}
                            style={{
                              backgroundColor: ch.primaryHex,
                              WebkitMaskImage: `url(${ch.logoSrc})`,
                              maskImage: `url(${ch.logoSrc})`,
                              WebkitMaskRepeat: "no-repeat",
                              maskRepeat: "no-repeat",
                              WebkitMaskPosition: "center",
                              maskPosition: "center",
                              WebkitMaskSize: "contain",
                              maskSize: "contain",
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Segunda fila: Fondo + Niveles + Copiar */}
              <div className="flex flex-col gap-2.5 border-t border-white/10 pt-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                {/* Selector de fondo */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-0.5 text-[11px] font-semibold opacity-75">
                    Fondo:
                  </span>
                  {BACKDROPS.map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setBackdrop(bg.id)}
                      className={[
                        "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                        backdrop === bg.id
                          ? "bg-white/20 text-white ring-1 ring-white/35"
                          : "hover:bg-white/10 text-slate-300",
                      ].join(" ")}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>

                {/* Niveles, sonido, repetir entrada y copiar */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !soundEnabled;
                      setSoundEnabled(next);
                      if (next) playAgeSound(activeAgeId);
                    }}
                    aria-pressed={soundEnabled}
                    title={
                      soundEnabled
                        ? "Silenciar sonidos vinculados a la edad"
                        : "Activar sonidos vinculados a la edad"
                    }
                    className={[
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                      soundEnabled
                        ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-100"
                        : "border-white/15 bg-white/5 text-slate-400 hover:text-slate-200",
                    ].join(" ")}
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-3 w-3 text-emerald-300" />
                    ) : (
                      <VolumeX className="h-3 w-3" />
                    )}
                    <span>Sonido {soundEnabled ? "ON" : "OFF"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReplayCount((c) => c + 1);
                      triggerAgeSound(activeAgeId);
                    }}
                    title="Repetir animación de aparición y sonido de edad"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Repetir</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowLevelBadges((v) => !v)}
                    className={[
                      "rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                      showLevelBadges
                        ? "border-indigo-400/50 bg-indigo-500/25 text-white"
                        : "border-white/15 bg-white/5 text-slate-300",
                    ].join(" ")}
                  >
                    Niveles {showLevelBadges ? "ON" : "OFF"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PANEL MODO PERSONALIZADO ==================== */}
        {mode === "personalizado" && (
          <section className="animate-fade-in-up relative z-0 space-y-5 sm:space-y-6">
            {/* Paso 1: Selector de edad con círculos en Quicksand */}
            <div className="rounded-3xl border border-white/10 bg-slate-900/65 p-4 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    1. Elige la clasificación por edad
                  </h2>
                  <p className="text-xs text-slate-400">
                    La edad seleccionada bloquea automáticamente las advertencias
                    no permitidas y limita la intensidad máxima disponible.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-200">
                    <Unlock className="h-3 w-3" />
                    {customAgeStats.unlocked}/{WARNING_CATEGORIES.length} desbloqueadas
                  </span>
                  {customAgeStats.locked > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-1 font-semibold text-rose-200">
                      <Lock className="h-3 w-3" />
                      {customAgeStats.locked} bloqueadas
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
                {AGE_RATINGS.map((age) => {
                  const isSelected = customAge === age.id;
                  return (
                    <button
                      key={age.id}
                      type="button"
                      onClick={() => handleCustomAgeChange(age.id)}
                      className={[
                        "group flex flex-col items-center gap-1.5 sm:gap-2 rounded-2xl border p-2 sm:p-3 transition-all duration-200 cursor-pointer",
                        isSelected
                          ? "border-white/45 bg-white/12 shadow-lg -translate-y-0.5"
                          : "border-white/10 bg-slate-950/60 hover:border-white/25 hover:bg-slate-900",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "keep-dark font-quicksand flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 text-xl sm:text-2xl font-bold transition-transform duration-200 group-hover:scale-110 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
                          age.circleBg,
                          age.circleBorder,
                          age.circleGlow,
                          age.textColor,
                        ].join(" ")}
                      >
                        {age.label}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 text-center leading-tight">
                        {age.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {lockNotice && (
                <div className="animate-fade-in flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-500/15 px-4 py-2.5 text-xs font-medium text-amber-100">
                  <Lock className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>{lockNotice}</span>
                </div>
              )}
            </div>

            {/* Paso 2: Advertencias e intensidades bloqueadas a la edad */}
            <div className="rounded-3xl border border-white/10 bg-slate-900/65 p-4 sm:p-6 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    2. Configura las advertencias permitidas para{" "}
                    <span className="font-quicksand text-cyan-300">
                      {customAge}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    Las categorías o niveles marcados con candado están
                    bloqueados para esta clasificación de edad.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFillMaxForAge}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Tope máximo ({customAge})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomWarnings([]);
                      setLockNotice(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Limpiar</span>
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {GROUPED_WARNING_CATEGORIES.map(({ group, items: groupItems }) => (
                    <div key={group.id} className="space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-1.5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                          {group.label}
                        </h3>
                        <span className="text-[11px] text-slate-500">
                          {group.description}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {groupItems.map((cat) => {
                          const maxAllowed =
                            AGE_RATING_MAP[customAge].maxByWarning[cat.id];
                          const isCategoryLocked = maxAllowed === 0;
                          const activeEntry = customWarnings.find(
                            (w) => w.warningId === cat.id
                          );
                          const isActive = Boolean(activeEntry);
                          const unlockAge = getMinAgeForWarning(cat.id, 1);

                          return (
                            <div
                              key={cat.id}
                              className={[
                                "flex flex-col justify-between rounded-2xl border p-3.5 sm:p-4 transition-all duration-200",
                                isCategoryLocked
                                  ? "border-white/5 bg-slate-950/35 opacity-60"
                                  : isActive
                                    ? "border-white/35 bg-black/50"
                                    : "border-white/10 bg-black/30 hover:border-white/20",
                              ].join(" ")}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  disabled={isCategoryLocked}
                                  onClick={() =>
                                    handleToggleCustomWarning(cat.id)
                                  }
                                  className={[
                                    "flex items-center gap-2.5 text-left min-w-0",
                                    isCategoryLocked
                                      ? "cursor-not-allowed"
                                      : "cursor-pointer",
                                  ].join(" ")}
                                >
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg">
                                    {cat.emoji}
                                  </span>
                                  <div className="min-w-0">
                                    <span className="block truncate text-sm font-bold text-white">
                                      {cat.label}
                                    </span>
                                    {isCategoryLocked ? (
                                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
                                        <Lock className="h-3 w-3 shrink-0" />
                                        Bloqueado en {customAge} (desde{" "}
                                        {unlockAge})
                                      </span>
                                    ) : (
                                      <span className="text-[11px] text-slate-400">
                                        Máx. permitido: Nv. {maxAllowed} (
                                        {
                                          INTENSITY_MAP[
                                            maxAllowed as IntensityLevel
                                          ].label
                                        }
                                        )
                                      </span>
                                    )}
                                  </div>
                                </button>

                                {!isCategoryLocked && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleCustomWarning(cat.id)
                                    }
                                    className={[
                                      "shrink-0 rounded-lg border px-2 py-1 text-[10px] font-bold uppercase tracking-wide transition cursor-pointer",
                                      isActive
                                        ? "border-white/40 bg-white text-slate-950"
                                        : "border-white/15 bg-white/5 text-slate-400 hover:text-white",
                                    ].join(" ")}
                                  >
                                    {isActive ? "Activa" : "Añadir"}
                                  </button>
                                )}
                              </div>

                              {/* Selector de intensidad 1–4 con candado en niveles superiores al límite */}
                              <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                                {INTENSITY_LEVELS.map((lvl) => {
                                  const isLevelLocked = lvl.level > maxAllowed;
                                  const isCurrent =
                                    activeEntry?.intensity === lvl.level;
                                  const minAgeForLvl = getMinAgeForWarning(
                                    cat.id,
                                    lvl.level
                                  );

                                  return (
                                    <button
                                      key={lvl.level}
                                      type="button"
                                      disabled={isLevelLocked}
                                      title={
                                        isLevelLocked
                                          ? `Bloqueado en ${customAge} · Disponible desde ${minAgeForLvl}`
                                          : `Nivel ${lvl.level}: ${lvl.label}`
                                      }
                                      onClick={() =>
                                        handleSetCustomIntensity(
                                          cat.id,
                                          lvl.level
                                        )
                                      }
                                      className={[
                                        "flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-bold transition-all duration-150",
                                        isLevelLocked
                                          ? "cursor-not-allowed border-white/5 bg-white/2 text-slate-600"
                                          : isCurrent
                                            ? `${lvl.badgeBg} ${lvl.badgeText} scale-[1.03] shadow-sm cursor-pointer`
                                            : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white cursor-pointer",
                                      ].join(" ")}
                                    >
                                      {isLevelLocked ? (
                                        <>
                                          <Lock className="h-3 w-3 opacity-70" />
                                          <span>{lvl.level}</span>
                                        </>
                                      ) : (
                                        <>
                                          <span>{lvl.dotEmoji}</span>
                                          <span>{lvl.level}</span>
                                        </>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter sectionLabel="Simulador visual · Liquid Glass y Línea rtve" />
    </div>
  );
}
