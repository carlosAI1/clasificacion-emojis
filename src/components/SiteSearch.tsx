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
import { Search, X } from "lucide-react";

export const CATALOG_SEARCH_EVENT = "caremoji:catalog-search";

export function SiteSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const isCatalog = pathname === "/catalogo";

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  // Cierra el desplegable de sugerencias al hacer clic fuera o pulsar Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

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

  return (
    <div ref={containerRef} className="relative w-full lg:w-56 xl:w-64">
      <form onSubmit={handleSubmit} role="search" className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onFocus={() => {
            if (!isCatalog && query.trim()) setIsOpen(true);
          }}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Buscar obra, autor, estudio..."
          aria-label="Buscar en el catálogo"
          className="w-full rounded-xl border border-white/15 bg-white/4 py-1.5 pl-8.5 pr-7 text-xs text-white placeholder-slate-400 transition focus:border-indigo-400 focus:bg-slate-950/90 focus:outline-none"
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

      {/* Sugerencias rápidas cuando se busca desde fuera de /catalogo */}
      {!isCatalog && isOpen && query.trim().length > 0 && (
        <div className="animate-modal-pop absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/98 p-2 shadow-2xl">
          {quickResults.length > 0 ? (
            <div className="space-y-1">
              {quickResults.map((w) => {
                const media = MEDIA_TYPE_MAP[w.mediaType];
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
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
                  router.push(`/catalogo?q=${encodeURIComponent(query.trim())}`);
                }}
                className="mt-1 flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 py-1.5 text-[11px] font-semibold text-indigo-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Ver todos los resultados en Catálogo
              </button>
            </div>
          ) : (
            <p className="py-3 text-center text-xs text-slate-400">
              Sin coincidencias para «{query.trim()}»
            </p>
          )}
        </div>
      )}
    </div>
  );
}
