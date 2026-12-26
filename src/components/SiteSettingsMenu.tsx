"use client";

/**
 * @file SiteSettingsMenu.tsx
 * @description Botón y pop-up global de Ajustes presente en todas las páginas de CareMoji.
 * Agrupa el interruptor de Modo seguro (diseño circular giratorio), el selector de tema
 * Claro / Oscuro y el acceso para clasificar una nueva obra en cualquier sección.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MediaWork } from "@/types/content";
import {
  Moon,
  Plus,
  Settings,
  ShieldCheck,
  ShieldOff,
  Sun,
  X,
} from "lucide-react";

const AddWorkModal = dynamic(
  () => import("./AddWorkModal").then((m) => m.AddWorkModal),
  { ssr: false }
);

const STORAGE_KEY = "caremoji_custom_works_v1";
const LEGACY_STORAGE_KEY = "selloemoji_custom_works_v1";
const SAFE_MODE_STORAGE_KEY = "caremoji_safe_mode_v1";
const LEGACY_SAFE_MODE_STORAGE_KEY = "selloemoji_safe_mode_v1";
const THEME_STORAGE_KEY = "caremoji_theme_v1";

export const SAFE_MODE_EVENT = "caremoji:safe-mode-change";
export const CUSTOM_WORKS_EVENT = "caremoji:custom-works-change";

export function SiteSettingsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [safeMode, setSafeMode] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(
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
    return () => window.removeEventListener(SAFE_MODE_EVENT, handleSafeEvent);
  }, []);

  useEffect(() => {
    if (!isOpen || isAddOpen) return;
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
  }, [isOpen, isAddOpen]);

  const toggleSafeMode = () => {
    const next = !safeMode;
    setSafeMode(next);
    try {
      window.localStorage.setItem(SAFE_MODE_STORAGE_KEY, String(next));
    } catch {
      // Ignora errores de almacenamiento local
    }
    window.dispatchEvent(new CustomEvent<boolean>(SAFE_MODE_EVENT, { detail: next }));
  };

  const applyTheme = (next: "dark" | "light") => {
    setTheme(next);
    const root = document.documentElement;
    if (next === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignora errores de almacenamiento local
    }
  };

  const handleAddWork = (work: MediaWork) => {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      const prev = raw ? (JSON.parse(raw) as MediaWork[]) : [];
      const updated = [work, ...(Array.isArray(prev) ? prev : [])];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(
        new CustomEvent<MediaWork[]>(CUSTOM_WORKS_EVENT, { detail: updated })
      );
    } catch {
      // Ignora errores de almacenamiento local
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Abrir ajustes"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Ajustes (Modo seguro, tema y clasificar obra)"
        className="relative inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/4 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/8 hover:text-white cursor-pointer"
      >
        <Settings className="h-3.5 w-3.5 text-slate-300" />
        <span className="hidden sm:inline">Ajustes</span>
        {safeMode && (
          <span
            aria-label="Modo seguro activo"
            className="h-2 w-2 rounded-full bg-emerald-400"
          />
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="site-settings-title"
          className="animate-modal-pop absolute right-0 top-full z-50 mt-2 w-72 sm:w-80 overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
        >
          {/* Cabecera compacta */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Settings className="h-3.5 w-3.5 text-slate-300" />
              <h2
                id="site-settings-title"
                className="text-xs font-bold uppercase tracking-wider text-white"
              >
                Ajustes
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar ajustes"
              className="rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Opciones compactas */}
          <div className="space-y-3 p-3.5">
            {/* 1. Modo seguro */}
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-white">
                  Modo seguro
                </span>
                <span className="block text-[11px] text-slate-400">
                  {safeMode
                    ? "Filtro activo en catálogo"
                    : "Oculta contenido extremo"}
                </span>
              </div>

              <label
                title="Oculta obras con nivel Extremo (4/4), contenido adulto elevado (≥ 3/4) o Tortura (≥ 2/4)"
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
                    "relative flex h-8 w-8 items-center justify-center rounded-full p-0.5 shadow-md transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400",
                    safeMode ? "bg-emerald-500" : "bg-rose-500/80",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "flex h-6.5 w-6.5 items-center justify-center rounded-full bg-slate-950 shadow-sm transition-transform duration-500 ease-out group-hover/safe:scale-80",
                      safeMode ? "rotate-0" : "-rotate-180",
                    ].join(" ")}
                  >
                    {safeMode ? (
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <ShieldOff className="h-3.5 w-3.5 text-rose-400" />
                    )}
                  </span>
                </span>
              </label>
            </div>

            {/* 2. Modo claro / oscuro */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
              <span className="text-xs font-semibold text-white">
                Apariencia
              </span>

              <div
                role="group"
                aria-label="Selector de tema"
                className="inline-flex shrink-0 items-center rounded-xl border border-white/15 bg-white/4 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => applyTheme("dark")}
                  aria-pressed={theme === "dark"}
                  className={[
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                    theme === "dark"
                      ? "bg-white text-slate-950"
                      : "text-slate-300 hover:text-white",
                  ].join(" ")}
                >
                  <Moon className="h-3 w-3" />
                  <span>Oscuro</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyTheme("light")}
                  aria-pressed={theme === "light"}
                  className={[
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                    theme === "light"
                      ? "bg-white text-slate-950"
                      : "text-slate-300 hover:text-white",
                  ].join(" ")}
                >
                  <Sun className="h-3 w-3" />
                  <span>Claro</span>
                </button>
              </div>
            </div>

            {/* 3. Clasificar obra */}
            <div className="border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsAddOpen(true);
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-slate-200 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Clasificar nueva obra</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddOpen && (
        <AddWorkModal
          open={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          onAdd={handleAddWork}
        />
      )}
    </div>
  );
}
