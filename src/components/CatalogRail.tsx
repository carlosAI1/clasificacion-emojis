"use client";

/**
 * @file CatalogRail.tsx
 * @description Carrusel horizontal de pósteres estilo plataforma de streaming para
 * explorar filas temáticas del catálogo con desplazamiento suave, botones laterales
 * reactivos sincronizados con `ResizeObserver` y soporte completo en modo claro y oscuro.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { MediaWork } from "@/types/content";
import { WorkCard } from "./WorkCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CatalogRailProps {
  title: string;
  emoji?: string;
  count: number;
  works: MediaWork[];
  onSelectWork: (work: MediaWork) => void;
  onViewAll?: () => void;
}

const MAX_RAIL_ITEMS = 10;

export const CatalogRail = memo(function CatalogRail({
  title,
  emoji,
  count,
  works,
  onSelectWork,
  onViewAll,
}: CatalogRailProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      updateScrollState();
    });
  }, [updateScrollState]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollState();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateScrollState())
        : null;
    observer?.observe(el);

    window.addEventListener("resize", updateScrollState);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, works.length]);

  if (works.length === 0) return null;

  const displayedWorks = works.slice(0, MAX_RAIL_ITEMS);
  const remaining = works.length - displayedWorks.length;

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-2">
      {/* Cabecera de la fila */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {emoji && <span className="text-lg shrink-0">{emoji}</span>}
          <h2 className="truncate text-base sm:text-lg font-bold tracking-tight text-white">
            {title}
          </h2>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-400">
            {count}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="mr-1 inline-flex items-center gap-0.5 text-xs font-semibold text-indigo-300 transition hover:text-white cursor-pointer"
            >
              <span>Ver todo</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canScrollLeft}
            aria-label={`Desplazar ${title} a la izquierda`}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canScrollRight}
            aria-label={`Desplazar ${title} a la derecha`}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carrusel horizontal con espacio suficiente para la escala y sombra al hacer hover */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar touch-scroll-x -mx-3 -mb-4 flex snap-x snap-proximity items-stretch gap-3.5 sm:gap-4 overflow-x-auto scroll-px-3 px-3 pb-7 pt-3"
      >
        {displayedWorks.map((work) => (
          <div
            key={work.id}
            className="w-44 sm:w-48 lg:w-52 shrink-0 snap-start"
          >
            <WorkCard
              work={work}
              onSelect={onSelectWork}
              showWarnings={false}
            />
          </div>
        ))}

        {remaining > 0 && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="flex w-36 sm:w-40 shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/3 px-4 text-center text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:bg-white/6 hover:text-white cursor-pointer"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <ChevronRight className="h-5 w-5" />
            </span>
            <span>Ver {remaining} más</span>
          </button>
        )}
      </div>
    </section>
  );
});
