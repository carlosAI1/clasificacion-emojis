/**
 * @file page.tsx
 * @description Página de inicio de SelloEmoji.
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import { CatalogExplorer } from "@/components/CatalogExplorer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import type { AppProps } from "next/app";

export default function HomePage() {
  return <CatalogExplorer />;
}

export function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
      <SpeedInsights />
    </>
  )
}