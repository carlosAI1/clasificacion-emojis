/**
 * @file SiteFooter.tsx
 * @description Pie de página unificado y responsive de CareMoji compartido en todas
 * las secciones (Inicio, Catálogo, Simulador y Glosario).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

interface SiteFooterProps {
  sectionLabel?: string;
}

export function SiteFooter({
  sectionLabel = "Clasificación visual de advertencias de contenido",
}: SiteFooterProps) {
  return (
    <footer className="mt-14 border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto w-full max-w-[1600px] flex flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-slate-400 md:flex-row sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-1.5 text-center md:flex-row md:gap-2.5 md:text-left">
          <span className="inline-flex items-center gap-2">
            <BrandLogo size="sm" />
            <strong className="text-slate-100">CareMoji</strong>
          </span>
          <span className="hidden text-slate-600 md:inline">·</span>
          <span className="text-[11px] sm:text-xs text-slate-400">
            {sectionLabel}
          </span>
        </div>

        <nav
          aria-label="Navegación del pie de página"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-medium text-slate-300"
        >
          <Link
            href="/"
            className="transition hover:text-white underline-offset-4 hover:underline"
          >
            Inicio
          </Link>
          <Link
            href="/catalogo"
            className="transition hover:text-white underline-offset-4 hover:underline"
          >
            Catálogo
          </Link>
          <Link
            href="/simulador"
            className="transition hover:text-cyan-300 underline-offset-4 hover:underline"
          >
            Simulador
          </Link>
          <Link
            href="/glosario"
            className="transition hover:text-white underline-offset-4 hover:underline"
          >
            Glosario
          </Link>
        </nav>

        <span className="text-[11px] text-slate-500">
          © 2026 carlosAI1 · Licencia MIT
        </span>
      </div>
    </footer>
  );
}
