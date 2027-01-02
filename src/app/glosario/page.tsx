/**
 * @file page.tsx
 * @description Ruta independiente `/glosario` con el glosario detallado de emojis
 * y niveles de intensidad en burbujas de colores.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { GlossaryView } from "@/components/GlossaryView";

export const metadata: Metadata = {
  title: "Glosario de Emojis",
  description:
    "Guía detallada de los 16 emojis de advertencia de contenido (incluyendo Secuestro y esclavitud, Tortura, BDSM y Catástrofes y desastres) y su escala de intensidad en burbujas de colores.",
  alternates: {
    canonical: "/glosario",
  },
  openGraph: {
    title: "Glosario de Emojis · CareMoji",
    description:
      "Guía detallada de los 16 emojis de advertencia de contenido y su escala de intensidad en burbujas de colores.",
    url: "/glosario",
  },
};

export default function GlossaryPage() {
  return <GlossaryView />;
}
