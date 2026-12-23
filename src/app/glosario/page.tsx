/**
 * @file page.tsx
 * @description Ruta independiente `/glosario` con el glosario detallado de emojis
 * y niveles de intensidad en burbujas de colores.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { GlossaryView } from "@/components/GlossaryView";

export const metadata: Metadata = {
  title: "Glosario de Emojis · SelloEmoji",
  description:
    "Guía detallada de los 12 emojis de advertencia de contenido (separando Sexual, Desnudez y Picante) y su escala de intensidad en burbujas de colores.",
};

export default function GlossaryPage() {
  return <GlossaryView />;
}
