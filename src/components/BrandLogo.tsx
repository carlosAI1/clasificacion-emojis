"use client";

/**
 * @file BrandLogo.tsx
 * @description Logotipo oficial de SelloEmoji en formato SVG escalable.
 * Representa una burbuja luminosa rodeada por los 4 colores de intensidad
 * (verde, ámbar, naranja y carmesí) con un sello emoji minimalista en su interior.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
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
  const bgId = `se-bg-${uid}`;
  const ringId = `se-ring-${uid}`;
  const bubbleId = `se-bubble-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Logo de SelloEmoji"
      className={[
        "shrink-0 drop-shadow-[0_0_12px_rgba(99,102,241,0.35)]",
        SIZE_MAP[size],
        className,
      ].join(" ")}
    >
      <defs>
        <radialGradient id={bgId} cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="60%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#060812" />
        </radialGradient>

        <linearGradient
          id={ringId}
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="35%" stopColor="#fbbf24" />
          <stop offset="70%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id={bubbleId} cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#4f46e5" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#e11d48" stopOpacity="0.48" />
        </radialGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bgId})`} />
      <rect
        x="3.5"
        y="3.5"
        width="57"
        height="57"
        rx="14.5"
        stroke={`url(#${ringId})`}
        strokeWidth="3.5"
      />
      <circle
        cx="32"
        cy="33"
        r="19"
        fill={`url(#${bubbleId})`}
        stroke={`url(#${ringId})`}
        strokeWidth="2.5"
      />
      <ellipse
        cx="24.5"
        cy="23.5"
        rx="6.5"
        ry="3.5"
        transform="rotate(-28 24.5 23.5)"
        fill="#ffffff"
        fillOpacity="0.52"
      />
      <circle cx="26" cy="32" r="2.4" fill="#ffffff" />
      <circle cx="38" cy="32" r="2.4" fill="#ffffff" />
      <path
        d="M25.5 38.5C27.4 41.2 30 42.3 32 42.3C34 42.3 36.6 41.2 38.5 38.5"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        cx="49"
        cy="14"
        r="3"
        fill="#f43f5e"
        stroke="#060812"
        strokeWidth="1.5"
      />
      <circle
        cx="15"
        cy="14"
        r="2.5"
        fill="#10b981"
        stroke="#060812"
        strokeWidth="1.3"
      />
    </svg>
  );
}
