"use client";

/**
 * @file HeroAccordion.tsx
 * @description Hero cinematográfico en formato acordeón horizontal con pósteres
 * verticales en escritorio (rotación cada 15 s con pausa al hacer hover o abrir
 * un modal) y diseño compacto y sutil para móvil y tablet.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_MAP,
  getMaxIntensity,
  isWorkAllowedInSafeMode,
} from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { SAFE_MODE_EVENT } from "./SiteSettingsMenu";
import {
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Info,
  Shuffle,
} from "lucide-react";

const WorkDetailModal = dynamic(
  () => import("./WorkDetailModal").then((m) => m.WorkDetailModal),
  { ssr: false }
);

const HERO_ROTATION_COUNT = 6;
const HERO_AUTOPLAY_MS = 15000;
const SAFE_MODE_STORAGE_KEY = "caremoji_safe_mode_v1";
const LEGACY_SAFE_MODE_STORAGE_KEY = "selloemoji_safe_mode_v1";

function pickRandomWorks(pool: MediaWork[], count: number): MediaWork[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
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
  const [internalSafeMode, setInternalSafeMode] = useState(false);
  const [internalActiveWork, setInternalActiveWork] =
    useState<MediaWork | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStateRef = useRef<{
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const didSwipeRef = useRef(false);
  const remainingMsRef = useRef(HERO_AUTOPLAY_MS);
  const lastTickStartRef = useRef<number | null>(null);

  // Si no se recibe un pool externo, escucha el estado de Modo seguro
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

  // Genera una selección aleatoria independiente en cliente al montar o cambiar el pool
  const reshuffleHeroWorks = useCallback(() => {
    if (pool.length === 0) {
      setHeroWorks([]);
      setHeroIndex(0);
      return;
    }
    setHeroWorks(pickRandomWorks(pool, HERO_ROTATION_COUNT));
    setHeroIndex(0);
  }, [pool]);

  useEffect(() => {
    reshuffleHeroWorks();
  }, [reshuffleHeroWorks]);

  const isPaused = paused || Boolean(internalActiveWork) || isHovered;

  // Reinicia el tiempo restante cada vez que cambia la obra activa o la selección
  useEffect(() => {
    remainingMsRef.current = HERO_AUTOPLAY_MS;
    lastTickStartRef.current = null;
  }, [heroIndex, heroWorks]);

  // Rotación automática cada 15 s con pausa y reanudación natural (sin reiniciar al pasar el cursor)
  useEffect(() => {
    if (heroWorks.length <= 1) return;

    if (isPaused) {
      if (lastTickStartRef.current !== null) {
        const elapsed = Date.now() - lastTickStartRef.current;
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
        lastTickStartRef.current = null;
      }
      return;
    }

    lastTickStartRef.current = Date.now();
    const delay = Math.max(50, remainingMsRef.current);
    const timer = window.setTimeout(() => {
      remainingMsRef.current = HERO_AUTOPLAY_MS;
      lastTickStartRef.current = null;
      setHeroIndex((prev) => (prev + 1) % heroWorks.length);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      if (lastTickStartRef.current !== null) {
        const elapsed = Date.now() - lastTickStartRef.current;
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
        lastTickStartRef.current = null;
      }
    };
  }, [isPaused, heroWorks.length, heroIndex]);

  const handleOpenDetail = useCallback(
    (work: MediaWork) => {
      if (didSwipeRef.current) {
        didSwipeRef.current = false;
        return;
      }
      if (onSelectWork) onSelectWork(work);
      else setInternalActiveWork(work);
    },
    [onSelectWork]
  );

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (!touch) return;
    // Deja libre el borde izquierdo (28px) para el gesto de apertura del menú lateral
    if (touch.clientX <= 28) return;
    touchStateRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastTime: performance.now(),
      velocity: 0,
      axis: null,
    };
    didSwipeRef.current = false;
    setIsDragging(false);
    setDragOffsetX(0);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const state = touchStateRef.current;
    const touch = e.touches[0];
    if (!state || !touch) return;
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (!state.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        state.axis = "y";
        touchStateRef.current = null;
        return;
      }
      state.axis = "x";
      setIsDragging(true);
    }

    if (state.axis !== "x") return;

    const now = performance.now();
    const dt = Math.max(1, now - state.lastTime);
    state.velocity = (touch.clientX - state.lastX) / dt;
    state.lastX = touch.clientX;
    state.lastTime = now;
    didSwipeRef.current = true;

    // Seguimiento 1:1 con amortiguación suave progresiva en los extremos
    const damped =
      Math.abs(dx) <= 64
        ? dx * 0.72
        : Math.sign(dx) * (46 + (Math.abs(dx) - 64) * 0.25);
    setDragOffsetX(Math.max(-96, Math.min(96, damped)));
  }, []);

  const handleTouchEnd = useCallback(() => {
    const state = touchStateRef.current;
    touchStateRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);
    if (!state || state.axis !== "x" || heroWorks.length <= 1) return;

    const dx = state.lastX - state.startX;
    const isFastFlick = Math.abs(state.velocity) > 0.32 && Math.abs(dx) >= 18;
    const isLongDrag = Math.abs(dx) >= 44;

    if (isFastFlick || isLongDrag) {
      didSwipeRef.current = true;
      setHeroIndex((prev) =>
        dx < 0
          ? (prev + 1) % heroWorks.length
          : (prev - 1 + heroWorks.length) % heroWorks.length
      );
    }
  }, [heroWorks.length]);

  if (heroWorks.length === 0) return null;

  const activeSlide = heroIndex % heroWorks.length;
  const featuredWork = heroWorks[activeSlide];
  const featuredSortedWarnings = [...featuredWork.warnings].sort(
    (a, b) => b.intensity - a.intensity
  );

  return (
    <>
      <section
        aria-label="Obras destacadas"
        className="touch-pan-y"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {/* Acordeón horizontal de pósteres en escritorio (lg+) */}
        <div className="hidden lg:flex h-107.5 w-full items-stretch gap-3">
          {heroWorks.map((work, idx) => {
            const isCurrent = idx === activeSlide;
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
                  if (!isCurrent) setHeroIndex(idx);
                }}
                onKeyDown={(e) => {
                  if (!isCurrent && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setHeroIndex(idx);
                  }
                }}
                className={[
                  "keep-dark group/acc relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border bg-linear-to-br shadow-xl transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  work.accentGradient,
                  isCurrent
                    ? "flex-[5.8] border-white/20"
                    : "flex-[0.88] hover:flex-[1.2] border-white/10 hover:border-white/25 cursor-pointer",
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
                        : "object-top brightness-[0.8] group-hover/acc:brightness-95 group-hover/acc:scale-105",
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
                      {/* Fila superior: edad, cambio de tono y botón de nueva selección */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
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

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setHeroIndex(
                                (prev) =>
                                  (prev - 1 + heroWorks.length) %
                                  heroWorks.length
                              );
                            }}
                            aria-label="Destacado anterior"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-slate-200 backdrop-blur-xs transition hover:bg-black/65 hover:text-white cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setHeroIndex(
                                (prev) => (prev + 1) % heroWorks.length
                              );
                            }}
                            aria-label="Siguiente destacado"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-slate-200 backdrop-blur-xs transition hover:bg-black/65 hover:text-white cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              reshuffleHeroWorks();
                            }}
                            title="Generar otra selección aleatoria de 6 obras"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition hover:bg-black/65 cursor-pointer"
                          >
                            <Shuffle className="h-3.5 w-3.5" />
                            <span>Otra selección</span>
                          </button>
                        </div>
                      </div>

                      {/* Bloque central: póster vertical clicable + info + burbujas + CTA */}
                      <div className="flex items-end gap-6">
                        {work.posterUrl && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenDetail(work);
                            }}
                            aria-label={`Abrir ficha de ${work.title}`}
                            className="shrink-0 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/25 transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={work.posterUrl}
                              alt={`Póster de ${work.title}`}
                              className="h-60 w-40 xl:h-64 xl:w-44 object-cover"
                            />
                          </button>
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

                    {/* Barra de progreso natural (15 s) que se pausa sin reiniciarse al hacer hover */}
                    <div className="relative z-10 px-7 pb-3 xl:px-8">
                      <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/12">
                        <span
                          key={`progress-${work.id}-${heroIndex}`}
                          style={{
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                          className="animate-hero-progress block h-full rounded-full bg-linear-to-r from-white/40 via-white/80 to-white shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  /* Panel plegado: edad y título compacto */
                  <div className="relative z-10 flex h-full flex-col items-center justify-between overflow-hidden p-3">
                    <div className="flex flex-col items-center">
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

        {/* Versión móvil y tablet (< lg): presencia cinematográfica equilibrada y limpia */}
        <div
          onClick={() => handleOpenDetail(featuredWork)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpenDetail(featuredWork);
            }
          }}
          role="button"
          tabIndex={0}
          className={`keep-dark relative overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br ${featuredWork.accentGradient} shadow-xl cursor-pointer lg:hidden`}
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
                  ? "opacity-50"
                  : "scale-110 blur-xs opacity-35",
              ].join(" ")}
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-950/65 to-black/35"
          />

          <div
            key={`mob-${featuredWork.id}`}
            style={{
              transform:
                dragOffsetX !== 0
                  ? `translate3d(${dragOffsetX}px, 0, 0)`
                  : undefined,
              opacity:
                dragOffsetX !== 0
                  ? Math.max(0.72, 1 - Math.abs(dragOffsetX) / 260)
                  : undefined,
            }}
            className={[
              "animate-fade-in relative z-10 p-5 space-y-4 will-change-transform",
              isDragging
                ? "transition-none"
                : "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            ].join(" ")}
          >
            <div className="flex items-end gap-4">
              {featuredWork.posterUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={featuredWork.posterUrl}
                  alt={`Póster de ${featuredWork.title}`}
                  className="h-36 w-24 sm:h-42 sm:w-28 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/25"
                />
              )}

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <AgeBadge ageGuidance={featuredWork.ageGuidance} size="xs" />
                </div>

                <h2 className="line-clamp-2 text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.75)]">
                  {featuredWork.title}
                </h2>

                <p className="truncate text-[11px] font-medium text-slate-300">
                  {featuredWork.year} · {featuredWork.genre}
                </p>

                <p className="line-clamp-2 text-xs leading-relaxed text-slate-200/85">
                  {featuredWork.synopsis}
                </p>
              </div>
            </div>

            {/* Burbujas compactas + botón de ficha */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {featuredSortedWarnings.length > 0 ? (
                  featuredSortedWarnings.map((w) => (
                    <EmojiBubble
                      key={w.warningId}
                      warningId={w.warningId}
                      intensity={w.intensity}
                      note={w.note}
                      size="xs"
                    />
                  ))
                ) : (
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-medium text-emerald-200">
                    🌿 Sin alertas
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 rounded-xl bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-950 shadow-md">
                <Info className="h-3.5 w-3.5" />
                <span>Ver ficha</span>
              </span>
            </div>

            {/* Indicadores discretos + botón aleatorio */}
            <div
              className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Cambiar obra destacada"
              >
                {heroWorks.map((w, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Ver ${w.title}`}
                      onClick={() => setHeroIndex(idx)}
                      className={[
                        "relative h-1.5 overflow-hidden rounded-full transition-all duration-300 cursor-pointer",
                        isCurrent
                          ? "w-8 bg-white/30"
                          : "w-1.5 bg-white/35 hover:bg-white/65",
                      ].join(" ")}
                    >
                      {isCurrent && (
                        <span
                          key={`mob-progress-${featuredWork.id}-${heroIndex}`}
                          style={{
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                          className="animate-hero-progress absolute inset-0 rounded-full bg-linear-to-r from-white/60 to-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={reshuffleHeroWorks}
                aria-label="Otra selección"
                title="Otra selección"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/40 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <Shuffle className="h-3 w-3" />
              </button>
            </div>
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
