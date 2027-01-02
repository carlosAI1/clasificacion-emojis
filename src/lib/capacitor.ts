/**
 * @file capacitor.ts
 * @description Utilidades seguras para detectar el entorno nativo de Capacitor
 * (Android / iOS), disparar respuesta háptica nativa (con respaldo `navigator.vibrate`
 * en navegadores Android compatibles) y sincronizar la barra de estado con el tema Claro/Oscuro.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { StatusBar, Style } from "@capacitor/status-bar";

export function isNativeApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function triggerHaptic(
  kind: "light" | "medium" | "selection" = "light"
): Promise<void> {
  if (isNativeApp()) {
    try {
      if (kind === "selection") {
        await Haptics.selectionChanged();
      } else {
        await Haptics.impact({
          style: kind === "medium" ? ImpactStyle.Medium : ImpactStyle.Light,
        });
      }
      return;
    } catch {
      // Ignora si el dispositivo no soporta vibración háptica nativa
    }
  }

  // Respuesta táctil sutil en navegadores móviles Android compatibles
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(kind === "medium" ? 14 : kind === "selection" ? 6 : 10);
    } catch {
      // Ignora si el navegador bloquea vibración
    }
  }
}

export async function syncNativeStatusBar(
  theme: "dark" | "light"
): Promise<void> {
  if (!isNativeApp()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: true });
    await StatusBar.setStyle({
      style: theme === "light" ? Style.Light : Style.Dark,
    });
    if (Capacitor.getPlatform() === "android") {
      await StatusBar.setBackgroundColor({
        color: theme === "light" ? "#eaf0f7" : "#080a10",
      });
    }
  } catch {
    // Ignora en plataformas sin soporte de StatusBar
  }
}
