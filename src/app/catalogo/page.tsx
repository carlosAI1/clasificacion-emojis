/**
 * @file page.tsx
 * @description Ruta independiente `/catalogo` con carga dinámica desde Neon Postgres,
 * Modo seguro y filtros avanzados (año, categoría, estudio, autoría, género, edad y emojis).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { getCatalogWorks } from "@/db/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Explora y filtra obras de cine, series, novelas, manga y cómics por emojis de advertencia, intensidad, estudio, autoría y año.",
  alternates: {
    canonical: "/catalogo",
  },
  openGraph: {
    title: "Catálogo · CareMoji",
    description:
      "Explora y filtra obras de cine, series, novelas, manga y cómics por emojis de advertencia, intensidad, estudio, autoría y año.",
    url: "/catalogo",
  },
};

export default async function CatalogPage() {
  const works = await getCatalogWorks();
  return <CatalogExplorer initialCatalog={works} />;
}
