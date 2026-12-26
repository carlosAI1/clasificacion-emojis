/**
 * @file page.tsx
 * @description Ruta independiente `/glosario` con el glosario detallado de emojis
 * y niveles de intensidad en burbujas de colores.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { GlossaryView } from "@/components/GlossaryView";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

export const metadata: Metadata = {
  title: "Glosario de Emojis · CareMoji",
  description:
    "Guía detallada de los 15 emojis de advertencia de contenido (incluyendo Secuestro y esclavitud, Tortura y BDSM) y su escala de intensidad en burbujas de colores.",
};

export default function GlossaryPage() {
  return (
    <>
      <GlossaryView />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
