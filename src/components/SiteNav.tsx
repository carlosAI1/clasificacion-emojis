"use client";

/**
 * @file SiteNav.tsx
 * @description Barra de navegación principal persistente en el layout raíz con
 * deslizador suave sincronizado de forma inmediata al hacer clic y con `usePathname()`.
 * Oculta suavemente el nombre en secciones inactivas y lo despliega en la activa.
 *
 * From Uiverse.io by devsebastian44 - https://uiverse.io/devsebastian44/orange-badger-71
 * MIT License, Copyright (c) devsebastian44 (Sebastian Zhunaula)
 *
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, LayoutGrid, SlidersHorizontal } from "lucide-react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", href: "/", icon: Home },
  { id: "catalogo", label: "Catálogo", href: "/catalogo", icon: LayoutGrid },
  {
    id: "simulador",
    label: "Simulador",
    href: "/simulador",
    icon: SlidersHorizontal,
  },
  { id: "glosario", label: "Glosario", href: "/glosario", icon: BookOpen },
] as const;

function resolveActiveIndex(pathname: string | null): number {
  if (!pathname || pathname === "/") return 0;
  const idx = NAV_ITEMS.findIndex(
    (item) => item.href !== "/" && pathname.startsWith(item.href)
  );
  return idx >= 0 ? idx : 0;
}

export function SiteNav() {
  const pathname = usePathname();
  const routeIndex = resolveActiveIndex(pathname);
  const [optimisticIndex, setOptimisticIndex] = useState<number | null>(null);
  const activeIndex = optimisticIndex ?? routeIndex;

  const [sliderStyle, setSliderStyle] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 4, width: 0, ready: false });

  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Limpia el índice optimista en cuanto la ruta real se actualiza
  useEffect(() => {
    setOptimisticIndex(null);
  }, [routeIndex]);

  const measureActive = useCallback(() => {
    const activeEl = itemRefs.current[activeIndex];
    if (!activeEl) return;
    setSliderStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureActive();
    // Remide tras la transición del texto expandido para ajustar con precisión
    const raf = window.requestAnimationFrame(measureActive);
    const t = window.setTimeout(measureActive, 320);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [measureActive]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureActive);
      return () => window.removeEventListener("resize", measureActive);
    }
    const ro = new ResizeObserver(() => measureActive());
    ro.observe(navEl);
    for (const el of itemRefs.current) {
      if (el) ro.observe(el);
    }
    return () => ro.disconnect();
  }, [measureActive]);

  return (
    <nav
      ref={navRef}
      aria-label="Navegación principal"
      className="caremoji-nav-group inline-flex items-center gap-1"
    >
      <div
        aria-hidden="true"
        className="caremoji-nav-slider"
        style={{
          transform: `translate3d(${sliderStyle.left}px, 0, 0)`,
          width: sliderStyle.ready ? `${sliderStyle.width}px` : undefined,
          opacity: sliderStyle.ready ? 1 : 0,
        }}
      />

      {NAV_ITEMS.map(({ id, label, href, icon: Icon }, idx) => {
        const isActive = idx === activeIndex;

        return (
          <Link
            key={id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            href={href}
            aria-label={label}
            title={label}
            aria-current={idx === routeIndex ? "page" : undefined}
            onClick={() => {
              if (idx !== activeIndex) {
                setOptimisticIndex(idx);
              }
            }}
            className={[
              "caremoji-nav-item flex h-9 items-center justify-center rounded-full text-xs font-semibold transition-[padding,color] duration-300 ease-out",
              isActive
                ? "caremoji-nav-item-active px-3.5"
                : "px-2.5 text-slate-300 hover:text-white",
            ].join(" ")}
          >
            <Icon
              className={[
                "h-4 w-4 shrink-0 transition-opacity duration-200",
                isActive ? "opacity-100" : "opacity-80",
              ].join(" ")}
            />
            <span
              className={[
                "overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-out",
                isActive
                  ? "ml-1.5 max-w-24 opacity-100"
                  : "ml-0 max-w-0 opacity-0",
              ].join(" ")}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
