"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AGE_RATING_RULES,
  EMOJI_CATEGORIES,
  EMOJI_CATEGORY_MAP,
  EMOJI_CLUSTERS,
  getMinAgeForCategory,
  MEDIA_TYPE_META,
  SEVERITY_META,
} from "@/data/emojiWarnings";
import {
  AGE_SOUND_META,
  AgeBracket,
  normalizeAgeBracket,
  soundEngine,
} from "@/lib/soundEngine";
import { useI18n } from "@/lib/i18n";
import { EmojiGroupId, MediaItem, Severity } from "@/types/content";
import {
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Library,
  Maximize2,
  Minimize2,
  Music2,
  Play,
  Plus,
  RotateCcw,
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
  neonBorder: string;
  neonTint: string;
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
    neonBorder: "rgba(45, 212, 191, 0.95)",
    neonTint: "rgba(20, 184, 166, 0.34)",
    glow: "rgba(45, 212, 191, 0.72)",
    orbColor: "rgba(20, 184, 166, 0.28)",
    label: "Apto para todos los públicos (0)",
  },
  {
    id: "7",
    numberText: "7",
    numericValue: 7,
    name: "Verde (+7)",
    neonBorder: "rgba(52, 211, 153, 0.95)",
    neonTint: "rgba(16, 185, 129, 0.34)",
    glow: "rgba(52, 211, 153, 0.72)",
    orbColor: "rgba(16, 185, 129, 0.28)",
    label: "Mayores de 7 años (+7)",
  },
  {
    id: "12",
    numberText: "12",
    numericValue: 12,
    name: "Azul (+12)",
    neonBorder: "rgba(56, 189, 248, 0.96)",
    neonTint: "rgba(14, 165, 233, 0.36)",
    glow: "rgba(56, 189, 248, 0.78)",
    orbColor: "rgba(56, 189, 248, 0.3)",
    label: "Mayores de 12 años (+12)",
  },
  {
    id: "14",
    numberText: "14",
    numericValue: 14,
    name: "Ámbar (+14)",
    neonBorder: "rgba(251, 191, 36, 0.96)",
    neonTint: "rgba(245, 158, 11, 0.36)",
    glow: "rgba(251, 191, 36, 0.76)",
    orbColor: "rgba(245, 158, 11, 0.28)",
    label: "Mayores de 14 años (+14)",
  },
  {
    id: "16",
    numberText: "16",
    numericValue: 16,
    name: "Naranja (+16)",
    neonBorder: "rgba(251, 146, 60, 0.98)",
    neonTint: "rgba(249, 115, 22, 0.38)",
    glow: "rgba(249, 115, 22, 0.8)",
    orbColor: "rgba(249, 115, 22, 0.3)",
    label: "Mayores de 16 años (+16)",
  },
  {
    id: "18",
    numberText: "18",
    numericValue: 18,
    name: "Rojo (+18)",
    neonBorder: "rgba(251, 113, 133, 0.98)",
    neonTint: "rgba(239, 68, 68, 0.4)",
    glow: "rgba(244, 63, 94, 0.84)",
    orbColor: "rgba(239, 68, 68, 0.32)",
    label: "Solo adultos (+18)",
  },
  {
    id: "21",
    numberText: "21",
    numericValue: 21,
    name: "Violeta (+21)",
    neonBorder: "rgba(192, 132, 252, 0.98)",
    neonTint: "rgba(168, 85, 247, 0.4)",
    glow: "rgba(192, 132, 252, 0.84)",
    orbColor: "rgba(168, 85, 247, 0.32)",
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
  const { t } = useI18n();
  const [barMode, setBarMode] = useState<"catalog" | "custom">("catalog");
  const [soundEnabled, setSoundEnabled] = useState(defaultSoundEnabled);
  const [playCount, setPlayCount] = useState(0);
  const [showCircle, setShowCircle] = useState(false);
  const [showCapsule, setShowCapsule] = useState(false);
  const [visibleWarningsCount, setVisibleWarningsCount] = useState(0);
  const [collapseLabels, setCollapseLabels] = useState(false);
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [autoAdvancePhase, setAutoAdvancePhase] = useState(false);
  const [isPlayerMode, setIsPlayerMode] = useState(false);
  const [viewerPreset, setViewerPreset] = useState<"tv" | "streaming">("tv");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBarExiting, setIsBarExiting] = useState(false);
  const [isBarGone, setIsBarGone] = useState(false);

  // Custom mode state: number, color & signature sound are linked via circle ID
  const [customRatingId, setCustomRatingId] = useState<string>("18");
  const [customChips, setCustomChips] = useState<DisplayWarningChip[]>([
    {
      key: "spicy",
      emoji: "🌶️",
      meaning: "Spicy",
      severity: "intenso",
      tooltip: "Spicy y romance intenso",
    },
    {
      key: "terror",
      emoji: "😱",
      meaning: "Terror",
      severity: "intenso",
      tooltip: "Terror y suspenso",
    },
    {
      key: "violencia",
      emoji: "🔪",
      meaning: "Violencia",
      severity: "moderado",
      tooltip: "Violencia y gore",
    },
  ]);
  const [newCustomEmoji, setNewCustomEmoji] = useState("🏎️");
  const [newCustomMeaning, setNewCustomMeaning] = useState("");
  const [newCustomSeverity, setNewCustomSeverity] =
    useState<Severity>("intenso");

  const timersRef = useRef<number[]>([]);
  const chipsScrollRef = useRef<HTMLDivElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleFullscreen = async () => {
    const el = playerContainerRef.current;
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (el?.requestFullscreen) {
          await el.requestFullscreen();
        }
      } catch {
        // Fallback to CSS fixed fullscreen on mobile Safari / restricted contexts
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore
      }
    }
  };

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
      return customChips.map((chip) => {
        if (chip.key in t.emojiShortLabels) {
          return {
            ...chip,
            meaning: t.emojiShortLabels[chip.key as EmojiGroupId],
          };
        }
        return chip;
      });
    }
    const sourceWarnings = currentPhase ? currentPhase.warnings : item.warnings;
    return [...sourceWarnings]
      .sort(
        (a, b) => SEVERITY_META[b.severity].rank - SEVERITY_META[a.severity].rank
      )
      .map((w) => {
        const cat = EMOJI_CATEGORY_MAP[w.categoryId];
        const sevLabel = t.severities[w.severity].label;
        return {
          key: w.categoryId,
          emoji: cat.emoji,
          meaning: t.emojiShortLabels[w.categoryId],
          severity: w.severity,
          tooltip: `${t.emojiShortLabels[w.categoryId]} (${sevLabel}): ${w.summary}`,
        };
      });
  }, [activeMode, customChips, currentPhase, item.warnings, t]);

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

  const customAgeBracket: AgeBracket = useMemo(() => {
    const found = LINKED_RATING_CIRCLES.find((c) => c.id === customRatingId);
    return found ? found.numericValue : 18;
  }, [customRatingId]);

  const customAgeRule = AGE_RATING_RULES[customAgeBracket];
  const allowedSeverities: Severity[] = useMemo(() => {
    const maxRank = SEVERITY_META[customAgeRule.maxSeverity].rank;
    return SEVERITY_ORDER.filter((s) => SEVERITY_META[s].rank <= maxRank);
  }, [customAgeRule.maxSeverity]);

  const clampSeverityToAge = useCallback(
    (sev: Severity, bracket: AgeBracket): Severity => {
      const maxSev = AGE_RATING_RULES[bracket].maxSeverity;
      return SEVERITY_META[sev].rank > SEVERITY_META[maxSev].rank
        ? maxSev
        : sev;
    },
    []
  );

  const handleSelectCustomAge = (circle: RatingCircleStyle) => {
    const nextBracket = circle.numericValue;
    const nextRule = AGE_RATING_RULES[nextBracket];
    setCustomRatingId(circle.id);
    setCustomChips((prev) =>
      prev
        .filter((chip) => {
          // Keep user-typed custom chips, filter preset categories by age rule
          if (chip.key.startsWith("custom-")) return true;
          return nextRule.allowedCategories.includes(chip.key as EmojiGroupId);
        })
        .map((chip) => {
          const clamped = clampSeverityToAge(chip.severity, nextBracket);
          return clamped === chip.severity
            ? chip
            : { ...chip, severity: clamped };
        })
    );
    setNewCustomSeverity((prev) => clampSeverityToAge(prev, nextBracket));
    if (!soundEnabled) setSoundEnabled(true);
    setPlayCount((c) => c + 1);
  };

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
      setIsBarExiting(false);
      setIsBarGone(false);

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
            }, finishDelay + 2000)
          );
        }

        // In "Ver contenido" player mode, smoothly dissolve the entire bar away
        if (isPlayerMode) {
          const exitStart = finishDelay + (displayChips.length > 0 ? 4100 : 2400);
          timersRef.current.push(
            window.setTimeout(() => {
              setIsBarExiting(true);
              if (withSound && soundEnabledRef.current) {
                soundEngine.playGlassExit();
              }
            }, exitStart)
          );
          timersRef.current.push(
            window.setTimeout(() => {
              setIsBarGone(true);
            }, exitStart + 980)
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
      isPlayerMode,
    ]
  );

  const animationSignature =
    activeMode === "custom"
      ? `custom-${customRatingId}-${customChips.map((c) => c.key).join(",")}-${isPlayerMode ? viewerPreset : "n"}-${playCount}`
      : `${item.id}-${currentPhase?.id ?? "all"}-${isPlayerMode ? viewerPreset : "n"}-${playCount}`;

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
    if (!customAgeRule.allowedCategories.includes(categoryId)) return;
    setPlayCount((c) => c + 1);
    setCustomChips((prev) => {
      const exists = prev.some((c) => c.key === categoryId);
      if (exists) {
        return prev.filter((c) => c.key !== categoryId);
      }
      const cat = EMOJI_CATEGORY_MAP[categoryId];
      const defaultSev = clampSeverityToAge("moderado", customAgeBracket);
      return [
        ...prev,
        {
          key: categoryId,
          emoji: cat.emoji,
          meaning: cat.shortLabel,
          severity: defaultSev,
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
    const safeSeverity = clampSeverityToAge(
      newCustomSeverity,
      customAgeBracket
    );
    setPlayCount((c) => c + 1);
    setCustomChips((prev) => [
      ...prev,
      {
        key: `custom-${Date.now()}`,
        emoji,
        meaning,
        severity: safeSeverity,
        tooltip: `${emoji} ${meaning} (${SEVERITY_META[safeSeverity].label})`,
      },
    ]);
    setNewCustomMeaning("");
  };

  const cycleChipSeverity = (key: string) => {
    if (allowedSeverities.length <= 1) return;
    setPlayCount((c) => c + 1);
    setCustomChips((prev) =>
      prev.map((chip) => {
        if (chip.key !== key) return chip;
        const currIdx = allowedSeverities.indexOf(chip.severity);
        const nextIdx =
          currIdx === -1 ? 0 : (currIdx + 1) % allowedSeverities.length;
        const nextSev = allowedSeverities[nextIdx];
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
        className={`relative inline-flex max-w-full items-center flex-nowrap rounded-full transition-all duration-700 ${
          displayChips.length === 0 ? "gap-0 p-1.5" : "gap-2 sm:gap-2.5 px-2.5 py-2"
        } ${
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
                "--circle-neon": ratingStyle.neonBorder,
                "--circle-tint": ratingStyle.neonTint,
                "--circle-glow": ratingStyle.glow,
              } as React.CSSProperties
            }
            className="liquid-glass-circle animate-lg-circle relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full font-quicksand font-bold tracking-tight text-base sm:text-lg select-none"
          >
            <span className="lg-neon-number">{ratingStyle.numberText}</span>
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

        {displayChips.length > 0 && (
          <div
            ref={chipsScrollRef}
            className="relative z-10 flex min-w-0 flex-1 items-center flex-nowrap whitespace-nowrap gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pr-2"
          >
            {displayChips.slice(0, visibleWarningsCount).map((chip) => {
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
            })}
          </div>
        )}
      </div>
    </div>
  );

  const phaseSwitcherBar = phases ? (
    <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/20 bg-zinc-950/65 px-3 py-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
          <ArrowRightLeft className="h-3.5 w-3.5" />
          {t.lgToneShift}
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
        {autoAdvancePhase ? t.lgEvolving : t.lgWatchEvolution}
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
              {t.lgReplay}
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
              {t.lgCatalog}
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
              {t.lgCustom}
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

          <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setIsPlayerMode((prev) => !prev);
                setPlayCount((c) => c + 1);
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isPlayerMode
                  ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-100"
                  : "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
              }`}
            >
              <Clapperboard className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {isPlayerMode ? t.lgExitView : t.lgWatchScreen}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
              <span className="truncate">{t.lgPlay}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? t.lgMute : t.lgSound}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                soundEnabled
                  ? "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                  : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.lgSound}</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.lgMute}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Phase / Tone-Shift selector when the work has multiple tonal eras */}
      {phaseSwitcherBar}

      {/* Standard bar OR Simulated TV / Streaming Viewport */}
      {isPlayerMode ? (
        <div className="mt-2 space-y-2.5">
          {/* Viewer mode selector: TV (La 1) | Streaming */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-white/10 bg-zinc-950/85 p-0.5 text-[11px]">
              {(
                [
                  { id: "tv", label: t.lgTvMode },
                  { id: "streaming", label: t.lgStreamingMode },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setViewerPreset(preset.id);
                    setPlayCount((c) => c + 1);
                  }}
                  className={`rounded-lg px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    viewerPreset === preset.id
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-zinc-500">
              {viewerPreset === "tv" ? t.lgTvDesc : t.lgStreamingDesc}
            </span>
          </div>

          <div
            ref={playerContainerRef}
            key={`player-${animationSignature}`}
            className={`overflow-hidden border border-white/10 shadow-2xl ${
              isFullscreen
                ? "fixed inset-0 z-50 h-dvh w-screen rounded-none border-0"
                : "relative aspect-video max-h-105 w-full rounded-2xl"
            } ${
              viewerPreset === "streaming"
                ? "bg-linear-to-br from-[#10131e] via-[#0a0d15] to-[#06070c]"
                : "bg-linear-to-br from-[#0e1522] via-[#090d16] to-[#06080e]"
            }`}
          >
            {/* Subtle realistic scene lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(148,163,184,0.08),transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-black/20"
            />

            {/* Top-left ultra-compact legible Liquid Glass rating bar */}
            {!isBarGone && (
              <div
                className={`tv-broadcast-bar absolute left-2 right-2 top-1 z-20 origin-top-left scale-[0.58] sm:left-3.5 sm:top-2 sm:scale-[0.62] md:scale-[0.66] ${
                  isBarExiting ? "animate-lg-dissolve pointer-events-none" : ""
                }`}
              >
                {singleLineCapsule}
              </div>
            )}

            {/* TV Mode ONLY: La 1 RTVE PNG logo + VERY SMALL age circle docked to its RIGHT */}
            {viewerPreset === "tv" && (
              <div
                aria-label="La 1 RTVE"
                className="tv-broadcast-bar pointer-events-none absolute bottom-11 right-4 z-20 flex items-end gap-1.5 select-none opacity-85 sm:bottom-13 sm:right-5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/la1-rtve-2026.png"
                  alt="La 1 de RTVE"
                  className="h-7 w-auto object-contain opacity-90 drop-shadow-[0_2px_8px_rgba(0,115,255,0.4)] sm:h-8"
                />
                {(isBarExiting || isBarGone) && (
                  <div
                    title={ratingStyle.label}
                    style={
                      {
                        "--circle-neon": ratingStyle.neonBorder,
                        "--circle-tint": ratingStyle.neonTint,
                        "--circle-glow": ratingStyle.glow,
                      } as React.CSSProperties
                    }
                    className="liquid-glass-circle animate-lg-dock-in mb-0.5 flex h-4 w-4 items-center justify-center rounded-full font-quicksand text-[8px] font-bold leading-none sm:h-5 sm:w-5 sm:text-[9px]"
                  >
                    <span className="lg-neon-number">
                      {ratingStyle.numberText}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Center scene title & subtle status */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center select-none">
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-zinc-500">
                {viewerPreset === "tv"
                  ? t.lgTvMode
                  : `${t.mediaTypes[item.type].label} · T1 E1 · 4K HDR`}
              </span>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-white/85 sm:text-2xl">
                {activeMode === "custom" ? t.lgCustom : item.title}
              </h3>
              <p className="mt-1.5 text-[11px] text-zinc-400/85">
                {isBarGone
                  ? viewerPreset === "tv"
                    ? t.lgStatusDocked
                    : t.lgStatusClean
                  : isBarExiting
                    ? viewerPreset === "tv"
                      ? t.lgStatusDocking
                      : t.lgStatusFading
                    : collapseLabels
                      ? t.lgStatusIconsOnly
                      : t.lgStatusShowing}
              </p>
            </div>

            {/* Bottom control strip */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/80 via-black/35 to-transparent px-4 pb-2.5 pt-6">
              <div className="mb-2 flex items-center gap-2.5">
                {viewerPreset === "streaming" && (
                  <span className="font-mono text-[10px] text-zinc-400">
                    00:08
                  </span>
                )}
                <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15">
                  <div
                    className={`animate-lg-cinema-progress h-full w-full rounded-full ${
                      viewerPreset === "tv"
                        ? "bg-sky-400/75"
                        : "bg-amber-400/85"
                    }`}
                  />
                </div>
                {viewerPreset === "streaming" && (
                  <span className="font-mono text-[10px] text-zinc-500">
                    54:20
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span className="truncate font-medium text-zinc-300/90">
                  {viewerPreset === "tv" ? t.lgTvMode : t.lgStreamingMode}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label="Fullscreen"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/8 px-2 py-1 text-zinc-200 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-3 w-3" />
                    ) : (
                      <Maximize2 className="h-3 w-3" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/8 px-2.5 py-1 text-zinc-200 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {t.lgReplay}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isFullscreen) {
                        void toggleFullscreen();
                      }
                      setIsPlayerMode(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                    {t.lgClose}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        singleLineCapsule
      )}

      {/* Custom Mode Builder Controls */}
      {barMode === "custom" && (
        <div className="relative z-10 mt-4 space-y-4 rounded-2xl border border-white/10 bg-zinc-950/65 p-4">
          {/* Linked Number + Color + Unique Sound Circles */}
          <div>
            <p className="mb-2.5 text-xs font-medium text-zinc-400">
              {t.lgPickAgeCircle}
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
                    onClick={() => handleSelectCustomAge(circle)}
                    className={`group flex items-center gap-2 rounded-full border px-2 py-1.5 pr-3 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-white/35 bg-white/12 shadow-lg"
                        : "border-zinc-800/90 bg-zinc-900/60 hover:border-zinc-700 hover:bg-zinc-900"
                    }`}
                  >
                    <span
                      style={
                        {
                          "--circle-neon": circle.neonBorder,
                          "--circle-tint": circle.neonTint,
                          "--circle-glow": circle.glow,
                        } as React.CSSProperties
                      }
                      className="liquid-glass-circle flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-quicksand text-sm font-bold"
                    >
                      <span className="lg-neon-number">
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

          {/* Decentralized emoji warnings by thematic cluster (filtered by selected age) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-zinc-400">
                {t.lgQuickWarnings}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                <span>
                  {customAgeBracket === 0 ? "TP (0)" : `+${customAgeBracket}`}
                </span>
                <span className="text-zinc-600">·</span>
                <span>
                  {SEVERITY_META[customAgeRule.maxSeverity].emoji}{" "}
                  {t.severities[customAgeRule.maxSeverity].label}
                </span>
                <span className="text-zinc-600">·</span>
                <span>
                  {customAgeRule.allowedCategories.length}/
                  {EMOJI_CATEGORIES.length}
                </span>
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {EMOJI_CLUSTERS.map((cluster) => {
                const clusterCats = EMOJI_CATEGORIES.filter(
                  (c) => c.clusterId === cluster.id
                );
                return (
                  <div
                    key={cluster.id}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-2.5"
                  >
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {t.clusters[cluster.id].label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {clusterCats.map((cat) => {
                        const isAllowed =
                          customAgeRule.allowedCategories.includes(cat.id);
                        const active =
                          isAllowed && customChips.some((c) => c.key === cat.id);
                        const minAge = getMinAgeForCategory(cat.id);
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            disabled={!isAllowed}
                            title={
                              isAllowed
                                ? t.emojiShortLabels[cat.id]
                                : `+${minAge}`
                            }
                            onClick={() => togglePresetCategory(cat.id)}
                            className={`inline-flex items-center gap-1 rounded-xl border px-2 py-1 text-xs transition-all ${
                              !isAllowed
                                ? "border-zinc-800/50 bg-zinc-950/30 text-zinc-600 opacity-40 cursor-not-allowed"
                                : active
                                  ? `${cat.pillClasses} ring-1 ring-white/25 font-medium cursor-pointer`
                                  : "border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 cursor-pointer"
                            }`}
                          >
                            <span>{cat.emoji}</span>
                            <span>{t.emojiShortLabels[cat.id]}</span>
                            {!isAllowed && (
                              <span className="text-[9px] font-semibold text-zinc-500">
                                +{minAge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add custom emoji + meaning */}
          <form
            onSubmit={handleAddCustomChip}
            className="flex flex-col gap-2 border-t border-zinc-800/80 pt-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <span className="text-xs text-zinc-400">{t.lgAddOwn}</span>
            <div className="flex items-center gap-2 sm:flex-1">
              <input
                type="text"
                maxLength={4}
                value={newCustomEmoji}
                onChange={(e) => setNewCustomEmoji(e.target.value)}
                aria-label="Emoji"
                className="w-12 shrink-0 rounded-xl border border-zinc-800 bg-zinc-900 px-2 py-2 sm:py-1.5 text-center text-sm focus:border-amber-400/60 focus:outline-none"
              />
              <input
                type="text"
                value={newCustomMeaning}
                onChange={(e) => setNewCustomMeaning(e.target.value)}
                placeholder={t.lgAddPlaceholder}
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 sm:py-1.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label={t.minIntensity}
                value={clampSeverityToAge(newCustomSeverity, customAgeBracket)}
                onChange={(e) =>
                  setNewCustomSeverity(e.target.value as Severity)
                }
                className="flex-1 sm:flex-none rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-2 sm:py-1.5 text-xs text-zinc-200 focus:border-amber-400/60 focus:outline-none cursor-pointer"
              >
                {allowedSeverities.map((sev) => (
                  <option key={sev} value={sev}>
                    {SEVERITY_META[sev].emoji} {t.severities[sev].label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-500/20 border border-amber-500/40 px-3.5 py-2 sm:py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/30 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {t.lgAdd}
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
