/**
 * @file not-found.tsx
 * @description Página 404 personalizada de CareMoji con accesos directos a todas las zonas.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";
import { BookOpen, Home, LayoutGrid, SlidersHorizontal } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#080a10] py-12">
      <div className="hig-container flex justify-center">
        <section className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/12 bg-[#0f131d] p-7 sm:p-9 text-center shadow-2xl">
          <div
            aria-hidden="true"
            className="caremoji-accent-line pointer-events-none absolute inset-x-0 top-0 h-0.5"
          />

          <div className="mx-auto flex justify-center">
            <BrandLogo size="lg" />
          </div>

          <p className="caremoji-accent-text mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            404
          </p>

          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Página no encontrada
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            La ruta que buscas no existe o fue movida. Puedes continuar desde
            cualquiera de las zonas principales de CareMoji.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/"
              className="caremoji-accent-bg inline-flex min-h-11 items-center gap-2 rounded-xl px-4.5 py-2.5 text-xs sm:text-sm font-bold transition active:scale-[0.98] hover:brightness-110"
            >
              <Home className="h-4 w-4" />
              <span>Inicio</span>
            </Link>
            <Link
              href="/catalogo"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition active:scale-[0.98] hover:border-white/30 hover:bg-white/10"
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Catálogo</span>
            </Link>
            <Link
              href="/simulador"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition active:scale-[0.98] hover:border-white/30 hover:bg-white/10"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Simulador</span>
            </Link>
            <Link
              href="/glosario"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition active:scale-[0.98] hover:border-white/30 hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4" />
              <span>Glosario</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
