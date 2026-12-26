/**
 * @file SiteHeader.tsx
 * @description Cabecera unificada y responsive de CareMoji compartida entre Inicio,
 * Catálogo, Simulador y Glosario, incluyendo selector de tema Claro / Oscuro.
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

export function SiteHeader({ active, actions }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080a10]/95 backdrop-blur-sm">
      <div className="w-full flex flex-col gap-2.5 px-3 py-3 lg:flex-row lg:items-center lg:justify-between sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          >
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="truncate text-sm sm:text-base font-bold tracking-tight text-white">
              CareMoji
            </span>
          </Link>

          <div className="flex items-center gap-1.5 lg:hidden">
            {actions}
            <ThemeToggle />
          </div>
        </div>

        <div className="flex w-full items-center justify-center gap-2.5 lg:w-auto lg:justify-end">
          <nav
            aria-label="Navegación principal"
            className="grid w-full max-w-md grid-cols-4 items-center gap-1 rounded-xl border border-white/10 bg-white/3 p-1 sm:inline-flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center"
          >
            {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
              const isActive = id === active;
              if (isActive) {
                return (
                  <span
                    key={id}
                    aria-current="page"
                    className="flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg bg-white px-1.5 py-1.5 text-center text-[10px] leading-tight font-semibold text-slate-950 sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="w-full truncate sm:w-auto">{label}</span>
                  </span>
                );
              }

              return (
                <Link
                  key={id}
                  href={href}
                  className="flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-1.5 text-center text-[10px] leading-tight font-medium text-slate-300 transition hover:bg-white/8 hover:text-white sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="w-full truncate sm:w-auto">{label}</span>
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
