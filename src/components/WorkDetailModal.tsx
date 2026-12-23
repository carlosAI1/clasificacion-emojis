"use client";

import React, { useEffect, useState } from "react";
import {
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  WARNING_MAP,
  getMaxIntensity,
} from "@/data/warnings";
import { MediaWork } from "@/types/content";
import { EmojiBubble } from "./EmojiBubble";
import { Check, Copy, Trash2, X } from "lucide-react";

interface WorkDetailModalProps {
  work: MediaWork | null;
  onClose: () => void;
  onDelete?: (id: string) => void;
}

export function WorkDetailModal({
  work,
  onClose,
  onDelete,
}: WorkDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!work) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [work, onClose]);

  if (!work) return null;

  const media = MEDIA_TYPE_MAP[work.mediaType];
  const maxIntensity = getMaxIntensity(work.warnings);
  const maxConfig = maxIntensity ? INTENSITY_MAP[maxIntensity] : null;
  const sortedWarnings = [...work.warnings].sort(
    (a, b) => b.intensity - a.intensity
  );

  const handleCopySummary = async () => {
    const emojiLine = sortedWarnings
      .map((w) => {
        const cat = WARNING_MAP[w.warningId];
        const lvl = INTENSITY_MAP[w.intensity];
        return `${cat.emoji}${lvl.dotEmoji}`;
      })
      .join(" ");

    const text = `${media.emoji} ${work.title} (${work.year}) [${work.ageGuidance}] — ${
      emojiLine || "🌿 Sin advertencias"
    }`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-work-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner */}
        <div
          className={`relative bg-gradient-to-br ${work.accentGradient} p-6 pb-5 border-b border-white/10`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 p-2 text-slate-200 transition hover:bg-black/70 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-wrap items-center gap-2 pr-10">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${media.accentClass}`}
            >
              <span>{media.emoji}</span>
              <span>{media.singularLabel}</span>
            </span>
            <span className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-xs font-semibold text-slate-100">
              {work.ageGuidance}
            </span>
            {maxConfig && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
              >
                Intensidad máx: {maxConfig.label}
              </span>
            )}
          </div>

          <h2
            id="modal-work-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white"
          >
            {work.title}
          </h2>
          <p className="mt-1 text-sm text-slate-200/90">
            <span className="text-slate-400">{media.creatorLabel}:</span>{" "}
            {work.creator} · {work.year} · {work.genre}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-sm leading-relaxed text-slate-300">
            {work.synopsis}
          </p>

          {/* Bubble overview strip */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Mapa de burbujas de advertencia
              </h3>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar ficha emoji</span>
                  </>
                )}
              </button>
            </div>

            {sortedWarnings.length === 0 ? (
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                🌿 Esta obra no registra advertencias de contenido destacables.
              </div>
            ) : (
              <div className="space-y-3">
                {sortedWarnings.map((entry) => {
                  const cat = WARNING_MAP[entry.warningId];
                  const lvl = INTENSITY_MAP[entry.intensity];
                  return (
                    <div
                      key={entry.warningId}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-3.5"
                    >
                      <EmojiBubble
                        warningId={entry.warningId}
                        intensity={entry.intensity}
                        size="md"
                        showTooltip={false}
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">
                            {cat.label}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${lvl.badgeBg} ${lvl.badgeText}`}
                          >
                            {lvl.label} ({entry.intensity}/4)
                          </span>
                        </div>

                        {/* 4-segment intensity bar */}
                        <div className="mt-2 flex gap-1.5">
                          {[1, 2, 3, 4].map((step) => (
                            <span
                              key={step}
                              className={[
                                "h-1.5 flex-1 rounded-full transition-colors",
                                step <= entry.intensity
                                  ? lvl.barColor
                                  : "bg-white/10",
                              ].join(" ")}
                            />
                          ))}
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {entry.note || cat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {work.isCustom && onDelete && (
            <div className="flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  onDelete(work.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Eliminar obra propia
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
