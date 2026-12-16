"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  EMOJI_CATEGORY_MAP,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import { soundEngine } from "@/lib/soundEngine";
import { MediaItem } from "@/types/content";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

interface RatingCircleStyle {
  numberText: string;
  numericValue: number;
  gradient: string;
  glow: string;
  orbColor: string;
  label: string;
}

function getRatingCircleStyle(ageRating: string): RatingCircleStyle {
  const digits = ageRating.replace(/\D/g, "");
  const num = digits ? parseInt(digits, 10) : 0;

  if (num >= 18) {
    return {
      numberText: "18",
      numericValue: 18,
      gradient: "from-rose-500 via-red-600 to-red-700",
      glow: "rgba(239, 68, 68, 0.72)",
      orbColor: "rgba(239, 68, 68, 0.32)",
      label: "Solo adultos (+18)",
    };
  }
  if (num >= 16) {
    return {
      numberText: "16",
      numericValue: 16,
      gradient: "from-orange-400 via-orange-500 to-red-500",
      glow: "rgba(249, 115, 22, 0.7)",
      orbColor: "rgba(249, 115, 22, 0.3)",
      label: "Mayores de 16 años",
    };
  }
  if (num >= 14) {
    return {
      numberText: "14",
      numericValue: 14,
      gradient: "from-amber-400 via-amber-500 to-orange-500",
      glow: "rgba(245, 158, 11, 0.68)",
      orbColor: "rgba(245, 158, 11, 0.28)",
      label: "Mayores de 14 años",
    };
  }
  if (num >= 12) {
    return {
      numberText: "12",
      numericValue: 12,
      gradient: "from-sky-400 via-blue-500 to-indigo-600",
      glow: "rgba(56, 189, 248, 0.68)",
      orbColor: "rgba(56, 189, 248, 0.28)",
      label: "Mayores de 12 años",
    };
  }
  if (num >= 7) {
    return {
      numberText: "7",
      numericValue: 7,
      gradient: "from-emerald-400 via-green-500 to-emerald-600",
      glow: "rgba(16, 185, 129, 0.65)",
      orbColor: "rgba(16, 185, 129, 0.28)",
      label: "Mayores de 7 años",
    };
  }
  return {
    numberText: "0",
    numericValue: 0,
    gradient: "from-teal-400 via-emerald-500 to-cyan-500",
    glow: "rgba(20, 184, 166, 0.65)",
    orbColor: "rgba(20, 184, 166, 0.26)",
    label: "Apto para todos los públicos",
  };
}

interface LiquidGlassRatingBarProps {
  item: MediaItem;
  catalog?: MediaItem[];
  onSelectItem?: (item: MediaItem) => void;
  variant?: "showcase" | "compact";
  defaultSoundEnabled?: boolean;
}

