"use client";

/**
 * @file SiteNav.tsx
 * @description Barra de navegación principal persistente en el layout raíz con
 * deslizador elástico sincronizado con la ruta activa mediante `usePathname()`.
 *
 * From Uiverse.io by devsebastian44 - https://uiverse.io/devsebastian44/orange-badger-71
 * MIT License, Copyright (c) devsebastian44 (Sebastian Zhunaula)
 *
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, LayoutGrid, SlidersHorizontal } from "lucide-react";

export const NAV_ITEMS = [
  {
    id: "inicio",
    label: "Inicio",
    description: "Resumen y accesos principales",
    href: "/",
    icon: Home,
  },
  {
    id: "catalogo",
    label: "Catálogo",
    description: "Explora obras y advertencias",
    href: "/catalogo",
    icon: LayoutGrid,
  },
  {
    id: "simulador",
    label: "Simulador",
    description: "Prueba barras y avisos en vivo",
    href: "/simulador",
    icon: SlidersHorizontal,
  },
  {
    id: "glosario",
    label: "Glosario",
    description: "Guía de los 15 emojis y niveles",
    href: "/glosario",
    icon: BookOpen,
  },
] as const;

export function resolveActiveIndex(pathname: string | null): number {
  if (!pathname || pathname === "/") return 0;
  const idx = NAV_ITEMS.findIndex(
    (item) => item.href !== "/" && pathname.startsWith(item.href)
  );
  return idx >= 0 ? idx : 0;
}

export function SiteNav() {
  const pathname = usePathname();
  const activeIndex = resolveActiveIndex(pathname);
  const [isPulsing, setIsPulsing] = useState(false);
  const prevIndexRef = useRef(activeIndex);

  useEffect(() => {
    if (prevIndexRef.current !== activeIndex) {
      prevIndexRef.current = activeIndex;
      setIsPulsing(true);
      const timer = window.setTimeout(() => setIsPulsing(false), 600);
      return () => window.clearTimeout(timer);
    }
  }, [activeIndex]);

  return (
    <nav
      aria-label="Navegación principal"
      className="caremoji-nav-group w-full max-w-md sm:w-105 sm:max-w-none"
    >
      <div
        aria-hidden="true"
        className={[
          "caremoji-nav-slider",
          isPulsing ? "caremoji-nav-slider-pulse" : "",
        ].join(" ")}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />

      {NAV_ITEMS.map(({ id, label, href, icon: Icon }, idx) => {
        const isActive = idx === activeIndex;

        return (
          <Link
            key={id}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={[
              "caremoji-nav-item flex min-w-0 flex-col items-center justify-center gap-0.5 px-2 py-1.5 text-center text-[10px] leading-tight font-semibold sm:flex-row sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs",
              isActive
                ? "caremoji-nav-item-active"
                : "text-slate-300 hover:text-white",
            ].join(" ")}
          >
            <Icon
              className={[
                "h-3.5 w-3.5 shrink-0",
                isActive ? "opacity-100" : "opacity-75",
              ].join(" ")}
            />
            <span className="w-full truncate sm:w-auto">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
