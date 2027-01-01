"use client";

/**
 * @file BrowserNoticeMonitor.tsx
 * @description Monitor global de avisos del navegador: detecta pérdida y recuperación
 * de conexión (`offline`/`online`), errores JS no capturados (`error`, `unhandledrejection`),
 * bloqueo de `localStorage` y avisos emitidos vía `emitBrowserNotice()`.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  BROWSER_NOTICE_EVENT,
  BrowserNoticePayload,
  BrowserNoticeTone,
} from "@/lib/browserNotices";
import { RotateCw, ShieldOff, X } from "./Icons";
import {
  CheckCircle,
  Info,
  Warning,
  WifiSlash,
} from "@phosphor-icons/react/dist/ssr";

interface ActiveNotice extends Required<Pick<BrowserNoticePayload, "tone" | "title" | "message">> {
  id: string;
  persistent: boolean;
  showReload: boolean;
  isOffline?: boolean;
}

const TONE_STYLES: Record<
  BrowserNoticeTone,
  { container: string; iconBg: string; title: string }
> = {
  error: {
    container: "border-rose-400/45 bg-slate-950/96",
    iconBg: "border-rose-400/40 bg-rose-500/20 text-rose-300",
    title: "text-rose-200",
  },
  warning: {
    container: "border-amber-400/45 bg-slate-950/96",
    iconBg: "border-amber-400/40 bg-amber-500/20 text-amber-300",
    title: "text-amber-200",
  },
  info: {
    container: "border-sky-400/45 bg-slate-950/96",
    iconBg: "border-sky-400/40 bg-sky-500/20 text-sky-300",
    title: "text-sky-200",
  },
  success: {
    container: "border-emerald-400/45 bg-slate-950/96",
    iconBg: "border-emerald-400/40 bg-emerald-500/20 text-emerald-300",
    title: "text-emerald-200",
  },
};

export function BrowserNoticeMonitor() {
  const [notices, setNotices] = useState<ActiveNotice[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const lastRuntimeErrorRef = useRef<number>(0);

  const dismissNotice = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setNotices((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const pushNotice = useCallback(
    (payload: BrowserNoticePayload & { isOffline?: boolean }) => {
      const id =
        payload.id ??
        `notice-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const persistent = Boolean(payload.persistent);

      const next: ActiveNotice = {
        id,
        tone: payload.tone,
        title: payload.title,
        message: payload.message,
        persistent,
        showReload: Boolean(payload.showReload),
        isOffline: payload.isOffline,
      };

      setNotices((prev) => {
        const filtered = prev.filter((item) => item.id !== id);
        return [next, ...filtered].slice(0, 3);
      });

      const prevTimer = timersRef.current.get(id);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
        timersRef.current.delete(id);
      }

      if (!persistent) {
        const duration = payload.tone === "error" ? 8000 : 5000;
        const timer = window.setTimeout(() => {
          timersRef.current.delete(id);
          setNotices((prev) => prev.filter((n) => n.id !== id));
        }, duration);
        timersRef.current.set(id, timer);
      }
    },
    []
  );

  useEffect(() => {
    // 1. Comprueba estado inicial de red
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      pushNotice({
        id: "browser-offline",
        tone: "warning",
        title: "Sin conexión a internet",
        message:
          "El navegador está sin conexión. Algunas rutas o recursos pueden no cargarse hasta recuperar la red.",
        persistent: true,
        isOffline: true,
      });
    }

    // 2. Comprueba disponibilidad de localStorage en el navegador
    try {
      const probeKey = "__caremoji_storage_probe__";
      window.localStorage.setItem(probeKey, "1");
      window.localStorage.removeItem(probeKey);
    } catch {
      pushNotice({
        id: "browser-storage-blocked",
        tone: "info",
        title: "Almacenamiento del navegador bloqueado",
        message:
          "Tu navegador bloquea el almacenamiento local; el tema y el Modo seguro no se guardarán al cerrar la pestaña.",
      });
    }

    // 3. Eventos de conectividad del navegador
    const handleOffline = () => {
      pushNotice({
        id: "browser-offline",
        tone: "warning",
        title: "Sin conexión a internet",
        message:
          "Se ha perdido la conexión en el navegador. Te avisaremos en cuanto vuelva.",
        persistent: true,
        isOffline: true,
      });
    };

    const handleOnline = () => {
      dismissNotice("browser-offline");
      pushNotice({
        id: "browser-online",
        tone: "success",
        title: "Conexión restablecida",
        message: "El navegador vuelve a tener acceso a internet.",
      });
    };

    // 4. Errores JS en tiempo de ejecución y promesas rechazadas sin capturar
    const handleWindowError = (event: ErrorEvent) => {
      const now = Date.now();
      if (now - lastRuntimeErrorRef.current < 3000) return;
      lastRuntimeErrorRef.current = now;

      const detail = event.message?.trim();
      pushNotice({
        id: "browser-runtime-error",
        tone: "error",
        title: "Error inesperado en el navegador",
        message:
          detail && detail.length < 140
            ? detail
            : "Se produjo un fallo técnico al procesar esta vista. Puedes recargar la página.",
        showReload: true,
      });
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const now = Date.now();
      if (now - lastRuntimeErrorRef.current < 3000) return;
      lastRuntimeErrorRef.current = now;

      const reason =
        event.reason instanceof Error
          ? event.reason.message
          : typeof event.reason === "string"
            ? event.reason
            : "";

      pushNotice({
        id: "browser-promise-error",
        tone: "error",
        title: "Error al completar una operación",
        message:
          reason && reason.length < 140
            ? reason
            : "Una petición o tarea en segundo plano falló. Inténtalo de nuevo o recarga.",
        showReload: true,
      });
    };

    // 5. Canal personalizado para avisos desde otros componentes
    const handleCustomNotice = (event: Event) => {
      const detail = (event as CustomEvent<BrowserNoticePayload>).detail;
      if (detail?.title && detail?.message) {
        pushNotice(detail);
      }
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    window.addEventListener("error", handleWindowError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);
    window.addEventListener(BROWSER_NOTICE_EVENT, handleCustomNotice);

    const timersMap = timersRef.current;
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("error", handleWindowError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      window.removeEventListener(BROWSER_NOTICE_EVENT, handleCustomNotice);
      timersMap.forEach((t) => window.clearTimeout(t));
      timersMap.clear();
    };
  }, [dismissNotice, pushNotice]);

  if (notices.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-2.5 px-4 sm:items-end sm:px-6"
    >
      {notices.map((notice) => {
        const style = TONE_STYLES[notice.tone];
        return (
          <div
            key={notice.id}
            role={notice.tone === "error" ? "alert" : "status"}
            className={[
              "animate-modal-pop pointer-events-auto relative flex w-full max-w-md items-start gap-3 overflow-hidden rounded-2xl border p-3.5 shadow-2xl backdrop-blur-xl",
              style.container,
            ].join(" ")}
          >
            <div
              aria-hidden="true"
              className="caremoji-accent-line pointer-events-none absolute inset-x-4 top-0 h-0.5 opacity-80"
            />

            <span
              className={[
                "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                style.iconBg,
              ].join(" ")}
            >
              {notice.isOffline ? (
                <WifiSlash weight="duotone" className="h-4.5 w-4.5" />
              ) : notice.tone === "error" ? (
                <ShieldOff className="h-4.5 w-4.5" />
              ) : notice.tone === "warning" ? (
                <Warning weight="duotone" className="h-4.5 w-4.5" />
              ) : notice.tone === "success" ? (
                <CheckCircle weight="duotone" className="h-4.5 w-4.5" />
              ) : (
                <Info weight="duotone" className="h-4.5 w-4.5" />
              )}
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <p className={`text-xs font-bold ${style.title}`}>
                {notice.title}
              </p>
              <p className="text-[11.5px] leading-snug text-slate-300">
                {notice.message}
              </p>

              {notice.showReload && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/15 cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" />
                    <span>Recargar página</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissNotice(notice.id)}
              aria-label="Cerrar aviso"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition active:scale-90 hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