export function LiquidGlassRatingBar({
  item,
  catalog,
  onSelectItem,
  variant = "showcase",
  defaultSoundEnabled = true,
}: LiquidGlassRatingBarProps) {
  const [soundEnabled, setSoundEnabled] = useState(defaultSoundEnabled);
  const [playCount, setPlayCount] = useState(0);
  const [showCircle, setShowCircle] = useState(false);
  const [showCapsule, setShowCapsule] = useState(false);
  const [visibleWarningsCount, setVisibleWarningsCount] = useState(0);

  const timersRef = useRef<number[]>([]);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const sortedWarnings = useMemo(
    () =>
      [...item.warnings].sort(
        (a, b) => SEVERITY_META[b.severity].rank - SEVERITY_META[a.severity].rank
      ),
    [item.warnings]
  );

  const ratingStyle = useMemo(
    () => getRatingCircleStyle(item.ageRating),
    [item.ageRating]
  );

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runSequence = useCallback(
    (withSound: boolean) => {
      clearTimers();
      setShowCircle(false);
      setShowCapsule(false);
      setVisibleWarningsCount(0);

      // Beat 0: Colored circle with number pops in
      timersRef.current.push(
        window.setTimeout(() => {
          setShowCircle(true);
          if (withSound && soundEnabledRef.current) {
            soundEngine.playCirclePop(ratingStyle.numericValue);
          }
        }, 40)
      );

      // Beat 1: Liquid glass bar expands horizontally
      timersRef.current.push(
        window.setTimeout(() => {
          setShowCapsule(true);
          if (withSound && soundEnabledRef.current) {
            soundEngine.playGlassExpand();
          }
        }, 230)
      );

      // Beat 2..N: Each warning (emoji + meaning) slides in on the same line
      sortedWarnings.forEach((warning, index) => {
        timersRef.current.push(
          window.setTimeout(() => {
            setVisibleWarningsCount(index + 1);
            if (withSound && soundEnabledRef.current) {
              soundEngine.playWarningChime(index, warning.severity);
            }
          }, 460 + index * 240)
        );
      });

      // Final beat: Subtle crystalline chord resolve
      const finishDelay = 460 + sortedWarnings.length * 240 + 220;
      timersRef.current.push(
        window.setTimeout(() => {
          if (withSound && soundEnabledRef.current) {
            soundEngine.playCompleteChord();
          }
        }, finishDelay)
      );
    },
    [clearTimers, ratingStyle.numericValue, sortedWarnings]
  );

  // Trigger animation whenever item or replay counter changes
  useEffect(() => {
    // On initial mount (playCount === 0), run visual animation; browsers unlock audio on user gesture
    runSequence(playCount > 0 || variant === "compact");
    return clearTimers;
  }, [item.id, playCount, runSequence, clearTimers, variant]);

  const handleReplay = () => {
    setPlayCount((c) => c + 1);
  };

  const handleStepItem = (direction: -1 | 1) => {
    if (!catalog || catalog.length === 0 || !onSelectItem) return;
    const currentIndex = catalog.findIndex((c) => c.id === item.id);
    const nextIndex =
      (currentIndex + direction + catalog.length) % catalog.length;
    setPlayCount((c) => c + 1);
    onSelectItem(catalog[nextIndex]);
  };

  const singleLineCapsule = (
    <div className="relative overflow-x-auto no-scrollbar py-2">
      {/* Ambient refraction orb behind the glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-1/2 h-16 w-48 -translate-y-1/2 rounded-full blur-2xl animate-lg-orb"
        style={{ backgroundColor: ratingStyle.orbColor }}
      />

      <div
        key={`${item.id}-${playCount}`}
        className={`relative inline-flex items-center flex-nowrap whitespace-nowrap gap-2.5 rounded-full px-2.5 py-2 transition-all duration-300 ${
          showCapsule
            ? "liquid-glass-capsule animate-lg-capsule"
            : "border border-transparent bg-transparent"
        }`}
      >
        {/* Liquid glass light sheen sweep */}
        {showCapsule && <div className="liquid-glass-sheen" aria-hidden="true" />}

        {/* Colored circle with number inside */}
        {showCircle ? (
          <div
            title={ratingStyle.label}
            aria-label={ratingStyle.label}
            style={
              {
                "--circle-glow": ratingStyle.glow,
              } as React.CSSProperties
            }
            className={`liquid-glass-circle animate-lg-circle relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ratingStyle.gradient} text-white font-black tracking-tighter text-base select-none`}
          >
            <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              {ratingStyle.numberText}
            </span>
          </div>
        ) : (
          <div className="h-11 w-11 shrink-0 rounded-full opacity-0" />
        )}

        {/* Thin frosted divider */}
        {showCapsule && (
          <div
            aria-hidden="true"
            className="h-6 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent"
          />
        )}

        {/* Single-line warnings: emoji + meaning */}
        <div className="relative z-10 flex items-center flex-nowrap whitespace-nowrap gap-2 pr-2">
          {sortedWarnings.slice(0, visibleWarningsCount).map((warning) => {
            const cat = EMOJI_CATEGORY_MAP[warning.categoryId];
            const sev = SEVERITY_META[warning.severity];
            return (
              <span
                key={warning.categoryId}
                title={`${cat.label} (${sev.label}): ${warning.summary}`}
                className="liquid-glass-chip animate-lg-warning inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/95"
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {cat.emoji}
                </span>
                <span className="tracking-tight">{cat.shortLabel}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${sev.dotClasses}`}
                  aria-label={sev.label}
                />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (variant === "compact") {
    return (
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            <Sparkles className="h-3 w-3 text-amber-300" />
            Bumper Liquid Glass
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2 py-1 text-[11px] font-medium text-zinc-200 hover:border-zinc-700 hover:text-white transition-colors cursor-pointer"
            >
              <Play className="h-3 w-3 fill-current" />
              Repetir
            </button>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? "Silenciar sonido" : "Activar sonido"}
              className={`rounded-lg border p-1 transition-colors cursor-pointer ${
                soundEnabled
                  ? "border-amber-500/35 bg-amber-500/15 text-amber-200"
                  : "border-zinc-800 bg-zinc-900 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
        {singleLineCapsule}
      </div>
    );
  }

  const typeMeta = MEDIA_TYPE_META[item.type];

  return (
    <section
      aria-label="Animación Liquid Glass de advertencias de contenido"
      className="relative mb-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/80 via-[#0f131d]/90 to-zinc-950/90 p-5 shadow-2xl shadow-black/50"
    >
      {/* Decorative subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: ratingStyle.orbColor }}
      />

      {/* Top bar: label + obra selector + sound/replay controls */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
            <Sparkles className="h-3 w-3 text-amber-300" />
            Aviso Liquid Glass
          </span>
          <span className="text-xs text-zinc-400">
            {typeMeta.emoji} <strong className="text-zinc-200">{item.title}</strong> ({item.year})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {catalog && catalog.length > 1 && onSelectItem && (
            <div className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-950/80 p-0.5">
              <button
                type="button"
                onClick={() => handleStepItem(-1)}
                aria-label="Obra anterior"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <select
                aria-label="Elegir obra para la animación"
                value={item.id}
                onChange={(e) => {
                  const found = catalog.find((c) => c.id === e.target.value);
                  if (found) {
                    setPlayCount((c) => c + 1);
                    onSelectItem(found);
                  }
                }}
                className="max-w-[175px] bg-transparent px-2 py-1 text-xs font-medium text-zinc-200 focus:outline-none cursor-pointer"
              >
                {catalog.map((c) => (
                  <option
                    key={c.id}
                    value={c.id}
                    className="bg-zinc-900 text-zinc-100"
                  >
                    {MEDIA_TYPE_META[c.type].emoji} {c.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleStepItem(1)}
                aria-label="Siguiente obra"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Reproducir
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? "Silenciar sonidos" : "Activar sonidos"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              soundEnabled
                ? "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                Sonido
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                Silencio
              </>
            )}
          </button>
        </div>
      </div>

      {/* The single-line Liquid Glass animated capsule */}
      {singleLineCapsule}
    </section>
  );
}
