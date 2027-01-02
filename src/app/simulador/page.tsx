/**
 * @file page.tsx
 * @description Ruta independiente `/simulador` con catálogo cargado en vivo desde Neon Postgres,
 * líneas Liquid Glass, RTVE 2026 y Atresmedia, sonido cinematográfico y modo Personalizado.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { SimulatorView } from "@/components/SimulatorView";
import { getCatalogWorks } from "@/db/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Simulador",
  description:
    "Simula barras de advertencias de contenido en estilo Liquid Glass, Línea RTVE y Línea Atresmedia con clasificación española por edades y burbujas por intensidad.",
  alternates: {
    canonical: "/simulador",
  },
  openGraph: {
    title: "Simulador · CareMoji",
    description:
      "Simula barras de advertencias de contenido en estilo Liquid Glass, Línea RTVE y Línea Atresmedia con clasificación española por edades y burbujas por intensidad.",
    url: "/simulador",
  },
};

export default async function SimulatorPage() {
  const works = await getCatalogWorks();
  return <SimulatorView initialCatalog={works} />;
}
