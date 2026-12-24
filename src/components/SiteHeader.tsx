/**
 * @file SiteHeader.tsx
 * @description Cabecera unificada y responsive de CareMoji compartida entre Inicio,
 * Catálogo, Simulador y Glosario para mantener una única línea gráfica coherente.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { BookOpen, Home, LayoutGrid, SlidersHorizontal } from "lucide-react";

export type NavSection = "inicio" | "catalogo" | "simulador" | "glosario";

interface SiteHeaderProps {
  active: NavSection;
  subtitle?: string;
  /** Acciones adicionales opcionales (ej. Modo seguro y Clasificar obra en /catalogo). */
  actions?: React.ReactNode;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "inicio", label: "Inicio", href: "/", icon: Home },
  { id: "catalogo", label: "Catálogo", href: "/catalogo", icon: LayoutGrid },
  {
    id: "simulador",
    label: "Simulador",
    href: "/simulador",
    icon: SlidersHorizontal,
  },
  { id: "glosario", label: "Glosario", href: "/glosario", icon: BookOpen },
];

export function SiteHeader({ active, subtitle, actions }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080a10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-3 lg:flex-row lg:items-center lg:justify-between sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          >
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base font-bold tracking-tight text-white">
                CareMoji
              </span>
              {subtitle && (
                <span className="hidden sm:block text-[11px] text-slate-400">
                  {subtitle}
                </span>
              )}
            </div>
          </Link>

          <div className="flex items-center gap-1.5 lg:hidden">
            {actions}
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <nav
            aria-label="Navegación principal"
            className="grid grid-cols-4 gap-1 sm:flex sm:items-center sm:gap-1 w-full lg:w-auto rounded-xl border border-white/10 bg-white/3 p-1"
          >
            {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
              const isActive = id === active;
              if (isActive) {
                return (
                  <span
                    key={id}
                    aria-current="page"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-950"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </span>
                );
              }

              return (
                <Link
                  key={id}
                  href={href}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-slate-300 transition hover:bg-white/8 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {actions}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
