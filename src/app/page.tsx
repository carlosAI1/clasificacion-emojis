/**
 * @file page.tsx
 * @description Página de inicio (`/`) de CareMoji con carga dinámica en vivo desde
 * Neon Postgres y acceso directo a Catálogo (`/catalogo`), Simulador (`/simulador`)
 * y Glosario (`/glosario`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { HomeHub } from "@/components/HomeHub";
import { getCatalogWorks } from "@/db/catalog";
import { SITE_DESCRIPTION } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CareMoji · Clasificador Visual de Advertencias de Contenido",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const works = await getCatalogWorks();
  return <HomeHub initialCatalog={works} />;
}
