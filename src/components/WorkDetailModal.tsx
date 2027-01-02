"use client";

/**
 * @file WorkDetailModal.tsx
 * @description Modal de detalle sin spoilers montado vía `createPortal` en `document.body`,
 * con marco y botones outlined en el tono dinámico de la obra, cabecera panorámica optimizada
 * para backdrops, *bottom sheet* móvil con arrastre táctil 1:1 en DOM (`requestAnimationFrame`
 * + `touchmove` no pasivo + respuesta háptica), barras de intensidad animadas, copia de ficha
 * en emojis y comparativa lado a lado por etapas.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  INTENSITY_MAP,
  MEDIA_TYPE_MAP,
  WARNING_CATEGORIES,
  WARNING_MAP,
  getMaxIntensity,
} from "@/data/warnings";
import { triggerHaptic } from "@/lib/capacitor";
import { IntensityLevel, MediaWork, WarningEntry, WarningId } from "@/types/content";
import { AgeBadge } from "./AgeBadge";
import { EmojiBubble } from "./EmojiBubble";
import {
  ArrowRight,
  ArrowRightLeft,
  Check,
  Copy,
  X,
} from "./Icons";

interface CircularIntensityBubbleProps {
  warningId: WarningId;
  intensity: IntensityLevel;
  size?: "sm" | "md";
  delayMs?: number;
}

const RING_ANGLES = [-82, 8, 98, 188] as const;

function CircularIntensityBubble({
  warningId,
  intensity,
  size = "md",
  delayMs = 0,
}: CircularIntensityBubbleProps) {
  const lvl = INTENSITY_MAP[intensity];
  const outerClass = size === "md" ? "h-16 w-16" : "h-13.5 w-13.5";
  // Retardo base para que el barrido horario comience justo tras abrirse el pop-up
  const startDelay = 240 + delayMs;

  return (
    <div
      className={`relative ${outerClass} shrink-0 flex items-center justify-center transition-transform duration-300 ease-out group-hover/warn:scale-108`}
      aria-label={`Intensidad ${lvl.label} (${intensity} de 4)`}
    >
      <svg
        viewBox="0 0 68 68"
        fill="none"
        aria-hidden="true"
        className="animate-ring-container pointer-events-none absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover/warn:rotate-12"
        style={{ animationDelay: `${Math.max(0, startDelay - 120)}ms` }}
      >
        {RING_ANGLES.map((angle, idx) => {
          const isFilled = idx < intensity;
          const segDelay = startDelay + idx * 140;
          return (
            <g key={angle} transform={`rotate(${angle} 34 34)`}>
              {/* Pista base del segmento */}
              <circle
                cx="34"
                cy="34"
                r="30"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="36 153"
              />
              {/* Arco iluminado en barrido horario secuencial según nivel (1..4) */}
              {isFilled && (
                <circle
                  cx="34"
                  cy="34"
                  r="30"
                  stroke={lvl.accentHex}
                  strokeWidth="3.85"
                  strokeLinecap="round"
                  strokeDasharray="36 153"
                  className="animate-ring-segment"
                  style={{
                    animationDelay: `${segDelay}ms, ${segDelay + 600}ms`,
                    filter: `drop-shadow(0 0 3px ${lvl.accentHex}55)`,
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      <div
        className="animate-ring-bubble"
        style={{ animationDelay: `${startDelay - 60}ms` }}
      >
        <EmojiBubble
          warningId={warningId}
          intensity={intensity}
          size={size}
          showTooltip={false}
        />
      </div>
    </div>
  );
}

interface WorkDetailModalProps {
  work: MediaWork | null;
  onClose: () => void;
}

interface ToneToken {
  hex: string;
  rgb: string;
  neutral?: boolean;
}

const WORK_TONE_TOKENS: Record<string, ToneToken> = {
  amber: { hex: "#f59e0b", rgb: "245, 158, 11" },
  orange: { hex: "#f97316", rgb: "249, 115, 22" },
  yellow: { hex: "#facc15", rgb: "250, 204, 21" },
  red: { hex: "#ef4444", rgb: "239, 68, 68" },
  rose: { hex: "#f43f5e", rgb: "244, 63, 94" },
  fuchsia: { hex: "#d946ef", rgb: "217, 70, 239" },
  purple: { hex: "#a855f7", rgb: "168, 85, 247" },
  violet: { hex: "#8b5cf6", rgb: "139, 92, 246" },
  indigo: { hex: "#6366f1", rgb: "99, 102, 241" },
  blue: { hex: "#3b82f6", rgb: "59, 130, 246" },
  sky: { hex: "#38bdf8", rgb: "56, 189, 248" },
  cyan: { hex: "#06b6d4", rgb: "6, 182, 212" },
  teal: { hex: "#14b8a6", rgb: "20, 184, 166" },
  emerald: { hex: "#10b981", rgb: "16, 185, 129" },
  slate: { hex: "#94a3b8", rgb: "148, 163, 184", neutral: true },
  zinc: { hex: "#a1a1aa", rgb: "161, 161, 170", neutral: true },
  stone: { hex: "#a8a29e", rgb: "168, 162, 158", neutral: true },
  neutral: { hex: "#a3a3a3", rgb: "163, 163, 163", neutral: true },
};

function getWorkToneStyle(accentGradient: string): React.CSSProperties {
  const matches = Array.from(
    accentGradient.matchAll(/(?:from|via|to)-([a-z]+)-/g),
    (m) => WORK_TONE_TOKENS[m[1]]
  ).filter((t): t is ToneToken => Boolean(t));

  const chromatic = matches.filter((t) => !t.neutral);
  const primary = chromatic[0] ?? matches[0] ?? WORK_TONE_TOKENS.slate;
  const stops = matches.length >= 2 ? matches : [primary, primary];

  const outlineGradient =
    stops.length === 3
      ? `linear-gradient(135deg, ${stops[0].hex} 0%, ${stops[1].hex} 50%, ${stops[2].hex} 100%)`
      : `linear-gradient(135deg, ${stops[0].hex} 0%, ${stops[1].hex} 100%)`;

  return {
    "--work-outline": outlineGradient,
    "--work-glow": `rgba(${primary.rgb}, 0.18)`,
    "--work-tint": `rgba(${primary.rgb}, 0.07)`,
    "--work-tint-hover": `rgba(${primary.rgb}, 0.12)`,
    "--work-tint-light": `rgba(${primary.rgb}, 0.04)`,
    "--work-tint-light-hover": `rgba(${primary.rgb}, 0.09)`,
  } as React.CSSProperties;
}

export function WorkDetailModal({
  work,
  onClose,
}: WorkDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("compare");
  const [hasEntered, setHasEntered] = useState(false);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const sheetContainerRef = useRef<HTMLDivElement>(null);
  const handlePillRef = useRef<HTMLSpanElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{
    startY: number;
    startX: number;
    lastY: number;
    lastTime: number;
    velocity: number;
    axis: "x" | "y" | null;
    fromHandle: boolean;
    passedThreshold: boolean;
  } | null>(null);

  const resetSheetVisuals = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (sheetContainerRef.current) {
      sheetContainerRef.current.style.transform = "";
    }
    if (backdropRef.current) {
      backdropRef.current.style.opacity = "";
    }
    if (handlePillRef.current) {
      handlePillRef.current.style.transform = "";
      handlePillRef.current.style.backgroundColor = "";
    }
  }, []);

  const triggerSmoothClose = useCallback(() => {
    if (isDismissing) return;
    triggerHaptic("light");
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setIsDismissing(true);
      setIsDraggingSheet(false);
      setHasEntered(true);
      if (sheetContainerRef.current) {
        sheetContainerRef.current.style.transform = "translate3d(0, 100%, 0)";
      }
      if (backdropRef.current) {
        backdropRef.current.style.opacity = "0";
      }
      window.setTimeout(() => {
        onClose();
      }, 240);
    } else {
      onClose();
    }
  }, [isDismissing, onClose]);

  useEffect(() => {
    resetSheetVisuals();
    setHasEntered(false);
    setIsDraggingSheet(false);
    setIsDismissing(false);
  }, [work, resetSheetVisuals]);

  // Listener nativo no pasivo para seguimiento táctil 1:1 a 60/120fps sin re-renders ni pull-to-refresh
  useEffect(() => {
    const container = sheetContainerRef.current;
    if (!work || !container) return;

    const DISMISS_DISTANCE = 105;

    const onNativeTouchMove = (e: TouchEvent) => {
      const g = dragRef.current;
      if (!g || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dy = touch.clientY - g.startY;
      const dx = touch.clientX - g.startX;

      if (!g.axis) {
        if (Math.abs(dy) < 5 && Math.abs(dx) < 5) return;
        if (Math.abs(dx) > Math.abs(dy) || dy < 0) {
          dragRef.current = null;
          return;
        }
        g.axis = "y";
        setHasEntered(true);
        setIsDraggingSheet(true);
      }

      if (g.axis !== "y") return;

      // Bloquea el pull-to-refresh y rebote nativo mientras se arrastra la hoja
      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      const dt = Math.max(1, now - g.lastTime);
      const instantVelocity = (touch.clientY - g.lastY) / dt;
      // Suavizado exponencial de velocidad para flicks naturales
      g.velocity = g.velocity * 0.45 + instantVelocity * 0.55;
      g.lastY = touch.clientY;
      g.lastTime = now;

      const clamped = Math.max(0, dy);
      const pastNow = clamped >= DISMISS_DISTANCE;
      if (pastNow !== g.passedThreshold) {
        g.passedThreshold = pastNow;
        if (pastNow) triggerHaptic("light");
      }

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        if (sheetContainerRef.current) {
          sheetContainerRef.current.style.transform = `translate3d(0, ${clamped}px, 0)`;
        }
        if (backdropRef.current) {
          backdropRef.current.style.opacity = String(
            Math.max(0.15, 1 - clamped / 380)
          );
        }
        if (handlePillRef.current) {
          handlePillRef.current.style.transform = pastNow
            ? "scaleX(1.22)"
            : "scaleX(1)";
          handlePillRef.current.style.backgroundColor = pastNow
            ? "rgba(255, 255, 255, 0.95)"
            : "";
        }
      });
    };

    container.addEventListener("touchmove", onNativeTouchMove, {
      passive: false,
    });
    return () => {
      container.removeEventListener("touchmove", onNativeTouchMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [work]);

  useEffect(() => {
    if (!work) return;
    if (work.segments && work.segments.length >= 2) {
      setActiveTab("compare");
    } else if (work.segments && work.segments.length === 1) {
      setActiveTab(work.segments[0].id);
    } else {
      setActiveTab("default");
    }
  }, [work]);

  useEffect(() => {
    if (!work) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [work, onClose]);

  const comparisonRows = useMemo(() => {
    if (!work?.segments || work.segments.length < 2) return [];
    const first = work.segments[0];
    const second = work.segments[1];

    const firstMap = new Map(first.warnings.map((w) => [w.warningId, w]));
    const secondMap = new Map(second.warnings.map((w) => [w.warningId, w]));

    return WARNING_CATEGORIES.filter(
      (cat) => firstMap.has(cat.id) || secondMap.has(cat.id)
    )
      .map((cat) => {
        const w1 = firstMap.get(cat.id);
        const w2 = secondMap.get(cat.id);
        const lvl1 = w1?.intensity ?? 0;
        const lvl2 = w2?.intensity ?? 0;
        return {
          category: cat,
          first: w1,
          second: w2,
          delta: lvl2 - lvl1,
          peak: Math.max(lvl1, lvl2),
        };
      })
      .sort((a, b) => b.delta - a.delta || b.peak - a.peak);
  }, [work]);

  if (!work || typeof document === "undefined") return null;

  const hasSegments = Boolean(work.segments && work.segments.length >= 2);
  const media = MEDIA_TYPE_MAP[work.mediaType];
  const maxIntensity = getMaxIntensity(work.warnings);
  const maxConfig = maxIntensity ? INTENSITY_MAP[maxIntensity] : null;
  const workToneStyle = getWorkToneStyle(work.accentGradient);

  const formatEmojiLine = (entries: WarningEntry[]) =>
    [...entries]
      .sort((a, b) => b.intensity - a.intensity)
      .map((w) => `${WARNING_MAP[w.warningId].emoji}${INTENSITY_MAP[w.intensity].dotEmoji}`)
      .join(" ");

  const handleCopySummary = async () => {
    let text = "";
    if (hasSegments && work.segments) {
      const segSummaries = work.segments
        .map(
          (seg) =>
            `${seg.label} (${seg.ageGuidance ?? work.ageGuidance}): ${
              formatEmojiLine(seg.warnings) || "🌿"
            }`
        )
        .join(" | ");
      text = `${media.emoji} ${work.title} (${work.year}) — ${segSummaries}`;
    } else {
      const emojiLine = formatEmojiLine(work.warnings);
      text = `${media.emoji} ${work.title} (${work.year}) [${work.ageGuidance}] — ${
        emojiLine || "🌿 Sin advertencias"
      }`;
    }

    try {
      await navigator.clipboard.writeText(text);
      triggerHaptic("medium");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  const selectedSegment = work.segments?.find((s) => s.id === activeTab);
  const listToDisplay: WarningEntry[] = selectedSegment
    ? [...selectedSegment.warnings].sort((a, b) => b.intensity - a.intensity)
    : [...work.warnings].sort((a, b) => b.intensity - a.intensity);

  const handleSheetTouchStart = (
    e: React.TouchEvent<HTMLDivElement>,
    fromHandle = false
  ) => {
    if (e.touches.length !== 1 || window.innerWidth >= 640 || isDismissing) {
      return;
    }
    const scrollEl = sheetRef.current;
    // Solo permite arrastrar hacia abajo si estamos arriba del todo o agarrando el tirador
    if (!fromHandle && scrollEl && scrollEl.scrollTop > 2) return;

    const touch = e.touches[0];
    dragRef.current = {
      startY: touch.clientY,
      startX: touch.clientX,
      lastY: touch.clientY,
      lastTime: performance.now(),
      velocity: 0,
      axis: null,
      fromHandle,
      passedThreshold: false,
    };
  };

  const handleSheetTouchEnd = () => {
    const g = dragRef.current;
    dragRef.current = null;
    if (!g || g.axis !== "y") {
      setIsDraggingSheet(false);
      return;
    }

    const dy = g.lastY - g.startY;
    const isFastFlick = g.velocity > 0.42 && dy > 24;
    const isPastThreshold = dy >= 105;

    if (isFastFlick || isPastThreshold) {
      triggerSmoothClose();
    } else {
      setIsDraggingSheet(false);
      resetSheetVisuals();
    }
  };

  return createPortal(
    <div
      ref={backdropRef}
      className={[
        "fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-4 overscroll-contain",
        !hasEntered && !isDismissing ? "animate-fade-in" : "",
        isDraggingSheet
          ? "transition-none"
          : "transition-opacity duration-240 ease-out",
      ].join(" ")}
      onClick={triggerSmoothClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-work-title"
    >
      <div
        ref={sheetContainerRef}
        onAnimationEnd={() => setHasEntered(true)}
        onTouchStart={(e) => handleSheetTouchStart(e, false)}
        onTouchEnd={handleSheetTouchEnd}
        onTouchCancel={handleSheetTouchEnd}
        style={workToneStyle}
        className={[
          "caremoji-work-modal relative w-full max-w-2xl rounded-t-3xl sm:rounded-3xl p-[1.5px] pb-0 sm:p-[1.5px]",
          !hasEntered && !isDismissing
            ? "animate-sheet-up sm:animate-modal-pop"
            : "",
          isDraggingSheet
            ? "will-change-transform transition-none"
            : "transition-transform duration-260 ease-[cubic-bezier(0.22,1,0.36,1)]",
        ].join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="caremoji-work-modal-inner flex max-h-[92dvh] sm:max-h-[90vh] flex-col overflow-hidden rounded-t-[calc(1.5rem-1.5px)] sm:rounded-[calc(1.5rem-1.5px)]">
        <div
          ref={sheetRef}
          style={{ WebkitOverflowScrolling: "touch" }}
          className="flex-1 overflow-y-auto overscroll-contain touch-pan-y"
        >
        {/* Header banner con fondo panorámico y póster */}
        <div
          onTouchStart={(e) => {
            e.stopPropagation();
            handleSheetTouchStart(e, true);
          }}
          className={[
            "keep-dark relative overflow-hidden bg-linear-to-br border-b border-white/10",
            work.accentGradient,
            work.backdropUrl
              ? "px-4 pt-24 pb-4 sm:px-6 sm:pt-36 sm:pb-5"
              : "px-4 pt-8 pb-4 sm:p-6 sm:pb-5",
          ].join(" ")}
        >
          {(work.backdropUrl || work.posterUrl) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={work.backdropUrl ?? work.posterUrl}
              alt=""
              aria-hidden="true"
              className={[
                "pointer-events-none absolute inset-0 h-full w-full object-cover",
                work.backdropUrl
                  ? "object-[center_20%] opacity-80 brightness-[0.74] contrast-[1.04]"
                  : "object-center scale-115 blur-md opacity-35 brightness-[0.75]",
              ].join(" ")}
            />
          )}
          <div
            aria-hidden="true"
            className={[
              "pointer-events-none absolute inset-0 bg-linear-to-t",
              work.backdropUrl
                ? "from-[#080c16] via-[#080c16]/75 via-50% to-[#080c16]/35"
                : "from-[#080c16]/95 via-[#080c16]/65 to-[#080c16]/35",
            ].join(" ")}
          />
          {work.backdropUrl && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#080c16]/60 via-[#080c16]/25 to-transparent"
            />
          )}

          {/* Zona táctil dedicada del tirador superior en móvil (deslizar hacia abajo para cerrar) */}
          <div
            onTouchStart={(e) => {
              e.stopPropagation();
              handleSheetTouchStart(e, true);
            }}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-20 flex h-9 items-start justify-center pt-2.5 touch-none sm:hidden"
          >
            <span
              ref={handlePillRef}
              className="h-1.5 w-12 rounded-full bg-white/65 shadow-[0_1px_4px_rgba(0,0,0,0.65)] transition-[transform,background-color] duration-150"
            />
          </div>

          <button
            type="button"
            onTouchStart={(e) => e.stopPropagation()}
            onClick={triggerSmoothClose}
            aria-label="Cerrar detalle"
            className="caremoji-work-outline absolute right-3 top-3 sm:right-4 sm:top-4 z-30 flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full text-slate-100 backdrop-blur-md touch-manipulation transition active:scale-90 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative z-10 flex items-end gap-3.5 sm:gap-5 pr-12 sm:pr-12">
            {work.posterUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={work.posterUrl}
                alt={`Póster de ${work.title}`}
                className="h-28 w-19 sm:h-40 sm:w-28 shrink-0 rounded-xl object-cover shadow-2xl ring-1 ring-white/30"
              />
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10.5px] sm:text-xs font-semibold ${media.accentClass}`}
                >
                  <span>{media.emoji}</span>
                  <span>{media.singularLabel}</span>
                </span>
                <AgeBadge
                  ageGuidance={selectedSegment?.ageGuidance ?? work.ageGuidance}
                  size="sm"
                />
                {hasSegments && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10.5px] sm:text-xs font-semibold text-amber-200">
                    <ArrowRightLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span className="sm:hidden">Tono</span>
                    <span className="hidden sm:inline">Cambio de tono por etapas</span>
                  </span>
                )}
                {maxConfig && (
                  <span
                    className={`hidden sm:inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
                  >
                    Pico máx: {maxConfig.label}
                  </span>
                )}
              </div>

              <h2
                id="modal-work-title"
                className="mt-2 sm:mt-3 text-lg sm:text-2xl font-extrabold leading-tight tracking-tight text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]"
              >
                {work.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-200/95 leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                <span className="hidden sm:inline text-slate-300">
                  {media.creatorLabel}:{" "}
                </span>
                {work.creator} · {work.year} · {work.genre}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:p-6 space-y-5">
          {/* Resumen rápido + acción copiar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-slate-900/55 px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-white">
                {listToDisplay.length}{" "}
                {listToDisplay.length === 1 ? "advertencia" : "advertencias"}
              </span>
              {maxConfig && (
                <>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${maxConfig.badgeBg} ${maxConfig.badgeText}`}
                  >
                    <span>{maxConfig.dotEmoji}</span>
                    <span>Pico {maxConfig.label}</span>
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="caremoji-work-outline inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-3 sm:py-1 text-xs font-semibold transition active:scale-95 touch-manipulation cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copiar ficha</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
            {work.synopsis}
          </p>

          {/* Tone shift callout */}
          {work.toneShiftNote && (
            <div className="rounded-2xl border border-amber-400/30 border-l-4 border-l-amber-400 bg-amber-500/10 p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                <ArrowRightLeft className="h-4 w-4" />
                <span>Cambio de tono detectado</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-100/90">
                {work.toneShiftNote}
              </p>
            </div>
          )}

          {/* Sección de burbujas con barra de intensidad circular */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {hasSegments
                  ? "Evolución de burbujas por etapa"
                  : "Desglose de advertencias"}
              </h3>
              <span className="text-[10.5px] text-slate-500">
                Anillo de 4 niveles
              </span>
            </div>

            {/* Stage Tabs when work has segments */}
            {hasSegments && work.segments && (
              <div className="no-scrollbar touch-scroll-x mb-4 flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic("selection");
                    setActiveTab("compare");
                  }}
                  className={[
                    "shrink-0 sm:flex-1 rounded-xl px-3.5 py-2.5 sm:px-3 sm:py-2 text-xs font-semibold transition active:scale-95 touch-manipulation cursor-pointer",
                    activeTab === "compare"
                      ? "caremoji-work-outline font-bold shadow"
                      : "text-slate-300 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  🔀 Comparativa ({work.segments[0].label} →{" "}
                  {work.segments[1].label})
                </button>
                {work.segments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic("selection");
                      setActiveTab(seg.id);
                    }}
                    className={[
                      "shrink-0 rounded-xl px-3.5 py-2.5 sm:px-3 sm:py-2 text-xs font-semibold transition active:scale-95 touch-manipulation cursor-pointer",
                      activeTab === seg.id
                        ? "caremoji-work-outline font-bold shadow"
                        : "text-slate-400 hover:bg-white/5 hover:text-white",
                    ].join(" ")}
                  >
                    {seg.label} {seg.ageGuidance ? `(${seg.ageGuidance})` : ""}
                  </button>
                ))}
              </div>
            )}

            {/* Comparison View — rediseño compacto en tarjetas de 2 columnas */}
            {hasSegments && activeTab === "compare" && work.segments ? (
              <div className="space-y-3.5">
                {/* Tarjetas de cabecera de etapas */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/55 p-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-white">
                        {work.segments[0].label}
                      </span>
                      {work.segments[0].ageGuidance && (
                        <AgeBadge
                          ageGuidance={work.segments[0].ageGuidance}
                          size="xs"
                        />
                      )}
                    </div>
                    {work.segments[0].subtitle && (
                      <span className="mt-0.5 block line-clamp-2 text-[10.5px] leading-snug text-slate-400">
                        {work.segments[0].subtitle}
                      </span>
                    )}
                  </div>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>

                  <div className="min-w-0 text-right">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {work.segments[1].ageGuidance && (
                        <AgeBadge
                          ageGuidance={work.segments[1].ageGuidance}
                          size="xs"
                        />
                      )}
                      <span className="text-xs font-bold text-white">
                        {work.segments[1].label}
                      </span>
                    </div>
                    {work.segments[1].subtitle && (
                      <span className="mt-0.5 block line-clamp-2 text-[10.5px] leading-snug text-slate-400">
                        {work.segments[1].subtitle}
                      </span>
                    )}
                  </div>
                </div>

                {/* Cuadrícula de tarjetas comparativas con anillos circulares animados */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {comparisonRows.map(({ category, first, second, delta }, rowIdx) => (
                    <div
                      key={`${activeTab}-${category.id}`}
                      className="group/warn animate-fade-in-up flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/65 p-3.5 transition-colors hover:border-white/18"
                      style={{
                        animationDelay: `${Math.min(rowIdx * 45, 280)}ms`,
                      }}
                    >
                      {/* Cabecera de categoría + variación */}
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold leading-snug text-white">
                          {category.label}
                        </span>
                        {delta > 0 ? (
                          <span className="shrink-0 inline-flex items-center rounded-full border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 text-[10.5px] font-bold text-rose-200">
                            {first ? `↑ +${delta}` : "✨ Nueva"}
                          </span>
                        ) : delta < 0 ? (
                          <span className="shrink-0 inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-bold text-emerald-200">
                            ↓ -{Math.abs(delta)}
                          </span>
                        ) : (
                          <span className="shrink-0 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10.5px] font-medium text-slate-300">
                            = Igual
                          </span>
                        )}
                      </div>

                      {/* Comparativa visual de anillos circulares (Etapa 1 -> Etapa 2) */}
                      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border border-white/8 bg-black/25 px-2.5 py-2.5">
                        {/* Etapa 1 */}
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          {first ? (
                            <>
                              <CircularIntensityBubble
                                warningId={category.id}
                                intensity={first.intensity}
                                size="sm"
                                delayMs={rowIdx * 75}
                              />
                              <span
                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${INTENSITY_MAP[first.intensity].badgeBg} ${INTENSITY_MAP[first.intensity].badgeText}`}
                              >
                                {first.intensity}/4
                              </span>
                            </>
                          ) : (
                            <>
                              <div className="flex h-13.5 w-13.5 items-center justify-center rounded-full border-2 border-dashed border-white/15 bg-white/5 text-base opacity-35">
                                {category.emoji}
                              </div>
                              <span className="text-[10px] font-medium text-slate-500">
                                Sin alerta
                              </span>
                            </>
                          )}
                        </div>

                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 group-hover/warn:translate-x-0.5" />

                        {/* Etapa 2 */}
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          {second ? (
                            <>
                              <CircularIntensityBubble
                                warningId={category.id}
                                intensity={second.intensity}
                                size="sm"
                                delayMs={rowIdx * 75 + 180}
                              />
                              <span
                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${INTENSITY_MAP[second.intensity].badgeBg} ${INTENSITY_MAP[second.intensity].badgeText}`}
                              >
                                {second.intensity}/4
                              </span>
                            </>
                          ) : (
                            <>
                              <div className="flex h-13.5 w-13.5 items-center justify-center rounded-full border-2 border-dashed border-white/15 bg-white/5 text-base opacity-35">
                                {category.emoji}
                              </div>
                              <span className="text-[10px] font-medium text-slate-500">
                                Sin alerta
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Nota evolutiva concisa */}
                      <p className="text-xs leading-relaxed text-slate-300">
                        {second?.note || first?.note || category.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : listToDisplay.length === 0 ? (
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                🌿 Esta obra no registra advertencias de contenido destacables.
              </div>
            ) : (
              <div className="space-y-3">
                {selectedSegment?.subtitle && (
                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200">
                    <span className="font-bold">{selectedSegment.label}:</span>{" "}
                    {selectedSegment.subtitle}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {listToDisplay.map((entry, rowIdx) => {
                    const cat = WARNING_MAP[entry.warningId];
                    const lvl = INTENSITY_MAP[entry.intensity];
                    return (
                      <div
                        key={`${activeTab}-${entry.warningId}-${entry.intensity}`}
                        className="group/warn animate-fade-in-up flex items-start gap-3.5 rounded-2xl border border-white/10 bg-slate-900/65 p-3.5 transition-colors hover:border-white/18"
                        style={{
                          animationDelay: `${Math.min(rowIdx * 45, 280)}ms`,
                        }}
                      >
                        <CircularIntensityBubble
                          warningId={entry.warningId}
                          intensity={entry.intensity}
                          size="md"
                          delayMs={rowIdx * 80}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-sm font-bold leading-snug text-white">
                              {cat.label}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-bold ${lvl.badgeBg} ${lvl.badgeText}`}
                            >
                              {lvl.label} · {entry.intensity}/4
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {entry.note || cat.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
