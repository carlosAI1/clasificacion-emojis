/**
 * @file opengraph-image.tsx
 * @description Imagen Open Graph (1200×630) generada dinámicamente con el nuevo
 * icono multicolor de CareMoji para vistas previas en redes sociales y mensajería.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "CareMoji · Clasificador Visual de Advertencias de Contenido";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #0d111c 0%, #080a10 60%, #05070c 100%)",
          color: "#ffffff",
          padding: "64px",
          position: "relative",
        }}
      >
        {/* Filete multicolor superior */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background:
              "linear-gradient(90deg, #34d399 0%, #fbbf24 22%, #f97316 44%, #f43f5e 64%, #a855f7 82%, #3b82f6 100%)",
          }}
        />

        {/* Nuevo icono CareMoji */}
        <div
          style={{
            width: 168,
            height: 168,
            borderRadius: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(145deg, #1c2233 0%, #0e121c 55%, #07090f 100%)",
            border: "2px solid rgba(255,255,255,0.16)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
            marginBottom: 34,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="136"
            height="136"
            viewBox="0 0 64 64"
            fill="none"
          >
            <path
              d="M 11 27.5 A 21.5 21.5 0 0 1 27.5 11"
              stroke="#34d399"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M 36.5 11 A 21.5 21.5 0 0 1 53 27.5"
              stroke="#fbbf24"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M 53 36.5 A 21.5 21.5 0 0 1 36.5 53"
              stroke="#f97316"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M 27.5 53 A 21.5 21.5 0 0 1 11 36.5"
              stroke="#f43f5e"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <circle
              cx="32"
              cy="32"
              r="15"
              fill="rgba(255,255,255,0.1)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.4"
            />
            <rect x="24.6" y="27.2" width="4" height="5.2" rx="2" fill="#ffffff" />
            <rect x="35.4" y="27.2" width="4" height="5.2" rx="2" fill="#ffffff" />
            <path
              d="M25.8 36.2C27.6 38.7 29.8 39.8 32 39.8C34.2 39.8 36.4 38.7 38.2 36.2"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginBottom: 18,
          }}
        >
          CareMoji
        </div>

        <div
          style={{
            fontSize: 28,
            color: "#cbd5e1",
            textAlign: "center",
            maxWidth: 820,
            lineHeight: 1.35,
          }}
        >
          Clasificador visual de advertencias de contenido en burbujas de intensidad
        </div>
      </div>
    ),
    { ...size }
  );
}
