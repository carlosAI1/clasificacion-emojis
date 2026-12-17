"use client";

import { memo } from "react";
import {
  EMOJI_CATEGORY_MAP,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { EmojiGroupId, MediaItem } from "@/types/content";
import { useI18n } from "@/lib/i18n";
import { formatAgeRating } from "@/lib/ratingSystems";
import { ChevronRight } from "lucide-react";

interface MediaCardProps {
  item: MediaItem;
  highlightedCategoryId?: EmojiGroupId;
  onSelect: (item: MediaItem) => void;
}

export const MediaCard = memo(function MediaCard({
  item,
  highlightedCategoryId,
  onSelect,
}: MediaCardProps) {
  const { ratingSystem, t } = useI18n();
  const typeMeta = MEDIA_TYPE_META[item.type];
  const highlightedWarning = highlightedCategoryId
    ? item.warnings.find((w) => w.categoryId === highlightedCategoryId)
    : undefined;

  const sortedWarnings = [...item.warnings].sort(
    (a, b) => SEVERITY_META[b.severity].rank - SEVERITY_META[a.severity].rank
  );

  return (
    <article
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/65 p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900/95 hover:shadow-xl hover:shadow-black/40 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400/60"
    >
      <div>
        {/* Top metadata row */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${typeMeta.badgeClasses}`}
          >
            <span aria-hidden="true">{typeMeta.emoji}</span>
            {t.mediaTypes[item.type].label}
          </span>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span>{item.year}</span>
            {item.phases && item.phases.length > 1 ? (
              <span
                title="Esta obra cambia de tono entre etapas"
                className="rounded-md border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-200"
              >
                {formatAgeRating(
                  item.phases[0].ageRating,
                  item.type,
                  ratingSystem
                )}{" "}
                →{" "}
                {formatAgeRating(
                  item.phases[item.phases.length - 1].ageRating,
                  item.type,
                  ratingSystem
                )}
              </span>
            ) : (
              <span className="rounded-md border border-zinc-700/80 bg-zinc-800/80 px-1.5 py-0.5 font-semibold text-zinc-200">
                {formatAgeRating(item.ageRating, item.type, ratingSystem)}
              </span>
            )}
          </div>
        </div>

        {/* Title & creator */}
        <h3 className="text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-amber-200 transition-colors">
          {item.title}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-400">
          {item.creator}
          {item.isCustom && (
            <span className="ml-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
              {t.addedByYou}
            </span>
          )}
        </p>

        {/* Highlighted warning context when rendered inside an emoji group */}
        {highlightedWarning ? (
          <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                {t.levelInCategory}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${SEVERITY_META[highlightedWarning.severity].textClasses}`}
              >
                <span aria-hidden="true">
                  {SEVERITY_META[highlightedWarning.severity].emoji}
                </span>
                {t.severities[highlightedWarning.severity].label}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              {highlightedWarning.summary}
            </p>
          </div>
        ) : (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {item.synopsis}
          </p>
        )}
      </div>

      {/* Bottom emoji warning badges */}
      <div className="mt-4 pt-3 border-t border-zinc-800/80">
        <div className="flex flex-wrap items-center gap-1.5">
          {sortedWarnings.map((warning) => {
            const cat = EMOJI_CATEGORY_MAP[warning.categoryId];
            const sev = SEVERITY_META[warning.severity];
            const isHighlighted = warning.categoryId === highlightedCategoryId;

            return (
              <span
                key={warning.categoryId}
                title={`${cat.label} — ${sev.label}: ${warning.summary}`}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs transition-colors ${
                  isHighlighted
                    ? `${cat.pillClasses} ring-1 ring-white/25 font-medium`
                    : "border-zinc-800 bg-zinc-950/80 text-zinc-300"
                }`}
              >
                <span className="text-sm leading-none" aria-hidden="true">
                  {cat.emoji}
                </span>
              </span>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
          <span className="truncate">{item.genres.slice(0, 2).join(" · ")}</span>
          <span className="inline-flex items-center gap-0.5 font-medium text-zinc-400 group-hover:text-amber-300 transition-colors shrink-0">
            {t.viewDetails}
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
});
