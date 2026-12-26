"use client";

/**
 * @file HeroAccordion.tsx
 * @description Hero cinematográfico en formato acordeón horizontal con pósteres
 * verticales, rotación cada 15 s (con pausa al hacer hover o abrir un modal) y
 * sincronización de selección e índice activo entre Inicio (`/`) y Catálogo (`/catalogo`)
 * vía `sessionStorage` y eventos personalizados.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useCallback, useEffect, useId, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  getMaxIntensity,
  isWorkAllowedInSafeMode,
} from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { SAFE_MODE_EVENT } from "./SiteSettingsMenu";
import { ArrowRightLeft, Info, Shuffle } from "lucide-react";

const WorkDetailModal = dynamic(
  () => import("./WorkDetailModal").then((m) => m.WorkDetailModal),
  { ssr: false }
);

const HERO_ROTATION_COUNT = 6;
const HERO_AUTOPLAY_MS = 15000;
const HERO_SYNC_STORAGE_KEY = "caremoji_hero_sync_v1";
const HERO_SYNC_EVENT = "caremoji:hero-sync";
const SAFE_MODE_STORAGE_KEY = "caremoji_safe_mode_v1";
const LEGACY_SAFE_MODE_STORAGE_KEY = "selloemoji_safe_mode_v1";

interface HeroSyncPayload {
  ids: string[];
  activeIndex: number;
  sourceId?: string;
}

function pickRandomWorks(pool: MediaWork[], count: number): MediaWork[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function readHeroSync(): HeroSyncPayload | null {
  try {
    const raw = window.sessionStorage.getItem(HERO_SYNC_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as HeroSyncPayload;
    if (
      Array.isArray(parsed.ids) &&
      parsed.ids.length > 0 &&
      typeof parsed.activeIndex === "number"
    ) {
      return parsed;
    }
  } catch {
    // Ignora errores de almacenamiento de sesión
  }
  return null;
}

function writeHeroSync(payload: HeroSyncPayload) {
  try {
    window.sessionStorage.setItem(
      HERO_SYNC_STORAGE_KEY,
      JSON.stringify({ ids: payload.ids, activeIndex: payload.activeIndex })
    );
    window.dispatchEvent(
      new CustomEvent<HeroSyncPayload>(HERO_SYNC_EVENT, { detail: payload })
    );
  } catch {
    // Ignora errores de almacenamiento de sesión
  }
}

interface HeroAccordionProps {
  /** Pool opcional de obras (si no se pasa, usa INITIAL_CATALOG respetando Modo seguro). */
  works?: MediaWork[];
  /** Pausa la rotación automática externamente (por ejemplo, si hay un modal abierto). */
  paused?: boolean;
  /** Callback opcional al pulsar "Ver ficha sin spoilers". Si no se pasa, abre el modal integrado. */
  onSelectWork?: (work: MediaWork) => void;
}

