"use client";

/**
 * @file error.tsx
 * @description Límite de errores de segmento de Next.js App Router con diseño
 * CareMoji, detalle del incidente y acciones rápidas de reintento o vuelta al inicio.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useEffect } from "react";
import Link from "next/link";
import { emitBrowserNotice } from "@/lib/browserNotices";
import { BrandLogo } from "@/components/BrandLogo";
import { Home, RotateCcw } from "@/components/Icons";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    emitBrowserNotice({
      id: "route-boundary-error",
      tone: "error",
      title: "Error al renderizar la sección",
      message:
        error.message?.trim() ||
        "Se ha producido un fallo inesperado en esta vista.",
    });
  }, [error]);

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

          <span className="mt-5 inline-flex items-center rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-200">
            Error de aplicación
          </span>

          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Algo no salió como esperábamos
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            Esta sección encontró un problema inesperado en el navegador. Puedes
            reintentar la carga o volver al inicio.
          </p>

          {error.digest && (
            <p className="mt-3 rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-[11px] text-slate-400">
              Código de referencia: {error.digest}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="caremoji-accent-bg inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition active:scale-[0.98] hover:brightness-110 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reintentar</span>
            </button>

            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition active:scale-[0.98] hover:border-white/30 hover:bg-white/10"
            >
              <Home className="h-4 w-4" />
              <span>Ir al inicio</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
