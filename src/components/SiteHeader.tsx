/**
 * @file SiteHeader.tsx
 * @description Cabecera unificada y responsive de CareMoji compartida entre Inicio,
 * Catálogo, Simulador y Glosario, incluyendo buscador global, selector de ajustes
 * y barra de navegación deslizante adaptada de Uiverse.io.
 *
 * From Uiverse.io by devsebastian44 - https://uiverse.io/devsebastian44/orange-badger-71
 * MIT License, Copyright (c) devsebastian44 (Sebastian Zhunaula)
 *
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { SiteNav } from "./SiteNav";
import { SiteSearch } from "./SiteSearch";
import { SiteSettingsMenu } from "./SiteSettingsMenu";

export type NavSection = "inicio" | "catalogo" | "simulador" | "glosario";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080a10]/96">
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
            <SiteSettingsMenu />
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-2.5 lg:w-auto lg:flex-row lg:justify-end">
          <SiteSearch />

          <SiteNav />

          <div className="hidden lg:flex items-center gap-2">
            <SiteSettingsMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
