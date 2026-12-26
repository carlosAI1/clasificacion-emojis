/**
 * @file page.tsx
 * @description Ruta independiente `/catalogo` con el catálogo completo, Modo seguro
 * y pop-up de filtros avanzados (año, categoría, estudio, autoría, género, edad y emojis).
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

export const metadata: Metadata = {
  title: "Catálogo · CareMoji",
  description:
    "Explora y filtra obras de cine, series, novelas, manga y cómics por emojis de advertencia, intensidad, estudio, autoría y año.",
};

export default function CatalogPage() {
  return (
    <>
      <CatalogExplorer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
