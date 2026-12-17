"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  EMOJI_CATEGORIES,
  EMOJI_CATEGORY_MAP,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import {
  AGE_SOUND_META,
  AgeBracket,
  normalizeAgeBracket,
  soundEngine,
} from "@/lib/soundEngine";
import { EmojiGroupId, MediaItem, Severity } from "@/types/content";
import {
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Library,
  Music2,
  Play,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface RatingCircleStyle {
  id: string;
  numberText: string;
  numericValue: AgeBracket;
  name: string;
  gradient: string;
  glow: string;
  orbColor: string;
  label: string;
}

const LINKED_RATING_CIRCLES: RatingCircleStyle[] = [
  {
    id: "0",
    numberText: "0",
    numericValue: 0,
    name: "Turquesa (TP)",
    gradient: "from-teal-400 to-cyan-500",
    glow: "rgba(20, 184, 166, 0.42)",
    orbColor: "rgba(20, 184, 166, 0.24)",
    label: "Apto para todos los públicos (0)",
  },
  {
    id: "7",
    numberText: "7",
    numericValue: 7,
    name: "Verde (+7)",
    gradient: "from-emerald-400 to-green-500",
    glow: "rgba(16, 185, 129, 0.42)",
    orbColor: "rgba(16, 185, 129, 0.24)",
    label: "Mayores de 7 años (+7)",
  },
  {
    id: "12",
    numberText: "12",
    numericValue: 12,
    name: "Azul (+12)",
    gradient: "from-sky-400 to-blue-500",
    glow: "rgba(56, 189, 248, 0.44)",
    orbColor: "rgba(56, 189, 248, 0.24)",
    label: "Mayores de 12 años (+12)",
  },
  {
    id: "14",
    numberText: "14",
    numericValue: 14,
    name: "Ámbar (+14)",
    gradient: "from-amber-300 to-amber-500",
    glow: "rgba(245, 158, 11, 0.44)",
    orbColor: "rgba(245, 158, 11, 0.24)",
    label: "Mayores de 14 años (+14)",
  },
  {
    id: "16",
    numberText: "16",
    numericValue: 16,
    name: "Naranja (+16)",
    gradient: "from-orange-400 to-orange-500",
    glow: "rgba(249, 115, 22, 0.46)",
    orbColor: "rgba(249, 115, 22, 0.25)",
    label: "Mayores de 16 años (+16)",
  },
  {
    id: "18",
    numberText: "18",
    numericValue: 18,
    name: "Rojo (+18)",
    gradient: "from-rose-400 to-red-500",
    glow: "rgba(239, 68, 68, 0.48)",
    orbColor: "rgba(239, 68, 68, 0.26)",
    label: "Solo adultos (+18)",
  },
  {
    id: "21",
    numberText: "21",
    numericValue: 21,
    name: "Violeta (+21)",
    gradient: "from-violet-400 to-purple-600",
    glow: "rgba(168, 85, 247, 0.48)",
    orbColor: "rgba(168, 85, 247, 0.26)",
    label: "Contenido extremo (+21)",
  },
];

const SEVERITY_CHIP_CLASS: Record<Severity, string> = {
  leve: "liquid-glass-chip-leve",
  moderado: "liquid-glass-chip-moderado",
  intenso: "liquid-glass-chip-intenso",
  extremo: "liquid-glass-chip-extremo",
};

const SEVERITY_ORDER: Severity[] = ["leve", "moderado", "intenso", "extremo"];

interface DisplayWarningChip {
  key: string;
  emoji: string;
  meaning: string;
  severity: Severity;
  tooltip: string;
}

function getRatingCircleStyle(ageRating: string): RatingCircleStyle {
  const digits = ageRating.replace(/\D/g, "");
  const num = digits ? parseInt(digits, 10) : 0;
  const bracket = normalizeAgeBracket(num);
  return (
    LINKED_RATING_CIRCLES.find((c) => c.numericValue === bracket) ??
    LINKED_RATING_CIRCLES[0]
  );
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
  const [barMode, setBarMode] = useState<"catalog" | "custom">("catalog");
  const [soundEnabled, setSoundEnabled] = useState(defaultSoundEnabled);
  const [playCount, setPlayCount] = useState(0);
  const [showCircle, setShowCircle] = useState(false);
  const [showCapsule, setShowCapsule] = useState(false);
  const [visibleWarningsCount, setVisibleWarningsCount] = useState(0);
  const [collapseLabels, setCollapseLabels] = useState(false);
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [autoAdvancePhase, setAutoAdvancePhase] = useState(false);

  // Custom mode state: number, color & signature sound are linked via circle ID
  const [customRatingId, setCustomRatingId] = useState<string>("18");
  const [customChips, setCustomChips] = useState<DisplayWarningChip[]>([
    {
      key: "sexual",
      emoji: "🔞",
      meaning: "Sexual",
      severity: "intenso",
      tooltip: "Contenido sexual explícito",
    },
    {
      key: "cautiverio",
      emoji: "⛓️",
      meaning: "Cautiverio",
      severity: "extremo",
      tooltip: "Esclavitud y cautiverio",
    },
    {
      key: "poder",
      emoji: "👑",
      meaning: "Poder",
      severity: "intenso",
      tooltip: "Abuso de poder e intriga política",
    },
  ]);
  const [newCustomEmoji, setNewCustomEmoji] = useState("🏎️");
  const [newCustomMeaning, setNewCustomMeaning] = useState("");
  const [newCustomSeverity, setNewCustomSeverity] =
    useState<Severity>("intenso");

  const timersRef = useRef<number[]>([]);
  const chipsScrollRef = useRef<HTMLDivElement | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const activeMode = variant === "compact" ? "catalog" : barMode;
  const phases =
    activeMode === "catalog" && item.phases && item.phases.length > 1
      ? item.phases
      : null;
  const currentPhase = phases ? phases[activePhaseIndex] ?? phases[0] : null;

  // Reset phase index when switching to a different work
  useEffect(() => {
    setActivePhaseIndex(0);
    setAutoAdvancePhase(false);
  }, [item.id]);

  const displayChips: DisplayWarningChip[] = useMemo(() => {
    if (activeMode === "custom") {
      return customChips;
    }
    const sourceWarnings = currentPhase ? currentPhase.warnings : item.warnings;
    return [...sourceWarnings]
      .sort(
        (a, b) => SEVERITY_META[b.severity].rank - SEVERITY_META[a.severity].rank
      )
      .map((w) => {
        const cat = EMOJI_CATEGORY_MAP[w.categoryId];
        const sev = SEVERITY_META[w.severity];
        return {
          key: w.categoryId,
          emoji: cat.emoji,
          meaning: cat.shortLabel,
          severity: w.severity,
          tooltip: `${cat.label} (${sev.label}): ${w.summary}`,
        };
      });
  }, [activeMode, customChips, currentPhase, item.warnings]);

  const ratingStyle: RatingCircleStyle = useMemo(() => {
    if (activeMode === "custom") {
      return (
        LINKED_RATING_CIRCLES.find((c) => c.id === customRatingId) ??
        LINKED_RATING_CIRCLES[5]
      );
    }
    return getRatingCircleStyle(
      currentPhase ? currentPhase.ageRating : item.ageRating
    );
  }, [activeMode, customRatingId, currentPhase, item.ageRating]);

  const ageSoundMeta = AGE_SOUND_META[ratingStyle.numericValue];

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
      setCollapseLabels(false);

      const ageNum = ratingStyle.numericValue;

      timersRef.current.push(
        window.setTimeout(() => {
          setShowCircle(true);
          if (withSound && soundEnabledRef.current) {
            soundEngine.playCirclePop(ageNum);
          }
        }, 60)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setShowCapsule(true);
          if (withSound && soundEnabledRef.current) {
            soundEngine.playGlassExpand(ageNum);
          }
        }, 320)
      );

      displayChips.forEach((chip, index) => {
        timersRef.current.push(
          window.setTimeout(() => {
            setVisibleWarningsCount(index + 1);
            if (withSound && soundEnabledRef.current) {
              soundEngine.playWarningChime(index, chip.severity, ageNum);
            }
          }, 600 + index * 310)
        );
      });

      const finishDelay = 600 + displayChips.length * 310 + 300;
      timersRef.current.push(
        window.setTimeout(() => {
          if (withSound && soundEnabledRef.current) {
            soundEngine.playCompleteChord(ageNum);
          }
        }, finishDelay)
      );

      // If playing a live tonal-shift sequence and there is a next phase, transition smoothly!
      if (autoAdvancePhase && phases && activePhaseIndex < phases.length - 1) {
        timersRef.current.push(
          window.setTimeout(() => {
            setActivePhaseIndex((idx) => idx + 1);
            setPlayCount((c) => c + 1);
          }, finishDelay + 1500)
        );
      } else {
        if (autoAdvancePhase) {
          timersRef.current.push(
            window.setTimeout(() => {
              setAutoAdvancePhase(false);
            }, finishDelay + 300)
          );
        }
        // Smoothly hide text labels after a brief reading pause, leaving intensity-colored emojis
        if (displayChips.length > 0) {
          timersRef.current.push(
            window.setTimeout(() => {
              setCollapseLabels(true);
            }, finishDelay + 2200)
          );
        }
      }
    },
    [
      clearTimers,
      displayChips,
      ratingStyle.numericValue,
      autoAdvancePhase,
      phases,
      activePhaseIndex,
    ]
  );

  const animationSignature =
    activeMode === "custom"
      ? `custom-${customRatingId}-${customChips.map((c) => c.key).join(",")}-${playCount}`
      : `${item.id}-${currentPhase?.id ?? "all"}-${playCount}`;

  useEffect(() => {
    runSequence(playCount > 0 || variant === "compact");
    return clearTimers;
  }, [animationSignature, runSequence, clearTimers, playCount, variant]);

  // Smoothly auto-scroll the internal warnings strip on tablets/phones when many chips enter
  useEffect(() => {
    const el = chipsScrollRef.current;
    if (!el) return;
    if (collapseLabels) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (visibleWarningsCount > 0 && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    }
  }, [visibleWarningsCount, collapseLabels]);

  const handleReplay = () => {
    setAutoAdvancePhase(false);
    setPlayCount((c) => c + 1);
  };

  const handlePlayToneShift = () => {
    if (!phases) return;
    setActivePhaseIndex(0);
    setAutoAdvancePhase(true);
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

  const togglePresetCategory = (categoryId: EmojiGroupId) => {
    setPlayCount((c) => c + 1);
    setCustomChips((prev) => {
      const exists = prev.some((c) => c.key === categoryId);
      if (exists) {
        return prev.filter((c) => c.key !== categoryId);
      }
      const cat = EMOJI_CATEGORY_MAP[categoryId];
      return [
        ...prev,
        {
          key: categoryId,
          emoji: cat.emoji,
          meaning: cat.shortLabel,
          severity: "moderado",
          tooltip: cat.label,
        },
      ];
    });
  };

  const handleAddCustomChip = (e: React.FormEvent) => {
    e.preventDefault();
    const emoji = newCustomEmoji.trim() || "⚠️";
    const meaning = newCustomMeaning.trim();
    if (!meaning) return;
    setPlayCount((c) => c + 1);
    setCustomChips((prev) => [
      ...prev,
      {
        key: `custom-${Date.now()}`,
        emoji,
        meaning,
        severity: newCustomSeverity,
        tooltip: `${emoji} ${meaning} (${SEVERITY_META[newCustomSeverity].label})`,
      },
    ]);
    setNewCustomMeaning("");
  };

  const cycleChipSeverity = (key: string) => {
    setPlayCount((c) => c + 1);
    setCustomChips((prev) =>
      prev.map((chip) => {
        if (chip.key !== key) return chip;
        const nextIdx =
          (SEVERITY_ORDER.indexOf(chip.severity) + 1) % SEVERITY_ORDER.length;
        const nextSev = SEVERITY_ORDER[nextIdx];
        return {
          ...chip,
          severity: nextSev,
          tooltip: `${chip.emoji} ${chip.meaning} (${SEVERITY_META[nextSev].label})`,
        };
      })
    );
  };

  const removeCustomChip = (key: string) => {
    setPlayCount((c) => c + 1);
    setCustomChips((prev) => prev.filter((c) => c.key !== key));
  };

  const singleLineCapsule = (
    <div className="relative w-full max-w-full py-2.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-1/2 h-16 w-52 -translate-y-1/2 rounded-full blur-2xl animate-lg-orb transition-colors duration-700"
        style={{ backgroundColor: ratingStyle.orbColor }}
      />

      <div
        key={animationSignature}
        className={`relative inline-flex max-w-full items-center flex-nowrap gap-2 sm:gap-2.5 rounded-full px-2.5 py-2 transition-all duration-700 ${
          showCapsule
            ? "liquid-glass-capsule animate-lg-capsule"
            : "border border-transparent bg-transparent"
        }`}
      >
        {showCapsule && <div className="liquid-glass-sheen" aria-hidden="true" />}

        {showCircle ? (
          <div
            title={`${ratingStyle.label} · Sonido: ${ageSoundMeta.name}`}
            aria-label={ratingStyle.label}
            style={
              {
                "--circle-glow": ratingStyle.glow,
              } as React.CSSProperties
            }
            className={`liquid-glass-circle animate-lg-circle relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-b ${ratingStyle.gradient} font-quicksand text-white font-bold tracking-tight text-base sm:text-lg select-none`}
          >
            <span className="drop-shadow-[0_1px_1px_rgba(0,0,0,0.28)]">
              {ratingStyle.numberText}
            </span>
          </div>
        ) : (
          <div className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full opacity-0" />
        )}

        {showCapsule && displayChips.length > 0 && (
          <div
            aria-hidden="true"
            className="h-6 w-px shrink-0 bg-linear-to-b from-transparent via-white/30 to-transparent"
          />
        )}

        <div
          ref={chipsScrollRef}
          className="relative z-10 flex min-w-0 flex-1 items-center flex-nowrap whitespace-nowrap gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pr-2"
        >
          {displayChips.length === 0 && showCapsule ? (
            <span className="px-2 text-xs italic text-zinc-400">
              Elige al menos una advertencia abajo...
            </span>
          ) : (
            displayChips.slice(0, visibleWarningsCount).map((chip) => {
              const sev = SEVERITY_META[chip.severity];
              const chipTintClass = SEVERITY_CHIP_CLASS[chip.severity];
              return (
                <span
                  key={chip.key}
                  title={chip.tooltip}
                  onClick={
                    activeMode === "custom"
                      ? () => cycleChipSeverity(chip.key)
                      : undefined
                  }
                  className={`${chipTintClass} animate-lg-warning group/chip inline-flex shrink-0 items-center rounded-full py-1.5 text-xs font-medium transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    collapseLabels ? "px-2.5 gap-0 hover:px-3 hover:gap-1.5" : "px-3 gap-1.5"
                  } ${activeMode === "custom" ? "cursor-pointer" : ""}`}
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {chip.emoji}
                  </span>
                  <span
                    className={`overflow-hidden whitespace-nowrap tracking-tight transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      collapseLabels
                        ? "max-w-0 opacity-0 group-hover/chip:max-w-40 group-hover/chip:opacity-100"
                        : "max-w-40 opacity-100"
                    }`}
                  >
                    {chip.meaning}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-500 ${sev.dotClasses} ${
                      collapseLabels
                        ? "ml-0.5 opacity-90"
                        : "opacity-100"
                    }`}
                    aria-label={sev.label}
                  />
                </span>
              );
            })
          )}
        </div>
      </div>
    </div>
  );

  const phaseSwitcherBar = phases ? (
    <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/20 bg-zinc-950/65 px-3 py-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
          <ArrowRightLeft className="h-3.5 w-3.5" />
          Cambio de tono:
        </span>
        {phases.map((phase, idx) => {
          const active = idx === activePhaseIndex;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => {
                setAutoAdvancePhase(false);
                setActivePhaseIndex(idx);
                setPlayCount((c) => c + 1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                active
                  ? "border-white/30 bg-white/15 text-white shadow-sm"
                  : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span>{phase.label}</span>
              <span className="rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                {phase.ageRating}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handlePlayToneShift}
        className={`inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 sm:py-1 text-[11px] font-semibold transition-all cursor-pointer ${
          autoAdvancePhase
            ? "border-amber-400/60 bg-amber-500/25 text-amber-100 animate-pulse"
            : "border-amber-500/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
        }`}
      >
        <Play className="h-3 w-3 fill-current" />
        {autoAdvancePhase ? "Evolucionando..." : "Ver evolución T1–T2 → T3–T4"}
      </button>

      {currentPhase && (
        <p className="w-full text-[11px] text-zinc-400">
          <strong className="text-zinc-200">
            {currentPhase.label} ({currentPhase.years}):
          </strong>{" "}
          {currentPhase.toneNote}
        </p>
      )}
    </div>
  ) : null;

  if (variant === "compact") {
    return (
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            <Sparkles className="h-3 w-3 text-amber-300" />
            Bumper Liquid Glass · {ageSoundMeta.emoji} {ageSoundMeta.name}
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
        {phaseSwitcherBar}
        {singleLineCapsule}
      </div>
    );
  }

  const typeMeta = MEDIA_TYPE_META[item.type];

  return (
    <section
      aria-label="Animación Liquid Glass de advertencias de contenido"
      className="relative mb-5 sm:mb-6 overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-linear-to-br from-zinc-900/80 via-[#0f131d]/90 to-zinc-950/90 p-3.5 sm:p-5 shadow-2xl shadow-black/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: ratingStyle.orbColor }}
      />

      <div className="relative z-10 mb-3 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <div className="grid w-full grid-cols-2 rounded-xl border border-white/10 bg-zinc-950/80 p-0.5 text-xs sm:inline-flex sm:w-auto">
            <button
              type="button"
              onClick={() => {
                setBarMode("catalog");
                setPlayCount((c) => c + 1);
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:py-1 font-medium transition-colors cursor-pointer ${
                barMode === "catalog"
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Library className="h-3.5 w-3.5" />
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => {
                setBarMode("custom");
                setPlayCount((c) => c + 1);
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:py-1 font-medium transition-colors cursor-pointer ${
                barMode === "custom"
                  ? "bg-amber-500/20 text-amber-200"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Personalizado
            </button>
          </div>

          {barMode === "catalog" ? (
            <span className="text-xs text-zinc-400">
              {typeMeta.emoji}{" "}
              <strong className="text-zinc-200">{item.title}</strong> (
              {item.year})
            </span>
          ) : (
            <span className="inline-flex flex-wrap items-center gap-1 text-xs text-amber-200/90">
              <Music2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                {ageSoundMeta.emoji} {ageSoundMeta.name}
              </span>
              <span className="hidden sm:inline text-zinc-400">
                — {ageSoundMeta.description}
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {barMode === "catalog" &&
            catalog &&
            catalog.length > 1 &&
            onSelectItem && (
              <div className="flex w-full sm:w-auto items-center rounded-xl border border-zinc-800 bg-zinc-950/80 p-0.5">
                <button
                  type="button"
                  onClick={() => handleStepItem(-1)}
                  aria-label="Obra anterior"
                  className="rounded-lg p-2 sm:p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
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
                  className="min-w-0 flex-1 sm:flex-none sm:max-w-50 bg-transparent px-2 py-1.5 sm:py-1 text-xs font-medium text-zinc-200 focus:outline-none cursor-pointer"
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
                  className="rounded-lg p-2 sm:p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 sm:py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Reproducir
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? "Silenciar sonidos" : "Activar sonidos"}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 sm:py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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
      </div>

      {/* Phase / Tone-Shift selector when the work has multiple tonal eras */}
      {phaseSwitcherBar}

      {/* The single-line Liquid Glass animated capsule */}
      {singleLineCapsule}

      {/* Custom Mode Builder Controls */}
      {barMode === "custom" && (
        <div className="relative z-10 mt-4 space-y-4 rounded-2xl border border-white/10 bg-zinc-950/65 p-4">
          {/* Linked Number + Color + Unique Sound Circles */}
          <div>
            <p className="mb-2.5 text-xs font-medium text-zinc-400">
              Elige un círculo de edad (cada edad tiene su propio color y sonido
              vinculado):
            </p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              {LINKED_RATING_CIRCLES.map((circle) => {
                const isSelected = customRatingId === circle.id;
                const soundMeta = AGE_SOUND_META[circle.numericValue];
                return (
                  <button
                    key={circle.id}
                    type="button"
                    title={`${circle.label} — Sonido: ${soundMeta.name}`}
                    onClick={() => {
                      setCustomRatingId(circle.id);
                      if (!soundEnabled) setSoundEnabled(true);
                      setPlayCount((c) => c + 1);
                    }}
                    className={`group flex items-center gap-2 rounded-full border px-2 py-1.5 pr-3 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-white/35 bg-white/12 shadow-lg"
                        : "border-zinc-800/90 bg-zinc-900/60 hover:border-zinc-700 hover:bg-zinc-900"
                    }`}
                  >
                    <span
                      style={
                        {
                          "--circle-glow": circle.glow,
                        } as React.CSSProperties
                      }
                      className={`liquid-glass-circle flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-linear-to-b ${circle.gradient} font-quicksand text-sm font-bold text-white`}
                    >
                      <span className="drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
                        {circle.numberText}
                      </span>
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[11px] font-semibold text-zinc-100">
                        {soundMeta.emoji} {soundMeta.name}
                      </span>
                      <span className="block text-[10px] text-zinc-400">
                        {circle.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preset emoji warnings toggles (all 18 categories) */}
          <div>
            <p className="mb-2 text-xs font-medium text-zinc-400">
              Advertencias rápidas ({EMOJI_CATEGORIES.length} emojis · haz clic
              en un chip de la barra superior para cambiar su intensidad):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EMOJI_CATEGORIES.map((cat) => {
                const active = customChips.some((c) => c.key === cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => togglePresetCategory(cat.id)}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs transition-all cursor-pointer ${
                      active
                        ? `${cat.pillClasses} ring-1 ring-white/25 font-medium`
                        : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add custom emoji + meaning */}
          <form
            onSubmit={handleAddCustomChip}
            className="flex flex-col gap-2 border-t border-zinc-800/80 pt-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <span className="text-xs text-zinc-400">Añadir propia:</span>
            <div className="flex items-center gap-2 sm:flex-1">
              <input
                type="text"
                maxLength={4}
                value={newCustomEmoji}
                onChange={(e) => setNewCustomEmoji(e.target.value)}
                aria-label="Emoji personalizado"
                className="w-12 shrink-0 rounded-xl border border-zinc-800 bg-zinc-900 px-2 py-2 sm:py-1.5 text-center text-sm focus:border-amber-400/60 focus:outline-none"
              />
              <input
                type="text"
                value={newCustomMeaning}
                onChange={(e) => setNewCustomMeaning(e.target.value)}
                placeholder="Ej. Velocidad, Esclavitud, Intriga..."
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 sm:py-1.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label="Intensidad de la advertencia"
                value={newCustomSeverity}
                onChange={(e) =>
                  setNewCustomSeverity(e.target.value as Severity)
                }
                className="flex-1 sm:flex-none rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-2 sm:py-1.5 text-xs text-zinc-200 focus:border-amber-400/60 focus:outline-none cursor-pointer"
              >
                <option value="leve">🟢 Leve</option>
                <option value="moderado">🟡 Moderado</option>
                <option value="intenso">🟠 Intenso</option>
                <option value="extremo">🔴 Extremo</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-500/20 border border-amber-500/40 px-3.5 py-2 sm:py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/30 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir
              </button>
            </div>
          </form>

          {customChips.some((c) => c.key.startsWith("custom-")) && (
            <div className="flex flex-wrap items-center gap-1.5">
              {customChips
                .filter((c) => c.key.startsWith("custom-"))
                .map((chip) => (
                  <span
                    key={chip.key}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-100"
                  >
                    {chip.emoji} {chip.meaning}
                    <button
                      type="button"
                      onClick={() => removeCustomChip(chip.key)}
                      aria-label={`Quitar ${chip.meaning}`}
                      className="ml-0.5 text-amber-300/70 hover:text-white cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
