/**
 * @file apple-icon.tsx
 * @description Icono PNG 180×180 generado para iOS / Safari (apple-touch-icon)
 * con el nuevo emblema multicolor de CareMoji.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #1c2233 0%, #0e121c 55%, #07090f 100%)",
          borderRadius: 40,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="156"
          height="156"
          viewBox="0 0 64 64"
          fill="none"
        >
          {/* 4 arcos multicolor (esmeralda, ámbar, naranja, carmesí) */}
          <path
            d="M 11 27.5 A 21.5 21.5 0 0 1 27.5 11"
            stroke="#34d399"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 36.5 11 A 21.5 21.5 0 0 1 53 27.5"
            stroke="#fbbf24"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 53 36.5 A 21.5 21.5 0 0 1 36.5 53"
            stroke="#f97316"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 27.5 53 A 21.5 21.5 0 0 1 11 36.5"
            stroke="#f43f5e"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Burbuja central de cristal */}
          <circle
            cx="32"
            cy="32"
            r="15"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
          />

          {/* Expresión minimalista CareMoji */}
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
    ),
    { ...size }
  );
}
