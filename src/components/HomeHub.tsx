/**
 * @file HomeHub.tsx
 * @description Portada principal de CareMoji (`/`) renderizada como Server Component.
 * Presenta el sistema visual de burbujas de intensidad y da acceso directo a las
 * secciones de Catálogo (`/catalogo`), Simulador (`/simulador`) y Glosario (`/glosario`).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_LEVELS,
  MEDIA_TYPES,
  WARNING_CATEGORIES,
} from "@/data/warnings";
import { IntensityLevel, WarningId } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ArrowRight, BookOpen, LayoutGrid, SlidersHorizontal } from "lucide-react";

const FEATURED_SHORTCUTS = [
  { label: "Walt Disney", href: "/catalogo?estudio=Walt+Disney" },
  { label: "Warner Bros.", href: "/catalogo?estudio=Warner+Bros." },
  { label: "C. S. Pacat", href: "/catalogo?autor=C.+S.+Pacat" },
  { label: "Rebecca J. Caffery", href: "/catalogo?autor=Rebecca+J.+Caffery" },
  { label: "Mingwa", href: "/catalogo?autor=Mingwa" },
  { label: "Con cambio de tono", href: "/catalogo?cambioTono=true" },
];

export function HomeHub() {
  const countMap: Record<string, number> = {};
  for (const w of INITIAL_CATALOG) {
    countMap[w.mediaType] = (countMap[w.mediaType] ?? 0) + 1;
  }

  const countsByMedia = MEDIA_TYPES.map((m) => ({
    ...m,
    count: countMap[m.id] ?? 0,
  }));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a10]">
      <SiteHeader
        active="inicio"
        subtitle="Clasificador visual de advertencias de contenido"
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
        {/* Hero principal */}
        <section className="rounded-2xl border border-white/10 bg-[#0f131d] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.12]">
                Advertencias de contenido en burbujas de intensidad
              </h1>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
                Consulta sin spoilers la carga temática de cine, series,
                novelas, manga y cómics. Cada emoji identifica un tema y su
                burbuja indica la intensidad de 1 a 4 junto a la edad oficial
                española.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>Explorar catálogo ({INITIAL_CATALOG.length})</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/simulador"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-slate-300" />
                  <span>Abrir simulador</span>
                </Link>
                <Link
                  href="/glosario"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <BookOpen className="h-4 w-4 text-slate-300" />
                  <span>Glosario ({WARNING_CATEGORIES.length})</span>
                </Link>
              </div>
            </div>

            {/* Escala visual de las 4 burbujas */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3">
                {INTENSITY_LEVELS.map((lvl, idx) => {
                  const demo: WarningId[] = [
                    "terror",
                    "picante",
                    "salud_mental",
                    "violencia",
                  ];
                  return (
                    <div
                      key={lvl.level}
                      className="flex flex-col items-center rounded-xl border border-white/10 bg-black/30 p-4 text-center"
                    >
                      <EmojiBubble
                        warningId={demo[idx]}
                        intensity={lvl.level as IntensityLevel}
                        size="md"
                        showTooltip={false}
                      />
                      <span
                        className={`mt-2.5 text-xs font-semibold ${lvl.badgeText}`}
                      >
                        Nivel {lvl.level} · {lvl.label}
                      </span>
                      <span className="mt-0.5 text-[11px] leading-snug text-slate-400">
                        {lvl.description}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Secciones principales */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/catalogo"
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f131d] p-6 transition hover:border-white/25"
          >
            <div>
              <div className="flex items-center justify-between text-slate-400">
                <LayoutGrid className="h-4 w-4 text-slate-300" />
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-white" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Catálogo
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Filtra por formato, estudio, autoría, género, año, edad, emoji,
                intensidad y cambio de tono. Incluye Modo seguro y creación de
                fichas propias.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              <AgeBadge ageGuidance="7 → 16" size="xs" />
              <AgeBadge ageGuidance="12" size="xs" />
              <AgeBadge ageGuidance="18" size="xs" />
            </div>
          </Link>

          <Link
            href="/simulador"
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f131d] p-6 transition hover:border-white/25"
          >
            <div>
              <div className="flex items-center justify-between text-slate-400">
                <SlidersHorizontal className="h-4 w-4 text-slate-300" />
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-white" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Simulador
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Previsualiza la barra en estilo Liquid Glass o Línea rtve por
                canales. Alterna entre Modo Obras y Modo Personalizado con
                bloqueo automático por edad.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              <AgeBadge ageGuidance="TP" size="xs" />
              <AgeBadge ageGuidance="7" size="xs" />
              <AgeBadge ageGuidance="12" size="xs" />
              <AgeBadge ageGuidance="16" size="xs" />
              <AgeBadge ageGuidance="18" size="xs" />
            </div>
          </Link>

          <Link
            href="/glosario"
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f131d] p-6 transition hover:border-white/25"
          >
            <div>
              <div className="flex items-center justify-between text-slate-400">
                <BookOpen className="h-4 w-4 text-slate-300" />
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-white" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
                Glosario de {WARNING_CATEGORIES.length} emojis
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Consulta el significado de cada advertencia, prueba su burbuja
                del nivel 1 al 4 y revisa ejemplos concretos por formato.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1 text-sm">
              {WARNING_CATEGORIES.slice(0, 10).map((c) => (
                <span
                  key={c.id}
                  title={c.label}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-black/30"
                >
                  {c.emoji}
                </span>
              ))}
              <span className="flex h-7 items-center justify-center rounded-lg border border-white/10 bg-black/30 px-2 text-[11px] font-medium text-slate-400">
                +{WARNING_CATEGORIES.length - 10}
              </span>
            </div>
          </Link>
        </section>

        {/* Accesos rápidos por formato y estudio */}
        <section className="rounded-2xl border border-white/10 bg-[#0f131d] p-6 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Por formato
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {countsByMedia.map((m) => (
                <Link
                  key={m.id}
                  href={`/catalogo?formato=${m.id}`}
                  className="flex flex-col items-center rounded-xl border border-white/10 bg-black/25 p-3.5 text-center transition hover:border-white/25 hover:bg-white/[0.04]"
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className="mt-1.5 text-xs font-semibold text-white">
                    {m.label}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {m.count} obras
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Accesos rápidos
            </h3>
            <div className="flex flex-wrap gap-2">
              {FEATURED_SHORTCUTS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg border border-white/10 bg-black/25 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter sectionLabel="Clasificación visual de advertencias de contenido" />
    </div>
  );
}
