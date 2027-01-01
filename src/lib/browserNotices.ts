/**
 * @file browserNotices.ts
 * @description Canal ligero de avisos del navegador (`caremoji:browser-notice`) para
 * notificar errores inesperados, pérdida de conexión o bloqueos del navegador de forma
 * unificada desde cualquier componente cliente.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

export type BrowserNoticeTone = "error" | "warning" | "info" | "success";

export interface BrowserNoticePayload {
  id?: string;
  tone: BrowserNoticeTone;
  title: string;
  message: string;
  /** Si es `true`, permanece visible hasta que el usuario lo cierre o cambie el estado. */
  persistent?: boolean;
  /** Muestra botón de recarga rápida. */
  showReload?: boolean;
}

export const BROWSER_NOTICE_EVENT = "caremoji:browser-notice";

export function emitBrowserNotice(payload: BrowserNoticePayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<BrowserNoticePayload>(BROWSER_NOTICE_EVENT, {
      detail: payload,
    })
  );
}
