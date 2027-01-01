"use client";

/**
 * @file SiteSettingsMenu.tsx
 * @description Botón y pop-up global de Ajustes presente en todas las páginas de CareMoji.
 * Agrupa tarjetas interactivas para el Modo seguro y el selector de apariencia Claro / Oscuro.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { triggerHaptic } from "@/lib/capacitor";
import {
  Palette,
  Settings,
  ShieldCheck,
  ShieldOff,
  X,
} from "./Icons";

const SAFE_MODE_STORAGE_KEY = "caremoji_safe_mode_v1";
const LEGACY_SAFE_MODE_STORAGE_KEY = "selloemoji_safe_mode_v1";

export const SAFE_MODE_EVENT = "caremoji:safe-mode-change";

export function SiteSettingsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [safeMode, setSafeMode] = useState(false);
  const [themeLabel, setThemeLabel] = useState<"dark" | "light">("dark");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setThemeLabel(
      document.documentElement.classList.contains("light") ? "light" : "dark"
    );

    try {
      const savedSafe =
        window.localStorage.getItem(SAFE_MODE_STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_SAFE_MODE_STORAGE_KEY);
      if (savedSafe === "true") setSafeMode(true);
    } catch {
      // Ignora errores de almacenamiento local
    }

    const handleSafeEvent = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      if (typeof detail === "boolean") setSafeMode(detail);
    };

    window.addEventListener(SAFE_MODE_EVENT, handleSafeEvent);
    return () => {
      window.removeEventListener(SAFE_MODE_EVENT, handleSafeEvent);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const toggleSafeMode = () => {
    const next = !safeMode;
    setSafeMode(next);
    void triggerHaptic("selection");
    try {
      window.localStorage.setItem(SAFE_MODE_STORAGE_KEY, String(next));
    } catch {
      // Ignora errores de almacenamiento local
    }
    window.dispatchEvent(
      new CustomEvent<boolean>(SAFE_MODE_EVENT, { detail: next })
    );
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Abrir ajustes"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Ajustes (Modo seguro y tema)"
        className={[
          "relative inline-flex h-11 w-11 items-center justify-center rounded-full border text-xs font-semibold backdrop-blur-md transition active:scale-92 cursor-pointer lg:h-auto lg:w-auto lg:gap-1.5 lg:px-3.5 lg:py-1.5 lg:active:scale-100",
          isOpen
            ? "border-white/30 bg-white/15 text-white"
            : "border-white/10 bg-white/6 text-slate-200 hover:border-white/25 hover:bg-white/12 hover:text-white",
        ].join(" ")}
      >
        <Settings
          className={[
            "h-4 w-4 lg:h-3.5 lg:w-3.5 transition-transform duration-300",
            isOpen ? "rotate-90 text-white" : "text-slate-300",
          ].join(" ")}
        />
        <span className="hidden lg:inline">Ajustes</span>
        {safeMode && (
          <span
            aria-label="Modo seguro activo"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] lg:static"
          />
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="site-settings-title"
          className="animate-modal-pop absolute right-0 top-full z-50 mt-2.5 w-80 sm:w-88 overflow-hidden rounded-3xl border border-white/15 bg-slate-950/98 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          {/* Filete luminoso multicolor superior */}
          <div
            aria-hidden="true"
            className="caremoji-accent-line pointer-events-none absolute inset-x-4 top-0 h-0.5"
          />

          {/* Cabecera */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="caremoji-accent-surface flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 text-white">
                <Settings className="h-4 w-4" />
              </span>
              <div>
                <h2
                  id="site-settings-title"
                  className="text-xs font-bold uppercase tracking-wider text-white"
                >
                  Ajustes
                </h2>
                <p className="text-[11px] text-slate-400">
                  Preferencias de CareMoji
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar ajustes"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Cuerpo con tarjetas modulares */}
          <div className="space-y-2.5 p-3.5">
            {/* 1. Modo seguro */}
            <div
              className={[
                "flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors",
                safeMode
                  ? "border-emerald-400/35 bg-emerald-500/10"
                  : "border-white/10 bg-white/3",
              ].join(" ")}
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">
                    Modo seguro
                  </span>
                  <span
                    className={[
                      "rounded-full px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide",
                      safeMode
                        ? "bg-emerald-500/25 text-emerald-300"
                        : "bg-white/10 text-slate-400",
                    ].join(" ")}
                  >
                    {safeMode ? "Activo" : "Off"}
                  </span>
                </div>
                <p className="text-[11px] leading-snug text-slate-400">
                  {safeMode
                    ? "Ocultando contenido extremo y adulto elevado."
                    : "Oculta nivel 4/4, sexual/BDSM ≥ 3 y tortura ≥ 2."}
                </p>
              </div>

              <label
                title="Activar o desactivar Modo seguro"
                className="group/safe relative inline-flex shrink-0 items-center cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={safeMode}
                  onChange={toggleSafeMode}
                  aria-label={
                    safeMode ? "Desactivar Modo seguro" : "Activar Modo seguro"
                  }
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={[
                    "relative flex h-9 w-9 items-center justify-center rounded-full p-0.5 shadow-md transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-400",
                    safeMode ? "bg-emerald-500" : "bg-rose-500/80",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-950 shadow-sm transition-transform duration-500 ease-out group-hover/safe:scale-85",
                      safeMode ? "rotate-0" : "-rotate-180",
                    ].join(" ")}
                  >
                    {safeMode ? (
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <ShieldOff className="h-4 w-4 text-rose-400" />
                    )}
                  </span>
                </span>
              </label>
            </div>

            {/* 2. Apariencia Claro / Oscuro */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/3 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                  <Palette className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-white">
                    Apariencia
                  </span>
                  <span className="block text-[11px] text-slate-400">
                    {themeLabel === "light" ? "Tema claro" : "Tema oscuro"}
                  </span>
                </div>
              </div>

              <ThemeToggle onThemeChange={setThemeLabel} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
