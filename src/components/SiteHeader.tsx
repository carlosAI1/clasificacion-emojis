/**
 * @file SiteHeader.tsx
 * @description Cabecera unificada y responsive estilo plataforma de streaming compartida
 * entre Inicio, Catálogo, Simulador y Glosario. En móviles muestra una barra compacta
 * translúcida con menú lateral desplegable e iconos de búsqueda y ajustes; en escritorio
 * distribuye marca a la izquierda, navegación centrada y buscador + ajustes a la derecha.
 *
 * From Uiverse.io by devsebastian44 - https://uiverse.io/devsebastian44/orange-badger-71
 * MIT License, Copyright (c) devsebastian44 (Sebastian Zhunaula)
 *
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { SiteNav } from "./SiteNav";
import { SiteSearch } from "./SiteSearch";
import { SiteSettingsMenu } from "./SiteSettingsMenu";

export type NavSection = "inicio" | "catalogo" | "simulador" | "glosario";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#080a10]/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      {/* Línea multicolor CareMoji inferior */}
      <div
        aria-hidden="true"
        className="caremoji-accent-line pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
      />

      <div className="hig-container relative flex items-center justify-between gap-3 py-2.5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-3">
        {/* Izquierda: menú lateral móvil + marca */}
        <div className="flex min-w-0 items-center gap-2.5">
          <MobileNavDrawer />

          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 group"
          >
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
            />
            <span className="font-heading truncate text-base sm:text-lg font-bold tracking-tight text-white">
              CareMoji
            </span>
          </Link>
        </div>

        {/* Centro (solo escritorio): navegación principal centrada estilo streaming */}
        <div className="hidden lg:flex lg:justify-center">
          <SiteNav />
        </div>

        {/* Derecha: buscador y ajustes */}
        <div className="flex items-center justify-end gap-2 lg:gap-2.5">
          <SiteSearch />
          <SiteSettingsMenu />
        </div>
      </div>
    </header>
  );
}
