/**
 * @file next.config.ts
 * @description Configuración de Next.js 16 optimizada para rendimiento en desarrollo
 * (evitando escrituras intensivas en disco en sistemas de archivos lentos en Windows)
 * y en producción (compresión, formatos AVIF/WebP y tree-shaking de iconos).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { NextConfig } from "next";

const isCapacitorBuild = process.env.CAPACITOR_BUILD === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  ...(isCapacitorBuild
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isCapacitorBuild,
  },
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
    // Desactiva la caché persistente en disco de Turbopack en dev para evitar
    // cuellos de botella de E/S y avisos de "Slow filesystem" en Windows.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
