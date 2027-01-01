"use client";

/**
 * @file BrandLogo.tsx
 * @description Logotipo oficial de CareMoji en formato SVG escalable.
 * Squircle oscuro estilo app con anillo multicolor segmentado en los 4 niveles
 * de intensidad (esmeralda, ámbar, naranja y carmesí) rodeando una burbuja de
 * cristal con expresión CareMoji minimalista.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import React, { useId } from "react";

interface BrandLogoProps {
  /** Tamaño visual del isotipo: sm (24px), md (40px), lg (52px). */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-6 w-6",
  md: "h-10 w-10",
  lg: "h-13 w-13",
};

export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const uid = useId();
  const bgId = `cm-bg-${uid}`;
  const glassId = `cm-glass-${uid}`;
  const borderId = `cm-border-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Logo de CareMoji"
      className={[
        "shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]",
        SIZE_MAP[size],
        className,
      ].join(" ")}
    >
      <defs>
        <radialGradient id={bgId} cx="32%" cy="22%" r="82%">
          <stop offset="0%" stopColor="#1c2233" />
          <stop offset="55%" stopColor="#0e121c" />
          <stop offset="100%" stopColor="#07090f" />
        </radialGradient>

        <linearGradient
          id={borderId}
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.14" />
        </linearGradient>

        <radialGradient id={glassId} cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
        </radialGradient>
      </defs>

      {/* Base squircle oscura estilo app */}
      <rect x="2" y="2" width="60" height="60" rx="18" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="17.25"
        stroke={`url(#${borderId})`}
        strokeWidth="1.5"
      />

      {/* Anillo multicolor segmentado en 4 arcos (Nivel 1 a 4) */}
      <circle
        cx="32"
        cy="32"
        r="21.5"
        stroke="#34d399"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="24.5 120"
        transform="rotate(-128 32 32)"
      />
      <circle
        cx="32"
        cy="32"
        r="21.5"
        stroke="#fbbf24"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="24.5 120"
        transform="rotate(-38 32 32)"
      />
      <circle
        cx="32"
        cy="32"
        r="21.5"
        stroke="#f97316"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="24.5 120"
        transform="rotate(52 32 32)"
      />
      <circle
        cx="32"
        cy="32"
        r="21.5"
        stroke="#f43f5e"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="24.5 120"
        transform="rotate(142 32 32)"
      />

      {/* Burbuja central de cristal */}
      <circle
        cx="32"
        cy="32"
        r="15"
        fill={`url(#${glassId})`}
        stroke="#ffffff"
        strokeOpacity="0.2"
        strokeWidth="1.25"
      />

      {/* Reflejo especular sutil */}
      <ellipse
        cx="26"
        cy="23.5"
        rx="5"
        ry="2.4"
        transform="rotate(-24 26 23.5)"
        fill="#ffffff"
        fillOpacity="0.32"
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
  );
}
