/**
 * @file page.tsx
 * @description Ruta independiente `/simulador` con el simulador de barra Liquid Glass,
 * modos Obras y Personalizado con bloqueo automático de advertencias e intensidades por edad.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { SimulatorView } from "@/components/SimulatorView";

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

export default function SimulatorPage() {
  return <SimulatorView />;
}
