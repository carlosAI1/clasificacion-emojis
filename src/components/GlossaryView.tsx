"use client";

/**
 * @file GlossaryView.tsx
 * @description Sección independiente de glosario detallado de emojis y burbujas de intensidad.
 * Permite probar interactivamente los 4 colores de intensidad sobre cada una de las 12 advertencias,
 * consultar ejemplos concretos por nivel y saltar al catálogo filtrado por ese emoji.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useMemo, useState } from "react";
import Link from "next/link";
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
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Home,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function GlossaryView() {
  const [query, setQuery] = useState("");
  const [previewLevels, setPreviewLevels] = useState<
    Partial<Record<WarningId, IntensityLevel>>
  >({
    violencia: 3,
    terror: 2,
    sexual: 3,
    desnudez: 2,
    picante: 2,
    lenguaje: 2,
    sustancias: 2,
    salud_mental: 3,
    abuso: 3,
    estimulos: 2,
    guerra: 3,
    muerte: 3,
    secuestro_esclavitud: 3,
    tortura: 3,
    bdsm: 2,
  });

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WARNING_CATEGORIES;
    return WARNING_CATEGORIES.filter((cat) => {
      const examplesText = Object.values(cat.levelExamples).join(" ");
      const haystack =
        `${cat.emoji} ${cat.label} ${cat.shortLabel} ${cat.description} ${cat.formatNotes} ${examplesText}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const setLevel = (id: WarningId, level: IntensityLevel) => {
    setPreviewLevels((prev) => ({ ...prev, [id]: level }));
  };

  const cycleLevel = (id: WarningId) => {
    setPreviewLevels((prev) => {
      const current = prev[id] ?? 2;
      const next = (current < 4 ? current + 1 : 1) as IntensityLevel;
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fondo ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.12),transparent_50%)]"
      />

      {/* Barra de navegación responsive */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060812]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base font-bold tracking-tight text-white">
                CareMoji · Glosario
              </span>
              <span className="hidden sm:block text-[11px] text-slate-400">
                Guía detallada de los {WARNING_CATEGORIES.length} emojis y sus
                burbujas de intensidad
              </span>
            </div>
          </Link>

          <nav className="grid grid-cols-4 gap-1 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5 w-full sm:w-auto">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Inicio</span>
            </Link>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Catálogo</span>
            </Link>
            <Link
              href="/simulador"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-500/15 hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span className="truncate">Simulador</span>
            </Link>
            <span className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-400/50 bg-indigo-500/25 px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-white">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Glosario</span>
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Botón visible para volver a Inicio */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a Inicio</span>
          </Link>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Ir al Catálogo</span>
          </Link>
        </div>

        {/* Cabecera explicativa */}
        <section className="animate-fade-in-up rounded-3xl border border-white/10 bg-slate-900/65 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
              Guía de referencia visual
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Glosario detallado de{" "}
              <span className="bg-linear-to-r from-emerald-300 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                emojis y burbujas
              </span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-300">
              Cada advertencia se compone de un <strong className="text-white">emoji</strong>{" "}
              (el tema) y una <strong className="text-white">burbuja de color</strong>{" "}
              (la intensidad de 1 a 4). Este sistema unificado se aplica por igual a{" "}
              {MEDIA_TYPES.map((m) => `${m.emoji} ${m.label}`).join(", ")}.
            </p>
          </div>

          {/* Escala de 4 colores */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INTENSITY_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4"
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold text-slate-950 ${lvl.barColor} ${lvl.bubbleBorder}`}
                >
                  {lvl.level}
                </span>
                <div>
                  <span className={`block text-sm font-bold ${lvl.badgeText}`}>
                    {lvl.dotEmoji} {lvl.label} (Nivel {lvl.level})
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {lvl.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Aviso sobre el Modo seguro */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-100">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
            <p className="leading-relaxed">
              <strong className="text-white">Cómo actúa el Modo seguro:</strong>{" "}
              cuando lo activas en el catálogo, se ocultan automáticamente todas
              las obras que alcancen intensidad{" "}
              <strong className="text-rose-200">Extrema (4/4)</strong> en
              cualquier categoría, las que tengan{" "}
              <strong className="text-orange-200">🔞 Sexual</strong>,{" "}
              <strong className="text-orange-200">🫣 Desnudez</strong>,{" "}
              <strong className="text-orange-200">🌶️ Picante</strong>,{" "}
              <strong className="text-orange-200">🪢 BDSM</strong> o{" "}
              <strong className="text-orange-200">⛓️ Cautiverio</strong> en nivel{" "}
              <strong className="text-white">Intenso o superior (≥ 3/4)</strong>,
              así como <strong className="text-amber-200">🔪 Tortura</strong> en
              nivel <strong className="text-white">Moderado o superior (≥ 2/4)</strong>.
            </p>
          </div>
        </section>

        {/* Buscador del glosario */}
        <section className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar emoji, tema o ejemplo..."
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 py-2.5 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <p className="text-xs text-slate-400">
            Pulsa sobre cualquier burbuja para previsualizar cómo cambia su color
            entre los 4 niveles.
          </p>
        </section>

        {/* Tarjetas detalladas de cada emoji */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredCategories.map((cat) => {
            const currentLevel = previewLevels[cat.id] ?? 2;
            return (
              <article
                key={cat.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/75 p-5 sm:p-6 shadow-xl"
              >
                <div>
                  {/* Cabecera de la categoría con burbuja interactiva */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <EmojiBubble
                        warningId={cat.id}
                        intensity={currentLevel}
                        size="lg"
                        showTooltip={false}
                        onClick={() => cycleLevel(cat.id)}
                      />
                      <div>
                        <h2 className="text-lg font-bold text-white">
                          {cat.label}
                        </h2>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    {/* Selector de nivel de prueba */}
                    <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/75 p-1">
                      {INTENSITY_LEVELS.map((lvl) => {
                        const active = currentLevel === lvl.level;
                        return (
                          <button
                            key={lvl.level}
                            type="button"
                            onClick={() => setLevel(cat.id, lvl.level)}
                            title={`Probar nivel ${lvl.label}`}
                            className={[
                              "flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition cursor-pointer",
                              active
                                ? "bg-white/15 text-white"
                                : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                            ].join(" ")}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${lvl.barColor}`}
                            />
                            <span>{lvl.level}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desglose detallado de los 4 niveles */}
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {INTENSITY_LEVELS.map((lvl) => {
                      const highlighted = currentLevel === lvl.level;
                      return (
                        <button
                          key={lvl.level}
                          type="button"
                          onClick={() => setLevel(cat.id, lvl.level)}
                          className={[
                            "rounded-2xl border p-3 text-left transition cursor-pointer",
                            highlighted
                              ? `${lvl.badgeBg} ring-1 ${lvl.ringColor}`
                              : "border-white/5 bg-slate-950/60 hover:border-white/15",
                          ].join(" ")}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-bold ${lvl.badgeText}`}
                            >
                              {lvl.dotEmoji} {lvl.label} ({lvl.level}/4)
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                            {cat.levelExamples[lvl.level]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nota por formatos y enlace directo al catálogo */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <p className="flex-1 text-[11px] leading-snug text-slate-400">
                    <strong className="text-slate-300">En formatos:</strong>{" "}
                    {cat.formatNotes}
                  </p>
                  <Link
                    href={`/catalogo?emoji=${cat.id}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 text-[11px] font-semibold text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
                  >
                    <span>Ver obras</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <SiteFooter sectionLabel="Glosario de advertencias por emoji" />
    </div>
  );
}
