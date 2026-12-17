import { EmojiCatalogApp } from "@/components/EmojiCatalogApp";
import { LocaleProvider } from "@/lib/i18n";

export default function HomePage() {
  return (
    <LocaleProvider>
      <main className="min-h-screen">
        <EmojiCatalogApp />
      </main>
    </LocaleProvider>
  );
}
