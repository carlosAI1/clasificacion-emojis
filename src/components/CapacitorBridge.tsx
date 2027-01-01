"use client";

/**
 * @file CapacitorBridge.tsx
 * @description Puente nativo de Capacitor montado en el layout raíz. Cuando la app
 * corre empaquetada en Android o iOS:
 * - Sincroniza automáticamente la `StatusBar` con los cambios de tema Claro / Oscuro.
 * - Oculta el `SplashScreen` tras la hidratación inicial.
 * - Gestiona el botón físico/gesto Atrás de Android (navega hacia atrás o sale en `/`).
 * - Conecta `@capacitor/network` con el sistema global de avisos (`emitBrowserNotice`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { useEffect } from "react";
import { App } from "@capacitor/app";
import { Network } from "@capacitor/network";
import { SplashScreen } from "@capacitor/splash-screen";
import { emitBrowserNotice } from "@/lib/browserNotices";
import { isNativeApp, syncNativeStatusBar } from "@/lib/capacitor";

export function CapacitorBridge() {
  useEffect(() => {
    if (!isNativeApp()) return;

    // 1. Sincroniza la barra de estado nativa con el tema actual y observa futuros cambios
    const syncThemeFromDom = () => {
      const isLight = document.documentElement.classList.contains("light");
      void syncNativeStatusBar(isLight ? "light" : "dark");
    };

    syncThemeFromDom();

    const themeObserver = new MutationObserver(syncThemeFromDom);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // 2. Oculta suavemente el SplashScreen nativo
    void SplashScreen.hide().catch(() => {});

    // 3. Botón Atrás nativo de Android
    const backListenerPromise = App.addListener("backButton", ({ canGoBack }) => {
      if (canGoBack && window.location.pathname !== "/") {
        window.history.back();
      } else {
        void App.exitApp();
      }
    });

    // 4. Estado de red nativo conectado con BrowserNoticeMonitor
    const networkListenerPromise = Network.addListener(
      "networkStatusChange",
      (status) => {
        if (!status.connected) {
          emitBrowserNotice({
            id: "browser-offline",
            tone: "warning",
            title: "Sin conexión a internet",
            message:
              "El dispositivo ha perdido la conexión. Te avisaremos en cuanto vuelva.",
            persistent: true,
          });
        } else {
          emitBrowserNotice({
            id: "browser-online",
            tone: "success",
            title: "Conexión restablecida",
            message: "El dispositivo vuelve a tener acceso a internet.",
          });
        }
      }
    );

    return () => {
      themeObserver.disconnect();
      void backListenerPromise.then((h) => h.remove());
      void networkListenerPromise.then((h) => h.remove());
    };
  }, []);

  return null;
}
