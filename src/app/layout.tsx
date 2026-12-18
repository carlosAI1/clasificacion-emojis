import type { Metadata } from "next";
import "./globals.css";

/** Metadatos base de la aplicación (el título de pestaña también se actualiza al cambiar idioma) */
export const metadata: Metadata = {
  title: "SeñalEmoji — Clasificación por Emojis de Advertencias de Contenido",
  description:
    "Explora, agrupa y filtra advertencias de contenido de cine, series y novelas mediante emojis claros, niveles de intensidad y modo seguro.",
  verification:{
    google:"google-site-verification=liA-5B9OumeaGVNvJbRriSHdtK7H85CDQ-nEDz2Uvj0"
  }
};

/**
 * Layout raíz de Next.js App Router.
 * Carga la fuente Quicksand (usada en los círculos de edad) y establece el tema oscuro global.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        {/* Fuente Quicksand cargada desde Google Fonts para las calificaciones de edad */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-amber-500/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
