/**
 * @file HomeHub.tsx
 * @description Portada principal de CareMoji (`/`) con el Hero Acordeón de obras
 * destacadas, resumen del sistema visual de burbujas de intensidad y acceso
 * directo a Catálogo (`/catalogo`), Simulador (`/simulador`) y Glosario (`/glosario`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { INITIAL_CATALOG } from "@/data/catalog";
import {
  INTENSITY_LEVELS,
  WARNING_CATEGORIES,
} from "@/data/warnings";
import { IntensityLevel, MediaWork, WarningId } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import { GlossaryEmojiMarquee } from "./GlossaryEmojiMarquee";
import { HeroAccordion } from "./HeroAccordion";
import { SiteFooter } from "./SiteFooter";
import { ArrowRight, BookOpen, LayoutGrid, SlidersHorizontal } from "./Icons";

interface HomeHubProps {
  initialCatalog?: MediaWork[];
}

export function HomeHub({ initialCatalog = INITIAL_CATALOG }: HomeHubProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a10]">
      <main className="hig-container py-6 sm:py-8 lg:py-10 space-y-8 sm:space-y-10">
        {/* Hero Acordeón de obras destacadas */}
        <HeroAccordion works={initialCatalog} />

        {/* Presentación compacta del sistema y escala de 4 intensidades */}
        <section className="rounded-3xl border border-white/10 bg-[#0f131d] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl leading-[1.12]">
                Advertencias de contenido en burbujas de intensidad
              </h1>
              <p className="max-w-[58ch] text-xs sm:text-sm leading-relaxed text-slate-400">
                Consulta sin spoilers la carga temática de cine, series,
                novelas, manga y cómics. Cada emoji identifica un tema y su
                burbuja indica la intensidad de 1 a 4 junto a la clasificación
                oficial española por edad.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/catalogo"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition active:scale-[0.98] hover:bg-slate-200"
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>Explorar catálogo ({initialCatalog.length})</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/simulador"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/4 px-4.5 py-2.5 text-xs sm:text-sm font-medium text-slate-100 transition active:scale-[0.98] hover:border-white/30 hover:bg-white/8"
                >
                  <SlidersHorizontal className="h-4 w-4 text-slate-300" />
                  <span>Abrir simulador</span>
                </Link>
                <Link
                  href="/glosario"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/4 px-4.5 py-2.5 text-xs sm:text-sm font-medium text-slate-100 transition active:scale-[0.98] hover:border-white/30 hover:bg-white/8"
                >
                  <BookOpen className="h-4 w-4 text-slate-300" />
                  <span>Glosario ({WARNING_CATEGORIES.length})</span>
                </Link>
              </div>
            </div>

            {/* Escala visual de las 4 burbujas */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                      className="flex flex-col items-center rounded-2xl border border-white/10 bg-black/30 p-3.5 text-center"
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
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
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
                Explora por pósteres, carruseles y filtros avanzados por
                formato, estudio, autoría, género, año, edad, emoji, intensidad
                y cambio de tono. Incluye Modo seguro.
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
                Previsualiza la barra en Liquid Glass, Línea RTVE o Línea
                Atresmedia por canales. Alterna entre Modo Obras y Modo
                Personalizado con bloqueo automático por edad.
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
            <GlossaryEmojiMarquee />
          </Link>
        </section>
      </main>

      <SiteFooter sectionLabel="Clasificación visual de advertencias de contenido" />
    </div>
  );
}
