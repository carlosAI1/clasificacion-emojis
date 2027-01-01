/**
 * @file capacitor.ts
 * @description Utilidades seguras para detectar el entorno nativo de Capacitor
 * (Android / iOS), disparar respuesta háptica nativa y sincronizar la barra de estado
 * con el tema Claro / Oscuro sin errores en navegador web.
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
  if (!isNativeApp()) return;
  try {
    if (kind === "selection") {
      await Haptics.selectionChanged();
    } else {
      await Haptics.impact({
        style: kind === "medium" ? ImpactStyle.Medium : ImpactStyle.Light,
      });
    }
  } catch {
    // Ignora si el dispositivo no soporta vibración háptica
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
