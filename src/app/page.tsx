import { EmojiCatalogApp } from "@/components/EmojiCatalogApp";
import { LocaleProvider } from "@/lib/i18n";
import {SpeedInsights} from "@vercel/speed-insights/next";
import  type {AppProps} from "next/app";

export default function HomePage() {
  return (
    <LocaleProvider>
      <main className="min-h-screen">
        <EmojiCatalogApp />
      </main>
    </LocaleProvider>
  );
}

export function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}