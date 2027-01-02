"use client";

/**
 * @file global-error.tsx
 * @description Límite de errores global de respaldo cuando falla el propio RootLayout.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="es" className="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080a10",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "#0f131d",
            padding: "32px",
            textAlign: "center",
            boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          <div
            style={{
              height: "3px",
              borderRadius: "999px",
              marginBottom: "24px",
              background:
                "linear-gradient(90deg, #10b981 0%, #facc15 22%, #f97316 44%, #f43f5e 64%, #a855f7 82%, #3b82f6 100%)",
            }}
          />
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 700 }}>
            Error crítico en CareMoji
          </h1>
          <p
            style={{
              marginTop: "10px",
              fontSize: "14px",
              lineHeight: 1.5,
              color: "#94a3b8",
            }}
          >
            El navegador no pudo recuperar la interfaz principal. Recarga la
            página para restablecer la sesión.
          </p>
          {error.digest && (
            <p
              style={{
                marginTop: "12px",
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#64748b",
              }}
            >
              Ref: {error.digest}
            </p>
          )}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                borderRadius: "12px",
                border: "1.5px solid transparent",
                fontWeight: 700,
                fontSize: "14px",
                color: "#f8fafc",
                cursor: "pointer",
                background:
                  "linear-gradient(#0f131d, #0f131d) padding-box, linear-gradient(135deg, #10b981 0%, #facc15 22%, #f97316 44%, #f43f5e 64%, #a855f7 82%, #3b82f6 100%) border-box",
              }}
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => window.location.assign("/")}
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.06)",
                fontWeight: 600,
                fontSize: "14px",
                color: "#ffffff",
                cursor: "pointer",
              }}
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
