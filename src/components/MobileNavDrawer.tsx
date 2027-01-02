"use client";

/**
 * @file MobileNavDrawer.tsx
 * @description Menú desplegable lateral para la navegación entre zonas en dispositivos
 * móviles y tabletas (`< lg`). Soporta gestos táctiles 1:1 fluidos (deslizar desde el
 * borde izquierdo para abrir y deslizar hacia la izquierda para cerrar con inercia) y
 * se renderiza mediante portal en `document.body`.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "./Icons";
import { triggerHaptic } from "@/lib/capacitor";
import { BrandLogo } from "./BrandLogo";
import { NAV_ITEMS, resolveActiveIndex } from "./SiteNav";

const EDGE_SWIPE_ZONE_PX = 28;
const DRAWER_FALLBACK_WIDTH = 288;
const VELOCITY_THRESHOLD = 0.35; // px/ms

export function MobileNavDrawer() {
  const pathname = usePathname();
  const activeIndex = resolveActiveIndex(pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  /** Progreso en vivo del arrastre (0 = cerrado, 1 = abierto); `null` cuando no se arrastra. */
  const [dragProgress, setDragProgress] = useState<number | null>(null);

  const asideRef = useRef<HTMLElement>(null);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const gestureRef = useRef<{
    mode: "open" | "close";
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    axis: "x" | "y" | null;
    width: number;
  } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Cierra el desplegable automáticamente al cambiar de ruta
  useEffect(() => {
    setIsOpen(false);
    setDragProgress(null);
  }, [pathname]);

  // Bloquea el scroll del fondo y cierra con Escape mientras está abierto
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  // Gestos táctiles globales: deslizar desde el borde izquierdo para abrir, o a la izquierda para cerrar
  useEffect(() => {
    if (!mounted) return;

    const getDrawerWidth = () =>
      asideRef.current?.offsetWidth || DRAWER_FALLBACK_WIDTH;

    const onTouchStart = (e: TouchEvent) => {
      // Solo activo en móvil/tableta (< lg = 1024px) y con un solo dedo
      if (window.innerWidth >= 1024 || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const open = isOpenRef.current;

      if (!open) {
        // Solo inicia apertura si empieza en el borde izquierdo de la pantalla
        if (touch.clientX > EDGE_SWIPE_ZONE_PX) return;
        gestureRef.current = {
          mode: "open",
          startX: touch.clientX,
          startY: touch.clientY,
          lastX: touch.clientX,
          lastTime: performance.now(),
          velocity: 0,
          axis: null,
          width: getDrawerWidth(),
        };
      } else {
        gestureRef.current = {
          mode: "close",
          startX: touch.clientX,
          startY: touch.clientY,
          lastX: touch.clientX,
          lastTime: performance.now(),
          velocity: 0,
          axis: null,
          width: getDrawerWidth(),
        };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const g = gestureRef.current;
      if (!g || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - g.startX;
      const dy = touch.clientY - g.startY;

      // Bloqueo de eje para no interferir jamás con el scroll vertical
      if (!g.axis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          g.axis = "y";
          gestureRef.current = null;
          return;
        }
        // Si intentan deslizar en dirección contraria al inicio, cancela
        if (g.mode === "open" && dx < 0) {
          gestureRef.current = null;
          return;
        }
        if (g.mode === "close" && dx > 0) {
          gestureRef.current = null;
          return;
        }
        g.axis = "x";
      }

      if (g.axis !== "x") return;

      const now = performance.now();
      const dt = Math.max(1, now - g.lastTime);
      g.velocity = (touch.clientX - g.lastX) / dt;
      g.lastX = touch.clientX;
      g.lastTime = now;

      const rawProgress =
        g.mode === "open"
          ? Math.max(0, Math.min(1, dx / g.width))
          : Math.max(0, Math.min(1, 1 + dx / g.width));

      setDragProgress(rawProgress);
    };

    const onTouchEnd = () => {
      const g = gestureRef.current;
      gestureRef.current = null;
      if (!g || g.axis !== "x") {
        setDragProgress(null);
        return;
      }

      const dx = g.lastX - g.startX;
      const progress =
        g.mode === "open"
          ? Math.max(0, Math.min(1, dx / g.width))
          : Math.max(0, Math.min(1, 1 + dx / g.width));

      if (g.mode === "open") {
        const shouldOpen =
          g.velocity > VELOCITY_THRESHOLD || progress > 0.32;
        if (shouldOpen) void triggerHaptic("light");
        setIsOpen(shouldOpen);
      } else {
        const shouldClose =
          g.velocity < -VELOCITY_THRESHOLD || progress < 0.68;
        if (shouldClose) void triggerHaptic("light");
        setIsOpen(!shouldClose);
      }
      setDragProgress(null);
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [mounted]);

  const isDragging = dragProgress !== null;
  const effectiveProgress = isDragging ? dragProgress : isOpen ? 1 : 0;
  const isVisible = effectiveProgress > 0;
  const translatePercent = (effectiveProgress - 1) * 100;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú de navegación"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-slate-200 backdrop-blur-md transition active:scale-92 hover:border-white/25 hover:bg-white/12 hover:text-white cursor-pointer lg:hidden"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {mounted &&
        createPortal(
          <div
            aria-hidden={!isVisible}
            style={{ opacity: isVisible ? 1 : 0 }}
            className={[
              "fixed inset-0 z-50 lg:hidden",
              isVisible ? "pointer-events-auto" : "pointer-events-none",
              isDragging
                ? "transition-none"
                : "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            ].join(" ")}
          >
            {/* Fondo oscurecido sincronizado con el progreso del gesto */}
            <div
              onClick={() => setIsOpen(false)}
              style={{ opacity: effectiveProgress }}
              className={[
                "absolute inset-0 bg-black/65 backdrop-blur-xs",
                isDragging
                  ? "transition-none"
                  : "transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              ].join(" ")}
            />

            {/* Panel lateral con aceleración GPU (translate3d) */}
            <aside
              ref={asideRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navegación entre zonas"
              style={{
                transform: `translate3d(${translatePercent}%, 0, 0)`,
              }}
              className={[
                "relative flex h-full w-76 max-w-[84vw] flex-col border-r border-white/10 bg-[#080a10] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] shadow-2xl will-change-transform",
                isDragging
                  ? "transition-none"
                  : "transition-transform duration-320 ease-[cubic-bezier(0.22,1,0.36,1)]",
              ].join(" ")}
            >
              {/* Filete multicolor superior */}
              <div
                aria-hidden="true"
                className="caremoji-accent-line pointer-events-none absolute inset-x-0 top-0 h-0.5"
              />

              {/* Cabecera del panel */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center gap-2.5 min-w-0 active:opacity-80 transition"
                >
                  <BrandLogo size="md" className="shrink-0" />
                  <span className="font-heading truncate text-base font-bold tracking-tight text-white">
                    CareMoji
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar menú de navegación"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition active:scale-90 hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Lista de zonas con aislamiento de scroll */}
              <nav
                aria-label="Zonas de CareMoji"
                className="flex-1 overflow-y-auto overscroll-contain p-3"
              >
                <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Zonas
                </p>
                <div className="space-y-1.5">
                  {NAV_ITEMS.map(({ id, label, description, href, icon: Icon }, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <Link
                        key={id}
                        href={href}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={[
                          "flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition active:scale-[0.98]",
                          isActive
                            ? "border-white/15 bg-white/10 text-white shadow-sm"
                            : "border-transparent bg-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                            isActive
                              ? "border-transparent bg-white text-slate-950 shadow-sm"
                              : "border-white/10 bg-white/5 text-slate-400",
                          ].join(" ")}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">
                            {label}
                          </span>
                          <span className="block truncate text-[11px] text-slate-400">
                            {description}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
