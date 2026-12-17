"use client";

import {
  EMOJI_CATEGORIES,
  EMOJI_CLUSTERS,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { EmojiGroupId, MediaItem, Severity } from "@/types/content";
import { ArrowRight } from "lucide-react";

interface EmojiGlossaryProps {
  catalog: MediaItem[];
  onExploreCategory: (categoryId: EmojiGroupId) => void;
}

const SEVERITY_ORDER: Severity[] = ["leve", "moderado", "intenso", "extremo"];

export function EmojiGlossary({
  catalog,
  onExploreCategory,
}: EmojiGlossaryProps) {
  return (
    <div className="space-y-8">
      {/* Severity scale legend */}
      <section className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-white">
          Escala de intensidad por color
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Cada emoji de advertencia se acompaña de un indicador de intensidad
          para ayudarte a decidir rápidamente si una obra se ajusta a tu
          sensibilidad.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SEVERITY_ORDER.map((sevKey) => {
            const sev = SEVERITY_META[sevKey];
            const descriptions: Record<Severity, string> = {
              leve: "Menciones breves, referencias indirectas o escenas muy estilizadas.",
              moderado:
                "Presencia notable en escenas puntuales, sin excesivo detalle gráfico.",
              intenso:
                "Escenas frecuentes, emocionalmente duras o visualmente explícitas.",
              extremo:
                "Tema central, contenido muy gráfico o potencialmente muy perturbador.",
            };
            return (
              <div
                key={sevKey}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg" aria-hidden="true">
                    {sev.emoji}
                  </span>
                  <span className={`text-sm font-semibold ${sev.textClasses}`}>
                    {sev.label}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {descriptions[sevKey]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Decentralized emoji category clusters */}
      <div className="space-y-8">
        {EMOJI_CLUSTERS.map((cluster) => {
          const clusterCats = EMOJI_CATEGORIES.filter(
            (c) => c.clusterId === cluster.id
          );
          return (
            <section key={cluster.id} className="space-y-3.5">
              <div>
                <h2 className="text-base font-bold text-white sm:text-lg">
                  {cluster.label}
                </h2>
                <p className="text-xs text-zinc-400">{cluster.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {clusterCats.map((cat) => {
                  const matching = catalog.filter((item) =>
                    item.warnings.some((w) => w.categoryId === cat.id)
                  );
                  const cineCount = matching.filter(
                    (m) => m.type === "cine"
                  ).length;
                  const serieCount = matching.filter(
                    (m) => m.type === "serie"
                  ).length;
                  const novelaCount = matching.filter(
                    (m) => m.type === "novela"
                  ).length;

                  return (
                    <div
                      key={cat.id}
                      className={`flex flex-col justify-between rounded-3xl border bg-linear-to-br p-5 ${cat.cardBorderClasses}`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950/80 text-2xl"
                              aria-hidden="true"
                            >
                              {cat.emoji}
                            </span>
                            <div>
                              <h3 className="text-base font-bold text-white">
                                {cat.label}
                              </h3>
                              <p className="text-xs text-zinc-400">
                                {matching.length}{" "}
                                {matching.length === 1 ? "obra" : "obras"} en el
                                catálogo
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                          {cat.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {cat.examples.map((ex) => (
                            <span
                              key={ex}
                              className="rounded-lg border border-zinc-800/90 bg-zinc-950/75 px-2.5 py-1 text-[11px] text-zinc-300"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-800/70 pt-3.5">
                        <div className="flex items-center gap-3 text-xs text-zinc-400">
                          <span>🎬 {cineCount}</span>
                          <span>📺 {serieCount}</span>
                          <span>📖 {novelaCount}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onExploreCategory(cat.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                        >
                          Ver grupo
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
