"use client";

/**
 * @file CatalogRail.tsx
 * @description Carrusel horizontal estilo Netflix / Prime Video para explorar filas
 * temáticas del catálogo con desplazamiento suave y botones laterales de navegación.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { memo, useRef } from "react";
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
    <section className="space-y-3 [content-visibility:auto] [contain-intrinsic-size:auto_360px]">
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
            aria-label={`Desplazar ${title} a la izquierda`}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label={`Desplazar ${title} a la derecha`}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carrusel horizontal con snap suave respetando los márgenes laterales */}
      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-4 pt-3"
      >
        {displayedWorks.map((work) => (
          <div
            key={work.id}
            className="w-72.5 sm:w-81.25 shrink-0 snap-start"
          >
            <WorkCard work={work} onSelect={onSelectWork} />
          </div>
        ))}

        {remaining > 0 && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="flex w-44 shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/3 px-4 text-center text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:bg-white/6 hover:text-white cursor-pointer"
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