export function HeroAccordion({
  works,
  paused = false,
  onSelectWork,
}: HeroAccordionProps) {
  const instanceId = useId();
  const [internalSafeMode, setInternalSafeMode] = useState(false);
  const [internalActiveWork, setInternalActiveWork] =
    useState<MediaWork | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Si no se recibe un pool externo, sincroniza Modo seguro desde localStorage/evento
  useEffect(() => {
    if (works) return;
    try {
      const saved =
        window.localStorage.getItem(SAFE_MODE_STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_SAFE_MODE_STORAGE_KEY);
      if (saved === "true") setInternalSafeMode(true);
    } catch {
      // Ignora errores de almacenamiento local
    }

    const onSafeMode = (e: Event) => {
      const next = (e as CustomEvent<boolean>).detail;
      if (typeof next === "boolean") setInternalSafeMode(next);
    };
    window.addEventListener(SAFE_MODE_EVENT, onSafeMode);
    return () => window.removeEventListener(SAFE_MODE_EVENT, onSafeMode);
  }, [works]);

  const pool = useMemo(() => {
    if (works) return works;
    if (!internalSafeMode) return INITIAL_CATALOG;
    return INITIAL_CATALOG.filter(isWorkAllowedInSafeMode);
  }, [works, internalSafeMode]);

  const [heroWorks, setHeroWorks] = useState<MediaWork[]>(() =>
    pool.slice(0, HERO_ROTATION_COUNT)
  );
  const [heroIndex, setHeroIndex] = useState(0);

  // Resuelve o inicializa la selección sincronizada cuando cambia el pool disponible
  useEffect(() => {
    if (pool.length === 0) {
      setHeroWorks([]);
      setHeroIndex(0);
      return;
    }

    const poolMap = new Map(pool.map((w) => [w.id, w]));
    const saved = readHeroSync();
    const resolved = saved
      ? saved.ids
          .map((id) => poolMap.get(id))
          .filter((w): w is MediaWork => Boolean(w))
      : [];

    const targetCount = Math.min(HERO_ROTATION_COUNT, pool.length);
    if (resolved.length === targetCount) {
      setHeroWorks(resolved);
      setHeroIndex(saved!.activeIndex % resolved.length);
    } else {
      const fresh = pickRandomWorks(pool, targetCount);
      setHeroWorks(fresh);
      setHeroIndex(0);
      writeHeroSync({
        ids: fresh.map((w) => w.id),
        activeIndex: 0,
        sourceId: instanceId,
      });
    }
  }, [pool, instanceId]);

  // Escucha cambios sincronizados únicamente desde otras instancias
  useEffect(() => {
    const poolMap = new Map(pool.map((w) => [w.id, w]));
    const handleSync = (e: Event) => {
      const detail = (e as CustomEvent<HeroSyncPayload>).detail;
      if (!detail?.ids?.length || detail.sourceId === instanceId) return;
      const resolved = detail.ids
        .map((id) => poolMap.get(id))
        .filter((w): w is MediaWork => Boolean(w));
      if (resolved.length > 0) {
        setHeroWorks(resolved);
        setHeroIndex(detail.activeIndex % resolved.length);
      }
    };
    window.addEventListener(HERO_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(HERO_SYNC_EVENT, handleSync);
  }, [pool, instanceId]);

  const selectSlide = useCallback(
    (nextIndex: number) => {
      if (heroWorks.length === 0) return;
      const normalized =
        ((nextIndex % heroWorks.length) + heroWorks.length) % heroWorks.length;
      setHeroIndex(normalized);
      writeHeroSync({
        ids: heroWorks.map((w) => w.id),
        activeIndex: normalized,
        sourceId: instanceId,
      });
    },
    [heroWorks, instanceId]
  );

  const reshuffleHeroWorks = useCallback(() => {
    if (pool.length === 0) return;
    const fresh = pickRandomWorks(pool, HERO_ROTATION_COUNT);
    setHeroWorks(fresh);
    setHeroIndex(0);
    writeHeroSync({
      ids: fresh.map((w) => w.id),
      activeIndex: 0,
      sourceId: instanceId,
    });
  }, [pool, instanceId]);

  const isPaused = paused || Boolean(internalActiveWork) || isHovered;

  // Rotación automática sincronizada cada 15 s (se pausa en hover o al abrir un modal)
  useEffect(() => {
    if (isPaused || heroWorks.length <= 1) return;
    const timer = window.setTimeout(() => {
      const next = (heroIndex + 1) % heroWorks.length;
      setHeroIndex(next);
      writeHeroSync({
        ids: heroWorks.map((w) => w.id),
        activeIndex: next,
        sourceId: instanceId,
      });
    }, HERO_AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [isPaused, heroWorks, heroIndex, instanceId]);

  const handleOpenDetail = useCallback(
    (work: MediaWork) => {
      if (onSelectWork) onSelectWork(work);
      else setInternalActiveWork(work);
    },
    [onSelectWork]
  );

  if (heroWorks.length === 0) return null;

  const activeSlide = heroIndex % heroWorks.length;
  const featuredWork = heroWorks[activeSlide];
  const featuredSortedWarnings = [...featuredWork.warnings].sort(
    (a, b) => b.intensity - a.intensity
  );
  const featuredMedia = MEDIA_TYPE_MAP[featuredWork.mediaType];

  return (
    <>
      <section
        aria-label="Obras destacadas"
        className="space-y-3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Acordeón horizontal de pósteres en escritorio (lg+) */}
        <div className="hidden lg:flex h-107.5 w-full items-stretch gap-3">
          {heroWorks.map((work, idx) => {
            const isCurrent = idx === activeSlide;
            const media = MEDIA_TYPE_MAP[work.mediaType];
            const sortedWarnings = [...work.warnings].sort(
              (a, b) => b.intensity - a.intensity
            );
            const maxInt = getMaxIntensity(work.warnings);
            const maxCfg = maxInt ? INTENSITY_MAP[maxInt] : null;

            return (
              <div
                key={work.id}
                role={isCurrent ? undefined : "button"}
                tabIndex={isCurrent ? undefined : 0}
                aria-expanded={isCurrent}
                aria-label={
                  isCurrent
                    ? undefined
                    : `Expandir obra destacada: ${work.title}`
                }
                onClick={() => {
                  if (!isCurrent) selectSlide(idx);
                }}
                onKeyDown={(e) => {
                  if (!isCurrent && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    selectSlide(idx);
                  }
                }}
                className={[
                  "keep-dark group/acc relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border bg-linear-to-br shadow-2xl transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  work.accentGradient,
                  isCurrent
                    ? "flex-[5.6] border-white/25"
                    : "flex-[0.85] hover:flex-[1.15] border-white/12 hover:border-white/30 cursor-pointer",
                ].join(" ")}
              >
                {/* Fondo: backdrop panorámico cuando está expandido, póster vertical cuando está plegado */}
                {(work.backdropUrl || work.posterUrl) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={
                      isCurrent
                        ? work.backdropUrl ?? work.posterUrl
                        : work.posterUrl ?? work.backdropUrl
                    }
                    alt=""
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700",
                      isCurrent
                        ? work.backdropUrl
                          ? "object-center opacity-50"
                          : "object-center scale-110 blur-xs opacity-35"
                        : "object-top opacity-80 group-hover/acc:opacity-95 group-hover/acc:scale-105",
                    ].join(" ")}
                  />
                )}

                {/* Capas cinematográficas */}
                <div
                  aria-hidden="true"
                  className={[
                    "pointer-events-none absolute inset-0 transition-opacity duration-500",
                    isCurrent
                      ? "bg-linear-to-r from-slate-950/95 via-slate-950/75 to-slate-950/35"
                      : "bg-linear-to-t from-slate-950/95 via-slate-950/35 to-black/45",
                  ].join(" ")}
                />

                {isCurrent ? (
                  <>
                    {/* Contenido completo del panel expandido */}
                    <div className="animate-fade-in relative z-10 flex h-full flex-col justify-between p-7 xl:p-8">
                      {/* Fila superior: formato, edad, cambio de tono y botón de nueva selección */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs ${media.accentClass}`}
                          >
                            <span>{media.emoji}</span>
                            <span>{media.singularLabel}</span>
                          </span>
                          <AgeBadge ageGuidance={work.ageGuidance} size="sm" />
                          {work.segments && work.segments.length >= 2 && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                              <ArrowRightLeft className="h-3 w-3" />
                              <span>Cambio de tono</span>
                            </span>
                          )}
                          {maxCfg && (
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${maxCfg.badgeBg} ${maxCfg.badgeText}`}
                            >
                              Pico: {maxCfg.label}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            reshuffleHeroWorks();
                          }}
                          title="Generar otra selección aleatoria de 6 obras"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
                        >
                          <Shuffle className="h-3.5 w-3.5" />
                          <span>Otra selección</span>
                        </button>
                      </div>

                      {/* Bloque central: póster vertical + info + burbujas + CTA */}
                      <div className="flex items-end gap-6">
                        {work.posterUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={work.posterUrl}
                            alt={`Póster de ${work.title}`}
                            className="h-60 w-40 xl:h-64 xl:w-44 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/25"
                          />
                        )}

                        <div className="min-w-0 flex-1 space-y-3.5">
                          <div>
                            <h2 className="line-clamp-2 text-3xl xl:text-4xl font-extrabold tracking-tight text-white leading-[1.08] [text-shadow:0_2px_10px_rgba(0,0,0,0.75)]">
                              {work.title}
                            </h2>
                            <p className="mt-1.5 truncate text-xs xl:text-sm font-medium text-slate-300">
                              {work.year} · {work.creator}
                              {work.studio ? ` · ${work.studio}` : ""} ·{" "}
                              {work.genre}
                            </p>
                          </div>

                          <p className="line-clamp-2 max-w-2xl text-xs xl:text-sm leading-relaxed text-slate-200/90">
                            {work.synopsis}
                          </p>

                          {/* Burbujas de advertencia */}
                          <div className="flex flex-wrap items-center gap-2">
                            {sortedWarnings.length > 0 ? (
                              sortedWarnings.map((w) => (
                                <EmojiBubble
                                  key={w.warningId}
                                  warningId={w.warningId}
                                  intensity={w.intensity}
                                  note={w.note}
                                  size="sm"
                                />
                              ))
                            ) : (
                              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200">
                                🌿 Apta sin alertas destacadas
                              </span>
                            )}
                          </div>

                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDetail(work);
                              }}
                              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs xl:text-sm font-bold text-slate-950 shadow-lg transition hover:bg-slate-200 cursor-pointer"
                            >
                              <Info className="h-4 w-4" />
                              <span>Ver ficha sin spoilers</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Barra de progreso de rotación (15 s) en la base del panel activo */}
                    <div className="relative z-10 h-1 w-full bg-white/15">
                      {!isPaused && (
                        <span
                          key={`progress-${work.id}-${heroIndex}`}
                          className="animate-hero-progress block h-full bg-white"
                        />
                      )}
                    </div>
                  </>
                ) : (
                  /* Panel plegado: póster vertical con edad arriba y título compacto abajo */
                  <div className="relative z-10 flex h-full flex-col justify-between overflow-hidden p-3">
                    <div className="flex justify-center">
                      <AgeBadge ageGuidance={work.ageGuidance} size="xs" />
                    </div>

                    <div className="space-y-0.5 text-center">
                      <p className="line-clamp-2 text-xs font-bold leading-tight text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">
                        {work.title}
                      </p>
                      <p className="text-[10px] font-medium text-white/70">
                        {work.year}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Versión móvil y tablet (< lg): tarjeta destacada con póster + fila de 6 pósteres */}
        <div className="lg:hidden space-y-2.5">
          <div
            className={`keep-dark relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br ${featuredWork.accentGradient} p-5 shadow-2xl`}
          >
            {(featuredWork.backdropUrl || featuredWork.posterUrl) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`hero-mob-bg-${featuredWork.id}`}
                src={featuredWork.backdropUrl ?? featuredWork.posterUrl}
                alt=""
                aria-hidden="true"
                className={[
                  "animate-fade-in pointer-events-none absolute inset-0 h-full w-full object-cover object-center",
                  featuredWork.backdropUrl
                    ? "opacity-45"
                    : "scale-110 blur-xs opacity-30",
                ].join(" ")}
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-950/70 to-black/45"
            />

            <div
              key={`mob-${featuredWork.id}`}
              className="animate-fade-in relative z-10 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${featuredMedia.accentClass}`}
                  >
                    <span>{featuredMedia.emoji}</span>
                    <span>{featuredMedia.singularLabel}</span>
                  </span>
                  <AgeBadge ageGuidance={featuredWork.ageGuidance} size="sm" />
                </div>

                <button
                  type="button"
                  onClick={reshuffleHeroWorks}
                  aria-label="Otra selección"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                >
                  <Shuffle className="h-3 w-3" />
                  <span>Otra</span>
                </button>
              </div>

              <div className="flex items-end gap-3.5">
                {featuredWork.posterUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={featuredWork.posterUrl}
                    alt={`Póster de ${featuredWork.title}`}
                    className="h-36 w-24 shrink-0 rounded-xl object-cover shadow-xl ring-1 ring-white/25"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h2 className="line-clamp-2 text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                    {featuredWork.title}
                  </h2>
                  <p className="truncate text-[11px] font-medium text-slate-300">
                    {featuredWork.year} · {featuredWork.genre}
                  </p>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-200/90">
                    {featuredWork.synopsis}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {featuredSortedWarnings.map((w) => (
                    <EmojiBubble
                      key={w.warningId}
                      warningId={w.warningId}
                      intensity={w.intensity}
                      note={w.note}
                      size="xs"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenDetail(featuredWork)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 shadow-lg transition hover:bg-slate-200 cursor-pointer"
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>Ver ficha</span>
                </button>
              </div>
            </div>
          </div>

          {/* Selector compacto de pósteres en móvil/tablet */}
          <div className="grid grid-cols-6 gap-2">
            {heroWorks.map((w, idx) => {
              const isCurrent = idx === activeSlide;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  aria-label={`Seleccionar ${w.title}`}
                  className={[
                    "relative aspect-2/3 overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer",
                    isCurrent
                      ? "border-white ring-2 ring-white/80 scale-[1.03]"
                      : "border-white/15 opacity-60 hover:opacity-95",
                  ].join(" ")}
                >
                  {w.posterUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={w.posterUrl}
                      alt={w.title}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal integrado cuando se usa de forma autónoma (ej. en Inicio) */}
      {!onSelectWork && internalActiveWork && (
        <WorkDetailModal
          work={internalActiveWork}
          onClose={() => setInternalActiveWork(null)}
        />
      )}
    </>
  );
}
