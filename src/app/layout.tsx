/**
 * @file layout.tsx
 * @description Layout raíz de Next.js con configuración de idioma, fuentes redondeadas
 * Quicksand (títulos), Nunito (párrafos) y Fredoka (énfasis) vía next/font/google,
 * inicialización sin parpadeos del tema Claro/Oscuro, metadatos SEO e integración de
 * Vercel Analytics y Speed Insights.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Quicksand } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BrowserNoticeMonitor } from "@/components/BrowserNoticeMonitor";
import { CapacitorBridge } from "@/components/CapacitorBridge";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080a10" },
    { media: "(prefers-color-scheme: light)", color: "#eaf0f7" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "CareMoji · Clasificador Visual de Advertencias de Contenido",
    template: "%s · CareMoji",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "CareMoji",
    "advertencias de contenido",
    "trigger warnings",
    "content warnings",
    "clasificación por edades",
    "normativa española ICAA CNMC",
    "emojis de advertencia",
    "cine sin spoilers",
    "series",
    "novelas",
    "manga",
    "cómics",
    "simulador RTVE",
    "simulador Atresmedia",
  ],
  authors: [{ name: "carlosAI1" }],
  creator: "carlosAI1",
  publisher: SITE_NAME,
  category: "entertainment",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: SITE_NAME,
    title: "CareMoji · Clasificador Visual de Advertencias de Contenido",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "CareMoji · Clasificador Visual de Advertencias de Contenido",
    description: SITE_DESCRIPTION,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/android-chrome-192x192.png",
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "es-ES",
  description: SITE_DESCRIPTION,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/catalogo?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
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
      suppressHydrationWarning
      className={`dark ${quicksand.variable} ${nunito.variable} ${fredoka.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('caremoji_theme_v1');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased selection:bg-amber-400/30 selection:text-white">
        <SiteHeader />
        {children}
        <CapacitorBridge />
        <BrowserNoticeMonitor />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
