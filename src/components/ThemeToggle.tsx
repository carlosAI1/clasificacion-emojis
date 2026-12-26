"use client";

/**
 * @file ThemeToggle.tsx
 * @description Interruptor día/noche para alternar entre modo Claro y modo Oscuro
 * con persistencia en localStorage (`caremoji_theme_v1`).
 *
 * From Uiverse.io by JustCode14 - https://uiverse.io/JustCode14/red-dingo-61
 * MIT License, Copyright (c) JustCode14
 *
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "caremoji_theme_v1";

interface ThemeToggleProps {
  onThemeChange?: (next: "dark" | "light") => void;
}

export function ThemeToggle({ onThemeChange }: ThemeToggleProps = {}) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  const handleToggle = () => {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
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
    onThemeChange?.(next);
  };

  const isLight = theme === "light";

  return (
    <label
      className="caremoji-theme-switch"
      title={isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
    >
      <input
        type="checkbox"
        checked={isLight}
        onChange={handleToggle}
        aria-label={isLight ? "Activar modo oscuro" : "Activar modo claro"}
      />
      <span className="caremoji-theme-slider" aria-hidden="true">
        <span className="caremoji-theme-star caremoji-theme-star-1" />
        <span className="caremoji-theme-star caremoji-theme-star-2" />
        <span className="caremoji-theme-star caremoji-theme-star-3" />
        <svg viewBox="0 0 16 16" className="caremoji-theme-cloud">
          <path
            transform="matrix(.77976 0 0 .78395-299.99-418.63)"
            fill="#fff"
            d="m391.84 540.91c-.421-.329-.949-.524-1.523-.524-1.351 0-2.451 1.084-2.485 2.435-1.395.526-2.388 1.88-2.388 3.466 0 1.874 1.385 3.423 3.182 3.667v.034h12.73v-.006c1.775-.104 3.182-1.584 3.182-3.395 0-1.747-1.309-3.186-2.994-3.379.007-.106.011-.214.011-.322 0-2.707-2.271-4.901-5.072-4.901-2.073 0-3.856 1.202-4.643 2.925"
          />
        </svg>
      </span>
    </label>
  );
}
