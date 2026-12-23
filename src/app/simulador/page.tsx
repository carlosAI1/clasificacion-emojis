/**
 * @file page.tsx
 * @description Ruta independiente `/simulador` con el simulador de barra Liquid Glass,
 * modos Obras y Personalizado con bloqueo automático de advertencias e intensidades por edad.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { SimulatorView } from "@/components/SimulatorView";

export const metadata: Metadata = {
  title: "Simulador Liquid Glass · SelloEmoji",
  description:
    "Simula la barra Liquid Glass de SelloEmoji con círculo de edad en Quicksand y burbujas de advertencia por intensidad, en modo Obras o Personalizado con bloqueo por edad.",
};

export default function SimulatorPage() {
  return <SimulatorView />;
}
