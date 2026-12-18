"use client";

import {
  EMOJI_CATEGORIES,
  EMOJI_CLUSTERS,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { localizeCategoryDescription } from "@/data/mediaTranslations";
import { EmojiGroupId, MediaItem, Severity } from "@/types/content";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

interface EmojiGlossaryProps {
  catalog: MediaItem[];
  onExploreCategory: (categoryId: EmojiGroupId) => void;
}

const SEVERITY_ORDER: Severity[] = ["leve", "moderado", "intenso", "extremo"];

/**
 * Vista de glosario descentralizado en 6 bloques temáticos.
 * Muestra la escala de intensidad por colores y las 29 categorías de emojis con conteo por formato.
 */
export function EmojiGlossary({
  catalog,
  onExploreCategory,
}: EmojiGlossaryProps) {
  const { locale, t } = useI18n();
  return (
    <div className="space-y-8">
      {/* Severity scale legend */}
      <section className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-white">
          {t.glossaryScaleTitle}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">{t.glossaryScaleDesc}</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SEVERITY_ORDER.map((sevKey) => {
            const sev = SEVERITY_META[sevKey];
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
                    {t.severities[sevKey].label}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.severities[sevKey].description}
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
                  {t.clusters[cluster.id].label}
                </h2>
                <p className="text-xs text-zinc-400">
                  {t.clusters[cluster.id].description}
                </p>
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
                                {locale === "es"
                                  ? cat.label
                                  : t.emojiShortLabels[cat.id]}
                              </h3>
                              <p className="text-xs text-zinc-400">
                                {matching.length}{" "}
                                {matching.length === 1
                                  ? t.workSingular
                                  : t.workPlural}{" "}
                                {t.glossaryInCatalog}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                          {localizeCategoryDescription(cat, locale)}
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
                          {t.glossaryViewGroup}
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
