/**
 * @file page.tsx
 * @description Página de inicio (`/`) de CareMoji con acceso directo a las
 * secciones independientes de Catálogo (`/catalogo`), Simulador (`/simulador`)
 * y Glosario (`/glosario`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { HomeHub } from "@/components/HomeHub";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "CareMoji · Clasificador Visual de Advertencias de Contenido",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeHub />;
}
