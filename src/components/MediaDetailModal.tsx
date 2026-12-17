"use client";

import { useState } from "react";
import {
  EMOJI_CATEGORY_MAP,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { MediaItem } from "@/types/content";
import { useI18n } from "@/lib/i18n";
import { formatAgeRating } from "@/lib/ratingSystems";
import { LiquidGlassRatingBar } from "./LiquidGlassRatingBar";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Trash2,
  X,
} from "lucide-react";

interface MediaDetailModalProps {
  item: MediaItem | null;
  onClose: () => void;
  onDeleteCustom?: (id: string) => void;
}

export function MediaDetailModal({
  item,
  onClose,
  onDeleteCustom,
}: MediaDetailModalProps) {
  const { locale, ratingSystem, t } = useI18n();
  const [revealedSpoilers, setRevealedSpoilers] = useState<
    Record<string, boolean>
  >({});
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const typeMeta = MEDIA_TYPE_META[item.type];
  const sortedWarnings = [...item.warnings].sort(
    (a, b) => SEVERITY_META[b.severity].rank - SEVERITY_META[a.severity].rank
  );

  const displayAge = formatAgeRating(item.ageRating, item.type, ratingSystem);
  const emojiSummaryLine = `${typeMeta.emoji} ${item.title} (${item.year}) [${displayAge}] — ${sortedWarnings
    .map(
      (w) =>
        `${EMOJI_CATEGORY_MAP[w.categoryId].emoji}${SEVERITY_META[w.severity].emoji}`
    )
    .join(" ")}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emojiSummaryLine);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-zinc-800 bg-[#11141c] p-4 shadow-2xl shadow-black/70 sm:max-h-[90vh] sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${typeMeta.badgeClasses}`}
              >
                <span aria-hidden="true">{typeMeta.emoji}</span>
                {t.mediaTypes[item.type].label}
              </span>
              <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs font-semibold text-zinc-200">
                {displayAge}
              </span>
              <span className="text-xs text-zinc-400">{item.year}</span>
              {item.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-zinc-800/80 px-2.5 py-0.5 text-xs text-zinc-300"
                >
                  {genre}
                </span>
              ))}
            </div>
            <h2
              id="modal-title"
              className="text-2xl font-bold tracking-tight text-white"
            >
              {item.title}
            </h2>
            {item.originalTitle && (
              <p className="text-xs italic text-zinc-400">
                {t.originalTitle} {item.originalTitle}
              </p>
            )}
            <p className="mt-1 text-sm text-zinc-400">
              {t.byCreator} {item.creator}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:border-zinc-700 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {item.synopsis}
        </p>

        {/* Single-line Liquid Glass animated rating bar */}
        <LiquidGlassRatingBar item={item} variant="compact" />

        {/* Tonal Shift Comparison (when item has distinct eras/seasons) */}
        {item.phases && item.phases.length > 1 && (
          <div className="mt-5">
            <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              {t.toneComparison}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {item.phases.map((phase) => (
                <div
                  key={phase.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/75 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {phase.label}
                      </h4>
                      <p className="text-[11px] text-zinc-500">{phase.years}</p>
                    </div>
                    <span className="rounded-lg border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-200">
                      {formatAgeRating(phase.ageRating, item.type, ratingSystem)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {phase.toneNote}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {phase.warnings.map((w) => {
                      const cat = EMOJI_CATEGORY_MAP[w.categoryId];
                      const sev = SEVERITY_META[w.severity];
                      return (
                        <span
                          key={w.categoryId}
                          title={`${cat.label} (${sev.label}): ${w.summary}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 text-[11px] text-zinc-200"
                        >
                          <span>{cat.emoji}</span>
                          <span>{t.emojiShortLabels[w.categoryId]}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shareable emoji strip */}
        <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              {t.emojiSummary}
            </p>
            <p className="mt-0.5 truncate text-sm font-medium text-zinc-100">
              {emojiSummaryLine}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                {t.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.copyEmojis}
              </>
            )}
          </button>
        </div>

        {/* Warnings breakdown */}
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            {t.warningsBreakdown} ({sortedWarnings.length})
          </h3>
          <div className="space-y-3">
            {sortedWarnings.map((warning) => {
              const cat = EMOJI_CATEGORY_MAP[warning.categoryId];
              const sev = SEVERITY_META[warning.severity];
              const isRevealed = !!revealedSpoilers[warning.categoryId];

              return (
                <div
                  key={warning.categoryId}
                  className={`rounded-2xl border bg-linear-to-r p-4 ${cat.cardBorderClasses}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950/80 text-xl"
                        aria-hidden="true"
                      >
                        {cat.emoji}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-100">
                          {locale === "es"
                            ? cat.label
                            : t.emojiShortLabels[warning.categoryId]}
                        </h4>
                        <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className={`h-full rounded-full ${sev.dotClasses} ${sev.barWidth}`}
                          />
                        </div>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border border-zinc-700/70 bg-zinc-950/70 px-2.5 py-1 text-xs font-semibold ${sev.textClasses}`}
                    >
                      <span aria-hidden="true">{sev.emoji}</span>
                      {t.severities[warning.severity].label}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                    {warning.summary}
                  </p>

                  {warning.spoilerContext && (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSpoilers((prev) => ({
                            ...prev,
                            [warning.categoryId]: !prev[warning.categoryId],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/90 hover:text-amber-200 transition-colors cursor-pointer"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            {t.hideSpoiler}
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            {t.showSpoiler}
                          </>
                        )}
                      </button>
                      {isRevealed && (
                        <p className="mt-2 rounded-xl border border-amber-500/20 bg-zinc-950/80 p-3 text-xs leading-relaxed text-zinc-300">
                          {warning.spoilerContext}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
          {item.isCustom && onDeleteCustom ? (
            <button
              type="button"
              onClick={() => {
                onDeleteCustom(item.id);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.deleteWork}
            </button>
          ) : (
            <span className="text-xs text-zinc-500">{t.scaleFooter}</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            {t.lgClose}
          </button>
        </div>
      </div>
    </div>
  );
}
