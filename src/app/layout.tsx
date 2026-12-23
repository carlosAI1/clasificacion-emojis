/**
 * @file layout.tsx
 * @description Layout raíz de Next.js con configuración de idioma y metadatos SEO.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SelloEmoji · Clasificador Visual de Advertencias de Contenido",
  description:
    "Clasifica advertencias de contenido mediante emojis envueltos en burbujas de colores según su intensidad para cine, series, novelas, manga y cómics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased selection:bg-indigo-500/35 selection:text-white">
        {children}
        <Analytics/>
        <SpeedInsights/>
      </body>
    </html>
  );
}
