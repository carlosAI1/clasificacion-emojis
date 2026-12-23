"use client";

/**
 * @file SimulatorView.tsx
 * @description Sección interactiva y responsive del Simulador (`/simulador`) de CareMoji con barra
 * Liquid Glass animada (aparición secuencial: edad en Quicksand -> advertencias con nombre ->
 * repliegue automático de nombres), desplegable de obras integrado en la barra de fondo en modo Obras
 * y modo Personalizado con bloqueo automático de advertencias e intensidades según la normativa española.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AGE_RATINGS,
  AGE_RATING_MAP,
  AgeRatingId,
  clampWarningsToAge,
  getMinAgeForWarning,
  resolveAgeRatingId,
} from "@/data/ageRules";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_LEVELS,
  INTENSITY_MAP,
  MEDIA_TYPES,
  MEDIA_TYPE_MAP,
  WARNING_CATEGORIES,
  WARNING_MAP,
  getMaxIntensity,
} from "@/data/warnings";
import {
  IntensityLevel,
  MediaType,
  MediaWork,
  WarningEntry,
  WarningId,
} from "@/types/content";
import { BrandLogo } from "./BrandLogo";
import { GlassBarSize, LiquidGlassBar } from "./LiquidGlassBar";
import {
  ArrowLeft,
  ArrowRightLeft,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Film,
  Home,
  LayoutGrid,
  Lock,
  Play,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  Unlock,
  Wand2,
} from "lucide-react";

const STORAGE_KEY = "caremoji_custom_works_v1";
const LEGACY_STORAGE_KEY = "selloemoji_custom_works_v1";

type SimulatorMode = "obras" | "personalizado";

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
      "bg-[radial-gradient(circle_at_20%_25%,rgba(99,102,241,0.42),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(244,63,94,0.34),transparent_52%),linear-gradient(135deg,#070b18_0%,#111827_55%,#090d1a_100%)]",
  },
  {
    id: "neon",
    label: "Neón",
    className:
      "bg-[radial-gradient(circle_at_15%_30%,rgba(236,72,153,0.48),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(245,158,11,0.36),transparent_50%),radial-gradient(circle_at_85%_25%,rgba(6,182,212,0.45),transparent_48%),linear-gradient(135deg,#120824_0%,#0f172a_100%)]",
  },
  {
    id: "emerald",
    label: "Bosque",
    className:
      "bg-[radial-gradient(circle_at_22%_30%,rgba(16,185,129,0.44),transparent_48%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.38),transparent_50%),linear-gradient(135deg,#041a17_0%,#082032_100%)]",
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

export function SimulatorView() {
  const [mode, setMode] = useState<SimulatorMode>("obras");
  const [backdrop, setBackdrop] = useState<BackdropId>("cinema");
  const [barSize, setBarSize] = useState<GlassBarSize>("md");
  const [showLevelBadges, setShowLevelBadges] = useState(true);
  const [replayToken, setReplayToken] = useState(0);
  const [copied, setCopied] = useState(false);

  // Catálogo (incluye obras propias guardadas en localStorage)
  const [customWorks, setCustomWorks] = useState<MediaWork[]>([]);
  const [workSearch, setWorkSearch] = useState("");
  const [workMediaFilter, setWorkMediaFilter] = useState<MediaType | "all">(
    "all"
  );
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

  const selectedWork = useMemo(
    () =>
      allWorks.find((w) => w.id === selectedWorkId) ??
      allWorks[0] ??
      INITIAL_CATALOG[0],
    [allWorks, selectedWorkId]
  );

  const filteredWorks = useMemo(() => {
    const q = workSearch.trim().toLowerCase();
    return allWorks.filter((w) => {
      if (workMediaFilter !== "all" && w.mediaType !== workMediaFilter) {
        return false;
      }
      if (!q) return true;
      const haystack =
        `${w.title} ${w.creator} ${w.studio ?? ""} ${w.genre} ${w.ageGuidance} ${w.year}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [allWorks, workSearch, workMediaFilter]);

  const handleSelectWork = (work: MediaWork) => {
    setSelectedWorkId(work.id);
    setSegmentIndex(0);
    setIsWorksDropdownOpen(false);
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
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fondo ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.14),transparent_50%)]"
      />

      {/* Barra de navegación unificada y adaptable */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060812]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base font-bold tracking-tight text-white">
                CareMoji · Simulador
              </span>
              <span className="hidden sm:block text-[11px] text-slate-400">
                Barra Liquid Glass con edad en Quicksand y bloqueo por edad
              </span>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden xs:inline sm:inline">Inicio</span>
            </Link>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Catálogo</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/50 bg-cyan-500/20 px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>Simulador</span>
            </span>
            <Link
              href="/glosario"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Glosario</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Barra superior de acciones y selector de modo */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a Inicio</span>
          </Link>

          {/* Selector de modo: Obras vs Personalizado */}
          <div className="grid grid-cols-2 sm:inline-flex items-center rounded-2xl border border-white/15 bg-slate-900/90 p-1 shadow-lg">
            <button
              type="button"
              onClick={() => setMode("obras")}
              className={[
                "inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 cursor-pointer",
                mode === "obras"
                  ? "bg-linear-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/30"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Modo Obras</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsWorksDropdownOpen(false);
                setMode("personalizado");
              }}
              className={[
                "inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 cursor-pointer",
                mode === "personalizado"
                  ? "bg-linear-to-r from-fuchsia-500 to-indigo-500 text-white shadow-md shadow-fuchsia-500/30"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Modo Personalizado</span>
            </button>
          </div>
        </div>

        {/* Escenario interactivo de la Barra Liquid Glass */}
        <section
          className={[
            "animate-fade-in-up relative overflow-visible rounded-3xl border border-white/15 p-4 sm:p-8 lg:p-10 shadow-2xl transition-all duration-500",
            stageBgClass,
          ].join(" ")}
        >
          {/* Orbes flotantes para resaltar la refracción del Liquid Glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <div
              className="animate-ambient-drift absolute -top-12 left-1/4 h-44 w-44 rounded-full opacity-35 blur-3xl"
              style={{ backgroundColor: activeAgeConfig.accentHex }}
            />
            <div className="animate-float-slow absolute -bottom-14 right-1/4 h-52 w-52 rounded-full bg-indigo-500/30 blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col items-center space-y-5 sm:space-y-6">
            {/* Encabezado contextual */}
            <div className="text-center space-y-1.5 max-w-2xl px-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-cyan-200 backdrop-blur-md">
                <Sparkles className="h-3 w-3 shrink-0" />
                {mode === "obras"
                  ? "Simulador Liquid Glass · Modo Obras"
                  : "Simulador Liquid Glass · Modo Personalizado"}
              </span>

              <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                {mode === "obras"
                  ? selectedWork.title
                  : `Clasificación ${activeAgeConfig.label} · ${activeAgeConfig.title}`}
              </h1>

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
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/20 bg-black/30 p-1.5 backdrop-blur-md">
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
                        onClick={() => setSegmentIndex(idx)}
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

            {/* BARRA LIQUID GLASS */}
            <div className="py-4 sm:py-7 flex min-h-28 sm:min-h-36 w-full items-center justify-center">
              <LiquidGlassBar
                ageId={activeAgeId}
                warnings={activeWarnings}
                size={barSize}
                showLevelBadges={showLevelBadges}
                replayToken={replayToken}
              />
            </div>

            {/* Barra de fondo + desplegable de obras integrado (en Modo Obras) + controles */}
            <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/15 bg-black/35 px-3.5 py-3 text-slate-200 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
              {/* Bloque izquierdo: Desplegable de obras (en Modo Obras) + selector de fondo */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                {mode === "obras" && (
                  <div ref={worksDropdownRef} className="relative w-full sm:w-auto">
                    <button
                      type="button"
                      aria-expanded={isWorksDropdownOpen}
                      aria-haspopup="listbox"
                      onClick={() => setIsWorksDropdownOpen((open) => !open)}
                      className={[
                        "flex w-full sm:w-auto sm:max-w-xs items-center justify-between gap-2.5 rounded-xl border px-3 py-1.5 text-left transition cursor-pointer",
                        isWorksDropdownOpen
                          ? "border-cyan-400/65 bg-cyan-500/20 text-white shadow-md shadow-cyan-500/15"
                          : "border-white/20 bg-white/10 text-white hover:border-cyan-400/45 hover:bg-white/15",
                      ].join(" ")}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className={[
                            "font-quicksand flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold shadow-sm",
                            AGE_RATING_MAP[workAgeId].circleBg,
                            AGE_RATING_MAP[workAgeId].circleBorder,
                            AGE_RATING_MAP[workAgeId].textColor,
                          ].join(" ")}
                        >
                          {workAgeId}
                        </span>
                        <span className="truncate text-xs font-bold">
                          {selectedWork.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={[
                          "h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-200",
                          isWorksDropdownOpen ? "rotate-180" : "",
                        ].join(" ")}
                      />
                    </button>

                    {/* Popover desplegable de obras */}
                    {isWorksDropdownOpen && (
                      <div
                        role="listbox"
                        aria-label="Selector desplegable de obras"
                        className="animate-modal-pop absolute left-0 top-full z-50 mt-2.5 w-[min(calc(100vw-2.5rem),32rem)] rounded-2xl border border-white/15 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-xl space-y-3"
                      >
                        {/* Buscador */}
                        <div className="relative">
                          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            value={workSearch}
                            onChange={(e) => setWorkSearch(e.target.value)}
                            placeholder="Buscar obra, autoría, estudio o edad..."
                            className="w-full rounded-xl border border-white/15 bg-slate-900/90 py-2 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                          />
                        </div>

                        {/* Filtros por formato */}
                        <div className="flex flex-wrap gap-1">
                          <button
                            type="button"
                            onClick={() => setWorkMediaFilter("all")}
                            className={[
                              "rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer",
                              workMediaFilter === "all"
                                ? "border-cyan-400/50 bg-cyan-500/20 text-white"
                                : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10",
                            ].join(" ")}
                          >
                            Todas ({allWorks.length})
                          </button>
                          {MEDIA_TYPES.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setWorkMediaFilter(m.id)}
                              className={[
                                "rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer",
                                workMediaFilter === m.id
                                  ? "border-cyan-400/50 bg-cyan-500/20 text-white"
                                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10",
                              ].join(" ")}
                            >
                              {m.emoji} {m.label}
                            </button>
                          ))}
                        </div>

                        {/* Lista desplazable de obras */}
                        {filteredWorks.length > 0 ? (
                          <div className="max-h-72 overflow-y-auto pr-1 space-y-1.5">
                            {filteredWorks.map((work) => {
                              const isSelected = work.id === selectedWork.id;
                              const media = MEDIA_TYPE_MAP[work.mediaType];
                              const ageId = resolveAgeRatingId(work.ageGuidance);
                              const ageCfg = AGE_RATING_MAP[ageId];
                              const maxLvl = getMaxIntensity(work.warnings);

                              return (
                                <button
                                  key={work.id}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => handleSelectWork(work)}
                                  className={[
                                    "group flex w-full items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition cursor-pointer",
                                    isSelected
                                      ? "border-cyan-400/65 bg-cyan-500/15"
                                      : "border-white/10 bg-slate-900/70 hover:border-white/25 hover:bg-slate-900",
                                  ].join(" ")}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span
                                      className={[
                                        "font-quicksand flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold shadow-sm",
                                        ageCfg.circleBg,
                                        ageCfg.circleBorder,
                                        ageCfg.textColor,
                                      ].join(" ")}
                                    >
                                      {ageId}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1.5">
                                        <span className="truncate text-xs font-bold text-white">
                                          {work.title}
                                        </span>
                                        {work.segments &&
                                          work.segments.length > 0 && (
                                            <ArrowRightLeft
                                              className="h-3 w-3 shrink-0 text-amber-300"
                                              aria-label="Cambio de tono"
                                            />
                                          )}
                                      </div>
                                      <span className="block truncate text-[11px] text-slate-400">
                                        {media.emoji} {media.label} · {work.year}{" "}
                                        · {work.warnings.length} advertencias
                                      </span>
                                    </div>
                                  </div>

                                  {maxLvl !== 0 && (
                                    <span
                                      className={[
                                        "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold",
                                        INTENSITY_MAP[maxLvl].badgeBg,
                                        INTENSITY_MAP[maxLvl].badgeText,
                                      ].join(" ")}
                                    >
                                      Nv. {maxLvl}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4 text-center text-xs text-slate-400">
                            No se encontraron obras con esa búsqueda.
                          </div>
                        )}

                        {/* Acceso directo para llevar la obra al modo Personalizado */}
                        <div className="border-t border-white/10 pt-2.5">
                          <button
                            type="button"
                            onClick={handleForkWorkToCustom}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/15 px-3 py-2 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/25 hover:text-white cursor-pointer"
                          >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Editar esta obra en modo Personalizado</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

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
              </div>

              {/* Bloque derecho: Tamaño, niveles, repetir animación y copiar */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/20 p-0.5">
                  {(
                    [
                      { id: "sm", label: "S" },
                      { id: "md", label: "M" },
                      { id: "lg", label: "L" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBarSize(opt.id)}
                      className={[
                        "rounded-md px-2 py-0.5 text-[11px] font-bold transition cursor-pointer",
                        barSize === opt.id
                          ? "bg-white/25 text-white"
                          : "text-slate-300 hover:text-white",
                      ].join(" ")}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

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
                  onClick={() => setReplayToken((n) => n + 1)}
                  title="Volver a reproducir la animación de aparición"
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-100 transition hover:bg-cyan-500/25 cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  <span>Animar</span>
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
        </section>

        {/* ==================== PANEL MODO PERSONALIZADO ==================== */}
        {mode === "personalizado" && (
          <section className="animate-fade-in-up space-y-5 sm:space-y-6">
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
                    {customAgeStats.unlocked}/12 desbloqueadas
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
                          "font-quicksand flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 text-base sm:text-lg font-bold transition-transform duration-200 group-hover:scale-110 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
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

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {WARNING_CATEGORIES.map((cat) => {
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
                            ? "border-cyan-400/50 bg-slate-950/85 shadow-md shadow-cyan-500/10"
                            : "border-white/10 bg-slate-950/60 hover:border-white/20",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          disabled={isCategoryLocked}
                          onClick={() => handleToggleCustomWarning(cat.id)}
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
                                Bloqueado en {customAge} (desde {unlockAge})
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-400">
                                Máx. permitido: Nv. {maxAllowed} (
                                {
                                  INTENSITY_MAP[maxAllowed as IntensityLevel]
                                    .label
                                }
                                )
                              </span>
                            )}
                          </div>
                        </button>

                        {!isCategoryLocked && (
                          <button
                            type="button"
                            onClick={() => handleToggleCustomWarning(cat.id)}
                            className={[
                              "shrink-0 rounded-lg border px-2 py-1 text-[10px] font-bold uppercase tracking-wide transition cursor-pointer",
                              isActive
                                ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-100"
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
                          const isCurrent = activeEntry?.intensity === lvl.level;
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
                                handleSetCustomIntensity(cat.id, lvl.level)
                              }
                              className={[
                                "flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-bold transition-all duration-150",
                                isLevelLocked
                                  ? "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600"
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
          </section>
        )}
      </main>

      {/* Pie de página */}
      <footer className="mt-12 border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
          <span className="inline-flex items-center gap-2">
            <BrandLogo size="sm" />
            <strong className="text-slate-200">CareMoji</strong> · Simulador
            Liquid Glass
          </span>
          <span>© 2026 carlosAI1 · Licencia MIT</span>
        </div>
      </footer>
    </div>
  );
}
