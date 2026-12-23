/**
 * @file layout.tsx
 * @description Layout raíz de Next.js con configuración de idioma, fuentes Inter y Quicksand
 * (vía next/font/google) y metadatos SEO.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata } from "next";
import { Inter, Quicksand } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SelloEmoji · Clasificador Visual de Advertencias de Contenido",
  description:
    "Clasifica advertencias de contenido mediante emojis envueltos en burbujas de colores según su intensidad para cine, series, novelas, manga y cómics.",
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${inter.variable} ${quicksand.variable}`}
    >
      <body className="antialiased selection:bg-indigo-500/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
