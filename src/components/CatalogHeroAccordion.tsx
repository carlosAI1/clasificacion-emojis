"use client";

/**
 * @file CatalogHeroAccordion.tsx
 * @description Banner cinematográfico tipo acordeón horizontal expandible:
 * la obra activa ocupa el plano principal mientras las próximas obras se muestran
 * como paneles laterales con sus títulos en vertical, rotando automáticamente cada 5 s.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useRef } from "react";
import { INTENSITY_MAP, MEDIA_TYPE_MAP, getMaxIntensity } from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import {
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  Shuffle,
  Sparkles,
} from "lucide-react";

interface CatalogHeroAccordionProps {
  works: MediaWork[];
  activeIndex: number;
  isPaused: boolean;
  onTogglePause: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onSelectWork: (work: MediaWork) => void;
  onReshuffle: () => void;
}

export const CatalogHeroAccordion = memo(function CatalogHeroAccordion({
  works,
  activeIndex,
  isPaused,
  onTogglePause,
  onChangeIndex,
  onSelectWork,
  onReshuffle,
}: CatalogHeroAccordionProps) {
  const touchStartX = useRef<number | null>(null);

  if (works.length === 0) return null;

  const safeIndex = activeIndex % works.length;
  const activeWork = works[safeIndex];
  const activeSortedWarnings = [...activeWork.warnings].sort(
    (a, b) => b.intensity - a.intensity
  );

  const goPrev = () =>
    onChangeIndex((safeIndex - 1 + works.length) % works.length);
  const goNext = () => onChangeIndex((safeIndex + 1) % works.length);

  return (
    <section
      aria-label="Obras destacadas"
      aria-roledescription="carousel"
      className="w-full"
    >
      {/* Anuncio accesible para lectores de pantalla al cambiar de obra */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Destacado {safeIndex + 1} de {works.length}: {activeWork.title},{" "}
        {MEDIA_TYPE_MAP[activeWork.mediaType].singularLabel} ({activeWork.year})
      </span>
      {/* ==================== ESCRITORIO (lg+): Acordeón expandible con títulos en vertical ==================== */}
      <div className="hidden lg:flex h-102.5 xl:h-110 w-full gap-2.5">
        {works.map((work, idx) => {
          const isActive = idx === safeIndex;
          const media = MEDIA_TYPE_MAP[work.mediaType];
          const sortedWarnings = [...work.warnings].sort(
            (a, b) => b.intensity - a.intensity
          );
          const maxIntensity = getMaxIntensity(work.warnings);
          const maxConfig = maxIntensity ? INTENSITY_MAP[maxIntensity] : null;
          const slideNumber = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={work.id}
              data-active={isActive}
              role={isActive ? undefined : "button"}
              tabIndex={isActive ? undefined : 0}
              aria-label={
                isActive ? undefined : `Ver destacado ${idx + 1}: ${work.title}`
              }
              onClick={() => {
                if (!isActive) onChangeIndex(idx);
              }}
              onKeyDown={(e) => {
                if (!isActive && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onChangeIndex(idx);
                }
              }}
              className={[
                "hero-accordion-panel keep-dark group relative h-full min-w-15 overflow-hidden rounded-3xl border bg-linear-to-br shadow-2xl",
                work.accentGradient,
                isActive
                  ? "border-white/25 cursor-default"
                  : "border-white/12 cursor-pointer hover:border-white/30",
              ].join(" ")}
            >
              {/* Viñetas cinematográficas con fundido cruzado suave */}
              <div
                aria-hidden="true"
                className={[
                  "pointer-events-none absolute inset-0 bg-linear-to-r from-slate-950/92 via-slate-950/60 to-slate-950/20 transition-opacity duration-500",
                  isActive ? "opacity-100" : "opacity-0",
                ].join(" ")}
              />
              <div
                aria-hidden="true"
                className={[
                  "pointer-events-none absolute inset-0 bg-slate-950/55 transition-opacity duration-500 group-hover:bg-slate-950/35",
                  isActive ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/90 via-transparent to-black/25"
              />

              {/* ESTADO CONTRAÍDO: Número + edad circular + título en vertical */}
              <div
                className={[
                  "absolute inset-0 z-10 flex flex-col items-center justify-between py-5 px-2",
                  isActive
                    ? "pointer-events-none opacity-0 transition-opacity duration-150"
                    : "opacity-100 transition-opacity duration-300 delay-300",
                ].join(" ")}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="font-quicksand text-[11px] font-bold tracking-widest text-white/60">
                    {slideNumber}
                  </span>
                  <AgeBadge
                    ageGuidance={work.ageGuidance}
                    size="xs"
                    orientation="vertical"
                  />
                </div>

                <div className="flex flex-1 items-center justify-center overflow-hidden py-3">
                  <span className="hero-vertical-title max-h-60 truncate text-xs xl:text-sm font-bold uppercase tracking-[0.18em] text-white/85 transition-colors duration-200 group-hover:text-white">
                    {work.title}
                  </span>
                </div>

                <span className="text-sm opacity-80" aria-hidden="true">
                  {media.emoji}
                </span>
              </div>

              {/* ESTADO EXPANDIDO (ACTIVO): Contenido con ancho mínimo fijo para evitar reflow al plegarse */}
              <div
                className={[
                  "absolute inset-0 z-10 flex h-full min-w-150 xl:min-w-185 flex-col justify-between p-8 xl:p-10",
                  isActive
                    ? "opacity-100 translate-y-0 transition-[opacity,transform] duration-400 delay-200 ease-out pointer-events-auto"
                    : "opacity-0 translate-y-2 transition-[opacity,transform] duration-150 ease-in pointer-events-none",
                ].join(" ")}
              >
                {/* Fila superior: badges + contador */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Sparkles className="h-3 w-3 text-amber-300" />
                      <span>
                        {slideNumber} / {String(works.length).padStart(2, "0")}{" "}
                        · {media.label}
                      </span>
                    </span>
                    <AgeBadge ageGuidance={work.ageGuidance} size="sm" />
                    {work.segments && work.segments.length >= 2 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                        <ArrowRightLeft className="h-3 w-3" />
                        <span>Cambio de tono</span>
                      </span>
                    )}
                    {maxConfig && (
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
                      >
                        Pico: {maxConfig.label}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onReshuffle();
                    }}
                    title="Generar otra selección aleatoria de 6 obras"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white/90 transition hover:bg-white/15 hover:text-white cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Otra selección</span>
                  </button>
                </div>

                {/* Cuerpo central: título, metadatos, sinopsis y burbujas */}
                <div className="max-w-2xl space-y-3.5">
                  <div>
                    <h1 className="line-clamp-2 text-3xl xl:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
                      {work.title}
                    </h1>
                    <p className="mt-2 text-xs xl:text-sm font-medium text-slate-300">
                      {work.year} · {work.creator}
                      {work.studio ? ` · ${work.studio}` : ""} · {work.genre}
                    </p>
                  </div>

                  <p className="line-clamp-2 xl:line-clamp-3 text-xs xl:text-sm leading-relaxed text-slate-200/90">
                    {work.synopsis}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {sortedWarnings.slice(0, 6).map((w) => (
                      <EmojiBubble
                        key={w.warningId}
                        warningId={w.warningId}
                        intensity={w.intensity}
                        note={w.note}
                        size="sm"
                        showTooltip={false}
                      />
                    ))}
                  </div>
                </div>

                {/* Pie de acciones */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectWork(work);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-slate-200 cursor-pointer"
                  >
                    <Info className="h-4 w-4" />
                    <span>Ver ficha sin spoilers</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePause();
                      }}
                      aria-label={
                        isPaused
                          ? "Reanudar rotación automática"
                          : "Pausar rotación automática"
                      }
                      aria-pressed={isPaused}
                      title={isPaused ? "Reanudar rotación" : "Pausar rotación"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/20 cursor-pointer"
                    >
                      {isPaused ? (
                        <Play className="h-3.5 w-3.5" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goPrev();
                      }}
                      aria-label="Destacado anterior"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/20 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goNext();
                      }}
                      aria-label="Siguiente destacado"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-white/20 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Barra inferior de progreso automático (5 s) solo en el panel activo */}
              {isActive && !isPaused && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1 bg-white/15"
                >
                  <span
                    key={`progress-${work.id}-${safeIndex}`}
                    className="animate-hero-progress block h-full w-full bg-white/90"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ==================== MÓVIL / TABLET (< lg): Banner accesible con gestos y controles táctiles ==================== */}
      <div className="lg:hidden">
        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
          className={`keep-dark relative flex min-h-85 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br ${activeWork.accentGradient} p-5 sm:p-6 shadow-2xl transition-colors duration-500`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-slate-950/92 via-slate-950/65 to-slate-950/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/90 via-transparent to-black/30"
          />

          <div
            key={activeWork.id}
            className="animate-fade-in relative z-10 space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  <span>
                    {safeIndex + 1}/{works.length} ·{" "}
                    {MEDIA_TYPE_MAP[activeWork.mediaType].label}
                  </span>
                </span>
                <AgeBadge ageGuidance={activeWork.ageGuidance} size="sm" />
              </div>

              <button
                type="button"
                onClick={onTogglePause}
                aria-label={
                  isPaused
                    ? "Reanudar rotación automática"
                    : "Pausar rotación automática"
                }
                aria-pressed={isPaused}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" />
                ) : (
                  <Pause className="h-4 w-4" />
                )}
              </button>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                {activeWork.title}
              </h1>
              <p className="mt-1 text-xs text-slate-200/90">
                {activeWork.year} · {activeWork.creator} · {activeWork.genre}
              </p>
            </div>

            <p className="line-clamp-3 text-xs sm:text-sm leading-relaxed text-slate-100/90">
              {activeWork.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {activeSortedWarnings.slice(0, 5).map((w) => (
                <EmojiBubble
                  key={w.warningId}
                  warningId={w.warningId}
                  intensity={w.intensity}
                  note={w.note}
                  size="sm"
                  showTooltip={false}
                />
              ))}
            </div>
          </div>

          {/* Controles táctiles accesibles (área >= 40px) */}
          <div className="relative z-10 mt-5 space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectWork(activeWork)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                >
                  <Info className="h-4 w-4" />
                  <span>Ver ficha</span>
                </button>
                <button
                  type="button"
                  onClick={onReshuffle}
                  aria-label="Generar otra selección aleatoria de destacados"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <Shuffle className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Obra destacada anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente obra destacada"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Indicadores de diapositiva accesibles */}
            <div
              className="flex items-center justify-center gap-1.5"
              role="tablist"
              aria-label="Seleccionar obra destacada"
            >
              {works.map((w, idx) => {
                const isCurrent = idx === safeIndex;
                return (
                  <button
                    key={w.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Destacado ${idx + 1} de ${works.length}: ${w.title}`}
                    onClick={() => onChangeIndex(idx)}
                    className="flex h-6 items-center justify-center px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full cursor-pointer"
                  >
                    <span
                      className={[
                        "relative block h-1.5 overflow-hidden rounded-full transition-all duration-300",
                        isCurrent ? "w-8 bg-white/30" : "w-2 bg-white/40",
                      ].join(" ")}
                    >
                      {isCurrent && !isPaused && (
                        <span
                          key={`mobile-progress-${activeWork.id}-${safeIndex}`}
                          className="animate-hero-progress absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      {isCurrent && isPaused && (
                        <span className="absolute inset-0 rounded-full bg-white" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
