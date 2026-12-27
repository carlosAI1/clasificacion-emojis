/**
 * @file SiteHeader.tsx
 * @description Cabecera unificada y responsive de CareMoji compartida entre Inicio,
 * Catálogo, Simulador y Glosario. En móviles muestra una barra compacta con menú
 * lateral desplegable y botones de icono para búsqueda y ajustes; en escritorio
 * muestra el buscador inline, la barra de navegación deslizante y el botón de ajustes.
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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080a10]/96">
      <div className="relative flex w-full items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-10 lg:py-3 xl:px-12">
        <div className="flex min-w-0 items-center gap-2.5">
          <MobileNavDrawer />

          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 group"
          >
            <BrandLogo
              size="md"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="truncate text-sm sm:text-base font-bold tracking-tight text-white">
              CareMoji
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:gap-2.5">
          <SiteSearch />

          <div className="hidden lg:block">
            <SiteNav />
          </div>

          <SiteSettingsMenu />
        </div>
      </div>
    </header>
  );
}
