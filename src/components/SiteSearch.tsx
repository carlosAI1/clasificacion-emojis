"use client";

/**
 * @file SiteSearch.tsx
 * @description Buscador global integrado en la cabecera (`SiteHeader`). En `/catalogo`
 * filtra el catálogo en tiempo real mediante eventos personalizados y `?q=`; en el
 * resto de páginas ofrece sugerencias rápidas con póster y navega a `/catalogo?q=...`.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { INITIAL_CATALOG } from "@/data/catalog";
import { MEDIA_TYPE_MAP } from "@/data/warnings";
import { AgeBadge } from "./AgeBadge";
import { Search, X } from "./Icons";

export const CATALOG_SEARCH_EVENT = "caremoji:catalog-search";

export function SiteSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const isCatalog = pathname === "/catalogo";

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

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
      if (e.key === "Escape") {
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
  }, [isOpen, isMobileOpen]);

  const emitCatalogSearch = (value: string) => {
    window.dispatchEvent(
      new CustomEvent(CATALOG_SEARCH_EVENT, {
        detail: { query: value, source: "header" },
      })
    );
  };

  const handleChange = (value: string) => {
    setQuery(value);
    if (isCatalog) {
      emitCatalogSearch(value);
    } else {
      setIsOpen(value.trim().length > 0);
    }
  };

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
    if (isCatalog) {
      emitCatalogSearch("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setIsOpen(false);
    setIsMobileOpen(false);
    if (isCatalog) {
      emitCatalogSearch(trimmed);
    } else if (trimmed) {
      router.push(`/catalogo?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/catalogo");
    }
  };

  const quickResults = useMemo(() => {
    if (isCatalog) return [];
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return INITIAL_CATALOG.filter((w) =>
      `${w.title} ${w.creator} ${w.studio ?? ""} ${w.genre} ${w.year}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 6);
  }, [isCatalog, query]);

  const renderQuickResults = () => {
    if (quickResults.length > 0) {
      return (
        <div className="space-y-1">
          {quickResults.map((w) => {
            const media = MEDIA_TYPE_MAP[w.mediaType];
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsMobileOpen(false);
                  setQuery(w.title);
                  router.push(`/catalogo?q=${encodeURIComponent(w.title)}`);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-white/8 cursor-pointer"
              >
                {w.posterUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={w.posterUrl}
                    alt=""
                    className="h-10 w-7 shrink-0 rounded-md object-cover ring-1 ring-white/15"
                  />
                ) : (
                  <span className="flex h-10 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 text-sm">
                    {media.emoji}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {w.title}
                  </p>
                  <p className="truncate text-[10.5px] text-slate-400">
                    {media.singularLabel} · {w.year}
                  </p>
                </div>
                <AgeBadge ageGuidance={w.ageGuidance} size="xs" />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setIsMobileOpen(false);
              router.push(`/catalogo?q=${encodeURIComponent(query.trim())}`);
            }}
            className="caremoji-accent-surface mt-1 flex w-full items-center justify-center rounded-xl border border-white/15 py-1.5 text-[11px] font-semibold text-white transition hover:border-white/30 cursor-pointer"
          >
            Ver todos los resultados en Catálogo
          </button>
        </div>
      );
    }

    return (
      <p className="py-3 text-center text-xs text-slate-400">
        Sin coincidencias para «{query.trim()}»
      </p>
    );
  };

  return (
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

            {!isCatalog && query.trim().length > 0 && (
              <div className="mt-2.5 overflow-hidden rounded-2xl border border-white/12 bg-slate-950/96 p-2 shadow-2xl backdrop-blur-xl">
                {renderQuickResults()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Buscador inline en escritorio (lg+) estilo píldora de cristal */}
      <form onSubmit={handleSubmit} role="search" className="relative hidden lg:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onFocus={() => {
            if (!isCatalog && query.trim()) setIsOpen(true);
          }}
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

      {/* Sugerencias rápidas en escritorio cuando se busca desde fuera de /catalogo */}
      {!isCatalog && isOpen && query.trim().length > 0 && (
        <div className="animate-modal-pop absolute left-0 right-0 top-full z-50 mt-2 hidden overflow-hidden rounded-2xl border border-white/15 bg-slate-950/98 p-2 shadow-2xl lg:block">
          {renderQuickResults()}
        </div>
      )}
    </div>
  );
}
