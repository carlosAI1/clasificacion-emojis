"use client";

/**
 * @file SiteSearch.tsx
 * @description Buscador global integrado en la cabecera (`SiteHeader`) desacoplado del
 * filtrado en vivo de `/catalogo`. Consulta `/api/search` (Neon Postgres) y muestra
 * tarjetas simplificadas de las obras directamente dentro del desplegable (póster, título,
 * formato, año, edad y 4 emojis principales), abriendo la ficha completa (`WorkDetailModal`)
 * vía `/api/works/[id]` sin abandonar la página actual.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import {
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  WARNING_MAP,
} from "@/data/warnings";
import type { SearchWorkItem } from "@/db/catalog";
import type { MediaWork } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { Search, X } from "./Icons";

const WorkDetailModal = dynamic(
  () => import("./WorkDetailModal").then((m) => m.WorkDetailModal),
  { ssr: false }
);

export const CATALOG_SEARCH_EVENT = "caremoji:catalog-search";

export function SiteSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const isCatalog = pathname === "/catalogo";

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [quickResults, setQuickResults] = useState<SearchWorkItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [selectedWork, setSelectedWork] = useState<MediaWork | null>(null);
  const [loadingWorkId, setLoadingWorkId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const isDropdownActive = isOpen || isMobileOpen;

  // Lee ?q= al navegar hacia /catalogo y escucha limpiezas desde CatalogExplorer
  useEffect(() => {
    if (isCatalog) {
      const params = new URLSearchParams(window.location.search);
      const urlQ = params.get("q") ?? "";
      if (urlQ) setQuery(urlQ);
    }

    const handleExternalSync = (e: Event) => {
      const detail = (e as CustomEvent<{ query: string; source?: string }>)
        .detail;
      if (detail && detail.source === "catalog") {
        setQuery(detail.query);
      }
    };

    window.addEventListener(CATALOG_SEARCH_EVENT, handleExternalSync);
    return () =>
      window.removeEventListener(CATALOG_SEARCH_EVENT, handleExternalSync);
  }, [isCatalog]);

  // Enfoca el campo al abrir el buscador móvil
  useEffect(() => {
    if (isMobileOpen) {
      mobileInputRef.current?.focus();
    }
  }, [isMobileOpen]);

  // Cierra el buscador móvil al cambiar de ruta
  useEffect(() => {
    setIsMobileOpen(false);
    setIsOpen(false);
  }, [pathname]);

  // Cierra desplegables al hacer clic fuera o pulsar Escape
  useEffect(() => {
    if (!isOpen && !isMobileOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setIsMobileOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !selectedWork) {
        setIsOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isMobileOpen, selectedWork]);

  const emitCatalogSearch = (value: string) => {
    window.dispatchEvent(
      new CustomEvent(CATALOG_SEARCH_EVENT, {
        detail: { query: value, source: "header" },
      })
    );
  };

  const handleChange = (value: string) => {
    setQuery(value);
    setIsOpen(true);
  };

  const handleClear = () => {
    setQuery("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setIsOpen(false);
    setIsMobileOpen(false);
    if (trimmed) {
      if (isCatalog) {
        emitCatalogSearch(trimmed);
      } else {
        router.push(`/catalogo?q=${encodeURIComponent(trimmed)}`);
      }
    } else if (!isCatalog) {
      router.push("/catalogo");
    }
  };

  const handleOpenWork = async (item: SearchWorkItem) => {
    setLoadingWorkId(item.id);
    try {
      const res = await fetch(`/api/works/${encodeURIComponent(item.id)}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { work?: MediaWork };
      if (data.work) {
        setIsOpen(false);
        setIsMobileOpen(false);
        setSelectedWork(data.work);
      }
    } catch {
      // Fallback: navega al catálogo filtrado por el título si falla el detalle
      setIsOpen(false);
      setIsMobileOpen(false);
      router.push(`/catalogo?q=${encodeURIComponent(item.title)}`);
    } finally {
      setLoadingWorkId(null);
    }
  };

  // Consulta en vivo `/api/search` (Neon Postgres) mientras el buscador esté abierto
  useEffect(() => {
    if (!isDropdownActive) return;

    const trimmed = query.trim();
    const controller = new AbortController();
    setIsSearching(true);
    setSearchError(false);

    const delay = trimmed.length === 0 ? 0 : 180;
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal, cache: "no-store" }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { results?: SearchWorkItem[] };
        setQuickResults(Array.isArray(data.results) ? data.results : []);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setQuickResults([]);
        setSearchError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, delay);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [isDropdownActive, query]);

  const renderQuickResults = () => {
    const trimmed = query.trim();

    if (isSearching && quickResults.length === 0) {
      return (
        <p className="py-4 text-center text-xs text-slate-400">
          Buscando obras en Neon…
        </p>
      );
    }

    if (searchError) {
      return (
        <p className="py-4 text-center text-xs text-rose-300">
          Error al consultar la base de datos
        </p>
      );
    }

    if (quickResults.length > 0) {
      return (
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 pb-1 pt-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {trimmed ? "Resultados" : "Obras destacadas"}
            </span>
            {isSearching && (
              <span className="text-[10px] text-slate-500">Actualizando…</span>
            )}
          </div>

          <div className="max-h-[58vh] space-y-1 overflow-y-auto overscroll-contain pr-0.5">
            {quickResults.map((w) => {
              const media = MEDIA_TYPE_MAP[w.mediaType];
              const isLoadingItem = loadingWorkId === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isLoadingItem}
                  onClick={() => handleOpenWork(w)}
                  className="group flex w-full items-center gap-2.5 rounded-xl border border-transparent px-2 py-1.5 text-left transition hover:border-white/10 hover:bg-white/7 disabled:opacity-60 cursor-pointer"
                >
                  {w.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={w.posterUrl}
                      alt=""
                      className="h-12 w-8 shrink-0 rounded-md object-cover ring-1 ring-white/15"
                    />
                  ) : (
                    <span className="flex h-12 w-8 shrink-0 items-center justify-center rounded-md bg-white/5 text-sm">
                      {media.emoji}
                    </span>
                  )}

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="truncate text-xs font-bold text-white transition-colors group-hover:text-amber-200">
                      {w.title}
                    </p>
                    <p className="truncate text-[10.5px] text-slate-400">
                      {media.emoji} {media.singularLabel} · {w.year}
                    </p>
                    {w.warnings.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                        {w.warnings.map((warn) => {
                          const cat = WARNING_MAP[warn.warningId];
                          const lvl = INTENSITY_MAP[warn.intensity];
                          return (
                            <span
                              key={warn.warningId}
                              title={`${cat.label} (${lvl.label})`}
                              className={`inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.2 text-[10px] leading-tight ${lvl.badgeBg} ${lvl.badgeText}`}
                            >
                              <span>{cat.emoji}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="shrink-0">
                    <AgeBadge ageGuidance={w.ageGuidance} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>

          {trimmed && (
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsMobileOpen(false);
                if (isCatalog) {
                  emitCatalogSearch(trimmed);
                } else {
                  router.push(`/catalogo?q=${encodeURIComponent(trimmed)}`);
                }
              }}
              className="caremoji-accent-surface mt-1.5 flex w-full items-center justify-center rounded-xl py-1.5 text-[11px] font-semibold text-white transition cursor-pointer"
            >
              Ver todos los resultados en Catálogo
            </button>
          )}
        </div>
      );
    }

    return (
      <p className="py-4 text-center text-xs text-slate-400">
        Sin coincidencias para «{trimmed}»
      </p>
    );
  };

  return (
    <>
      <div
        ref={containerRef}
        className="lg:relative lg:w-52 lg:focus-within:w-64 xl:w-60 xl:focus-within:w-72 lg:transition-[width] lg:duration-300 lg:ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        {/* Botón de icono de búsqueda para móvil (< lg) */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((v) => !v)}
          aria-label={isMobileOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
          aria-expanded={isMobileOpen}
          title="Buscar"
          className={[
            "relative inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-92 cursor-pointer lg:hidden",
            isMobileOpen
              ? "border-white/30 bg-white/15 text-white"
              : "border-white/10 bg-white/6 text-slate-200 hover:border-white/25 hover:bg-white/12 hover:text-white",
          ].join(" ")}
        >
          {isMobileOpen ? (
            <X className="h-4 w-4 text-white" />
          ) : (
            <Search className="h-4 w-4 text-slate-200" />
          )}
          {!isMobileOpen && query.trim().length > 0 && (
            <span
              aria-label="Búsqueda activa"
              className="caremoji-accent-dot absolute right-1.5 top-1.5 h-2 w-2 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.8)]"
            />
          )}
        </button>

        {/* Panel desplegable de búsqueda en móvil (< lg) */}
        {isMobileOpen && (
          <div className="animate-modal-pop absolute inset-x-0 top-full z-50 border-b border-white/10 bg-[#080a10]/94 py-3 shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="hig-container">
              <form onSubmit={handleSubmit} role="search" className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={mobileInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder="Buscar obra, autor, estudio..."
                  aria-label="Buscar en el catálogo"
                  className="min-h-11 w-full rounded-full border border-white/15 bg-white/6 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-400 transition focus:border-white/30 focus:bg-slate-950/90 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </form>

              <div className="mt-2.5 overflow-hidden rounded-2xl border border-white/12 bg-slate-950/96 p-2 shadow-2xl backdrop-blur-xl">
                {renderQuickResults()}
              </div>
            </div>
          </div>
        )}

        {/* Buscador inline en escritorio (lg+) estilo píldora de cristal */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="relative hidden lg:block"
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Buscar obras..."
            aria-label="Buscar en el catálogo"
            className="w-full rounded-full border border-white/10 bg-white/5 py-1.5 pl-9 pr-8 text-xs text-white placeholder-slate-400 transition hover:border-white/20 hover:bg-white/8 focus:border-white/30 focus:bg-slate-950/90 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>

        {/* Desplegable con versión simplificada de obras en escritorio */}
        {isOpen && (
          <div className="animate-modal-pop absolute right-0 top-full z-50 mt-2 hidden w-88 xl:w-96 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/98 p-2 shadow-2xl backdrop-blur-xl lg:block">
            {renderQuickResults()}
          </div>
        )}
      </div>

      {/* Pop-up de obra directo desde el buscador */}
      {selectedWork && (
        <WorkDetailModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </>
  );
}
