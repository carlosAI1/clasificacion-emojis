/**
 * @file HomeHub.tsx
 * @description Portada principal de CareMoji (`/`) renderizada como Server Component
 * (sin enviar `catalog.ts` al bundle del cliente). Presenta el sistema visual animado de
 * burbujas de intensidad y da acceso directo a las secciones independientes de
 * Catálogo (`/catalogo`), Simulador (`/simulador`) y Glosario (`/glosario`),
 * así como accesos rápidos por formato y estudio.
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
import { BrandLogo } from "./BrandLogo";
import { EmojiBubble } from "./EmojiBubble";
import { SiteFooter } from "./SiteFooter";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  Home,
  LayoutGrid,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const FEATURED_SHORTCUTS = [
  { label: "Walt Disney", href: "/catalogo?estudio=Walt+Disney" },
  { label: "Warner Bros.", href: "/catalogo?estudio=Warner+Bros." },
  { label: "C. S. Pacat", href: "/catalogo?autor=C.+S.+Pacat" },
  { label: "Rebecca J. Caffery", href: "/catalogo?autor=Rebecca+J.+Caffery" },
  { label: "Mingwa", href: "/catalogo?autor=Mingwa" },
  { label: "🔀 Con cambio de tono", href: "/catalogo?cambioTono=true" },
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
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fondo ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(244,63,94,0.14),transparent_50%)]"
      />

      {/* Cabecera responsive */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060812]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base font-bold tracking-tight text-white">
                CareMoji
              </span>
              <span className="hidden sm:block text-[11px] text-slate-400">
                Clasificador visual de advertencias de contenido
              </span>
            </div>
          </Link>

          <nav className="grid grid-cols-4 gap-1 sm:flex sm:flex-wrap sm:items-center sm:gap-2 w-full sm:w-auto">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-400/50 bg-indigo-500/25 px-2 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white">
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Inicio</span>
            </span>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
              <span className="truncate">Catálogo</span>
            </Link>
            <Link
              href="/simulador"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span className="truncate">Simulador</span>
            </Link>
            <Link
              href="/glosario"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
              <span className="truncate">Glosario</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
        {/* Hero principal */}
        <section className="animate-fade-in-up rounded-3xl border border-white/10 bg-slate-900/65 p-7 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Sistema visual sin spoilers
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
                Advertencias de contenido en{" "}
                <span className="bg-linear-to-r from-emerald-300 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                  burbujas de color
                </span>
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                Consulta al instante la intensidad emocional y temática de{" "}
                <strong className="text-white">
                  cine, series, novelas, manga y cómics
                </strong>
                . Cada emoji señala una advertencia y su burbuja coloreada
                muestra la intensidad de 1 a 4.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:bg-indigo-400"
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>Explorar catálogo ({INITIAL_CATALOG.length} obras)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/simulador"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-500/25 hover:text-white"
                >
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span>Simulador Liquid Glass</span>
                </Link>
                <Link
                  href="/glosario"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <BookOpen className="h-4 w-4 text-indigo-300" />
                  <span>Glosario de {WARNING_CATEGORIES.length} emojis</span>
                </Link>
              </div>
            </div>

            {/* Demostración de las 4 burbujas */}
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
                      className="animate-bubble-pop flex flex-col items-center rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-center transition duration-200 hover:border-white/25 hover:bg-slate-950"
                      style={{ animationDelay: `${idx * 80}ms` }}
                    >
                      <EmojiBubble
                        warningId={demo[idx]}
                        intensity={lvl.level as IntensityLevel}
                        size="md"
                        showTooltip={false}
                      />
                      <span
                        className={`mt-2.5 text-xs font-bold ${lvl.badgeText}`}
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

        {/* Tres secciones principales destacadas */}
        <section
          className="animate-fade-in-up grid grid-cols-1 gap-5 md:grid-cols-3"
          style={{ animationDelay: "100ms" }}
        >
          <Link
            href="/catalogo"
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-indigo-500/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 text-xs font-bold text-indigo-200">
                  <LayoutGrid className="h-4 w-4" />
                  Sección Catálogo
                </span>
                <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-300" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">
                Catálogo completo con filtros avanzados
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Filtra en un pop-up por año, categoría, estudio/editorial,
                autoría, género, edad orientativa, emoji, intensidad y cambio de
                tono. Incluye <strong className="text-emerald-200">Modo seguro</strong>{" "}
                y creador para añadir tus propias obras.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1">
                <SlidersHorizontal className="h-3 w-3 text-indigo-300" /> Pop-up
                de filtros
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1">
                <ShieldCheck className="h-3 w-3 text-emerald-300" /> Modo seguro
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1">
                <ArrowRightLeft className="h-3 w-3 text-amber-300" /> Cambio de
                tono
              </span>
            </div>
          </Link>

          <Link
            href="/simulador"
            className="group flex flex-col justify-between rounded-3xl border border-cyan-400/25 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/60 hover:bg-slate-900 hover:shadow-xl hover:shadow-cyan-500/15"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Nuevo · Simulador
                </span>
                <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-300" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">
                Barra Liquid Glass interactiva
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Visualiza el círculo de color con edad en{" "}
                <strong className="font-quicksand text-cyan-200">
                  Quicksand
                </strong>{" "}
                junto a las burbujas de intensidad. Alterna entre{" "}
                <strong className="text-white">Modo Obras</strong> y{" "}
                <strong className="text-white">Personalizado</strong> con
                bloqueo automático por edad.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
              <span className="font-quicksand inline-flex h-7 w-7 items-center justify-center rounded-full border border-orange-200/90 bg-orange-500 text-xs font-bold text-white shadow">
                16
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1">
                <Lock className="h-3 w-3 text-cyan-300" /> Bloqueo por edad
              </span>
            </div>
          </Link>

          <Link
            href="/glosario"
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-emerald-500/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200">
                  <BookOpen className="h-4 w-4" />
                  Sección Glosario
                </span>
                <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">
                Glosario detallado de los {WARNING_CATEGORIES.length} emojis
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Aprende qué significa cada emoji (incluido{" "}
                <strong className="text-white">🌶️ Picante</strong>), prueba
                interactivamente cómo cambia el color de su burbuja del nivel 1
                al 4 y revisa ejemplos concretos por formato.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5 text-base">
              {WARNING_CATEGORIES.map((c) => (
                <span
                  key={c.id}
                  title={c.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-950/70"
                >
                  {c.emoji}
                </span>
              ))}
            </div>
          </Link>
        </section>

        {/* Accesos rápidos por formato y por estudio/autor */}
        <section className="rounded-3xl border border-white/10 bg-slate-900/55 p-6 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Explorar por formato
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {countsByMedia.map((m) => (
                <Link
                  key={m.id}
                  href={`/catalogo?formato=${m.id}`}
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-center transition hover:border-indigo-400/50 hover:bg-slate-900"
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="mt-1.5 text-sm font-bold text-white">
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
              Accesos rápidos por estudio, autoría y destacados
            </h3>
            <div className="flex flex-wrap gap-2">
              {FEATURED_SHORTCUTS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-full border border-white/15 bg-slate-950/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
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
