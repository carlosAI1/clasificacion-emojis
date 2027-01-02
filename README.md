# 🛡️ CareMoji v2.0.0 — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js 16**, **React 19**, **TypeScript** y **Neon Postgres (Drizzle ORM)** que clasifica advertencias de contenido sin spoilers mediante **emojis envueltos en burbujas de colores** según su intensidad. Cubre **cine, series, novelas, manga y cómics**, siguiendo las guías de layout de **Apple Human Interface Guidelines (HIG)**, con estética de plataforma de streaming, navegación táctil fluida, **tema Claro y Oscuro**, **Modo seguro**, un **simulador con 3 líneas gráficas (`Liquid Glass`, `Línea RTVE 2026` y `Línea Atresmedia`) y motor de sonidos cinematográficos por edad**, un **glosario de 16 emojis con cajas coloreadas por nivel**, iconos nativos para **iOS y Android**, SEO completo listo para indexación y sistema global de errores con avisos del navegador.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis (`EmojiBubble`)**: cada advertencia se representa con un emoji dentro de una burbuja coloreada disponible en variante **`glossy`** (3D traslúcida) y **`flat`** (2D plana con interior oscurecido y contorno vivo para las barras broadcast), en tamaños `xs`, `sm`, `md` y `lg`:
  | Nivel | Intensidad | Color | Descripción |
  | :---: | :--- | :---: | :--- |
  | **1** | **Leve** | 🟢 Verde esmeralda | Presencia sutil, estilizada o menciones puntuales. |
  | **2** | **Moderada** | 🟡 Ámbar | Apariciones claras en varias escenas o capítulos. |
  | **3** | **Intensa** | 🟠 Naranja | Frecuente, cruda o de alto impacto emocional y visual. |
  | **4** | **Extrema** | 🔴 Rojo carmesí | Explícita, gráfica o sostenida; máxima precaución. |

- **16 categorías de advertencias por emoji**:
  - 🩸 Violencia y sangre · 😱 Terror y tensión · 🔞 Contenido sexual · 🫣 Desnudez · 🌶️ Picante y tensión sensual · 🤬 Lenguaje explícito · 💊 Drogas y alcohol · 🧠 Salud mental y trauma · 💔 Abuso y acoso · ⚡ Luces y estímulos · ⚔️ Guerra y conflicto · 💀 Muerte y duelo · ⛓️ Secuestro y esclavitud · 🔪 Tortura · 🪢 BDSM · 🌋 Catástrofes y desastres.
- **🎨 Identidad multicolor, tipografía redondeada y Phosphor Icons**:
  - Icono oficial multicolor (`BrandLogo`, `icon.svg`, `logo.svg`, `apple-icon`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, variantes `maskable` para Android, `opengraph-image` y `manifest.ts`), línea multicolor ampliada con **morado y azul** y botones con estilo **outlined multicolor** (o con el tono propio de cada obra en los pop-ups de detalle).
  - Tipografía armonizada vía `next/font/google`: **Quicksand** (títulos), **Nunito** (párrafos y texto base) y **Fredoka** (énfasis).
  - Iconografía unificada con **Phosphor Icons** (`@phosphor-icons/react/dist/ssr`, pesos `duotone` y `bold`).
- **📱 Cabecera estilo streaming, Apple HIG y navegación táctil**:
  - Cabecera translúcida en 3 zonas en escritorio (marca, navegación centrada y buscador expansible + ajustes) y fila compacta en móvil con **desplegable lateral** (`MobileNavDrawer`) + iconos de búsqueda y ajustes.
  - Gestos táctiles 1:1 en toda la app: deslizar desde el borde izquierdo para abrir/cerrar el menú lateral, swipe horizontal en `HeroAccordion`, *bottom sheet* con cierre arrastrando hacia abajo en `WorkDetailModal` y carriles fluidos `.touch-scroll-x`.
  - Contenedor unificado `.hig-container` con *safe areas* (`viewportFit: "cover"`) y áreas táctiles mínimas de `44×44 pt`.
- **🎬 Hero Acordeón cinematográfico (`HeroAccordion`)**:
  - Escaparate minimalista con arte a sangre completa, título y año en el panel desplegado (clicable completo para abrir la ficha sin spoilers), rotación automática cada **15 s** con pausa al hover/modal y botón **Otra selección**.
- **✨ Simulador (`/simulador`) con 3 líneas gráficas y sonido por edad**:
  - **Liquid Glass**: cápsula traslúcida con normativa española por edades (`TP`, `7`, `12`, `16`, `18`).
  - **Línea RTVE 2026 (2D plana)**: 5 zonas semicirculares escalonadas (más clara y amplia a la izquierda → más oscura y estrecha a la derecha), animación melódica en arpegio y **9 canales con gamas oficiales 2026** (**La 1**, **La 2**, **La 2 Cat**, **24h**, **Teledeporte**, **Clan**, **RTVE Play**, **TVE Internacional** y **Star TVE**).
  - **Línea Atresmedia (2D plana)**: bloque corporativo con corte diagonal mediante `clip-path`, adaptable a iPad Mini y dispositivos plegables, con sus **7 canales** (**Antena 3**, **laSexta**, **Neox**, **Nova**, **Mega**, **Atreseries** y **atresplayer** en rojo).
  - **🔊 Motor de sonidos cinematográficos vinculados a la edad (Web Audio API)** con impactos subgraves, barridos de aire, capas orquestales en unísono estéreo, reverberación de sala de cine e interruptor **Sonido ON / OFF**.
- **📚 Catálogo (`/catalogo`) y 📖 Glosario (`/glosario`)**:
  - Carruseles horizontales (`CatalogRail`), filtros avanzados (`FilterModal`), Modo seguro, vista Filas/Cuadrícula y ficha sin spoilers (`WorkDetailModal`).
  - Glosario en acordeón por categorías generales con las 4 cajas de intensidad coloreadas permanentemente y pop-up de obras por emoji.
- **🔎 SEO listo para indexación y sistema de errores**:
  - `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/apple-icon`, `metadataBase`, URLs canónicas y JSON-LD (`WebSite` + `SearchAction`).
  - Límites de error (`error.tsx`, `global-error.tsx`), página **404** (`not-found.tsx`) y **monitor global de avisos del navegador** (`BrowserNoticeMonitor`) para red `offline`/`online`, errores JS no capturados y bloqueo de almacenamiento local.

---

## 🚀 Instalación y uso

Requisitos previos: **Node.js 20+** (requerido por `@neondatabase/serverless`) y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre:
- [http://localhost:3000](http://localhost:3000) — Portada de inicio con Hero Acordeón cinematográfico
- [http://localhost:3000/catalogo](http://localhost:3000/catalogo) — Catálogo de pósteres, carruseles, filtros avanzados y Modo seguro
- [http://localhost:3000/simulador](http://localhost:3000/simulador) — Simulador (`Liquid Glass`, `Línea RTVE` y `Línea Atresmedia`)
- [http://localhost:3000/glosario](http://localhost:3000/glosario) — Glosario detallado de los 16 emojis

### Variables de entorno y Base de datos (Neon Postgres vía Vercel Storage)

CareMoji v2.0 consulta el catálogo en vivo desde **Neon Postgres** (`@neondatabase/serverless` + **Drizzle ORM**) aprovisionado mediante **Vercel Marketplace**, con renderizado dinámico (`force-dynamic`) y registro de latencia real en consola del servidor:

```bash
# 1. Aprovisionar Neon Postgres desde Vercel Marketplace y vincular al proyecto
vercel install neon

# 2. Descargar variables de entorno (.env.local)
vercel env pull .env.local --yes

# 3. Aplicar esquema relacional y poblar las 44 obras iniciales
npm run db:push
npm run db:seed

# Opcional: generar migraciones o abrir Drizzle Studio
npm run db:generate
npm run db:studio
```

- `DATABASE_URL`: cadena de conexión de Neon Postgres (inyectada automáticamente por Vercel Marketplace; ver `.env.example`).
- `NEXT_PUBLIC_SITE_URL`: URL canónica del dominio definitivo (ej. `https://caremoji.es`). Si no se define, se resuelve automáticamente con `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: código de verificación para Google Search Console.

### Otros comandos

```bash
# Compilar para producción
npm run build

# Ejecutar el servidor de producción
npm run start
```

> **Nota sobre rendimiento en Windows (`Slow filesystem`)**: `next.config.ts` desactiva `turbopackFileSystemCacheForDev` y fija `turbopack.root` para evitar cuellos de botella de E/S en desarrollo.

---

## 🗂️ Estructura del proyecto

```text
.env.example                  # Plantilla de variables de entorno (DATABASE_URL de Neon y SEO)
DESIGN.md                     # Guía del sistema de diseño, color, tipografía, HIG y líneas broadcast
SECURITY.md                   # Política de seguridad (v2.x), Neon Postgres y divulgación responsable
drizzle.config.ts             # Configuración de Drizzle Kit para migraciones en Neon Postgres
next.config.ts                # Configuración Next.js 16, AVIF/WebP y optimizePackageImports (Phosphor)
scripts/
├── build-mobile.mjs          # Build estático para empaquetado móvil con Capacitor
└── seed.ts                   # Script idempotente para sincronizar las 44 obras en Neon Postgres
public/
├── android-chrome-192x192.png          # Icono PNG 192×192 estándar para Android / PWA
├── android-chrome-512x512.png          # Icono PNG 512×512 estándar para Android / PWA
├── android-chrome-maskable-192x192.png # Icono adaptativo (maskable) 192×192 para Android
├── android-chrome-maskable-512x512.png # Icono adaptativo (maskable) 512×512 para Android
├── logo.svg                  # Logotipo oficial SVG multicolor de CareMoji
├── logos/
│   ├── atresmedia/           # Logotipos SVG blancos oficiales de Atresmedia (7 canales)
│   └── rtve/                 # Logotipos SVG blancos oficiales de RTVE 2026 (9 canales, incl. La 2 Cat)
└── works/                    # Pósteres oficiales (44) y fondos panorámicos (17) del catálogo
src/
├── app/
│   ├── api/search/route.ts   # Endpoint API GET /api/search conectado en vivo a Neon Postgres
│   ├── api/works/[id]/route.ts # Endpoint API GET /api/works/[id] para ficha detallada desde el buscador
│   ├── catalogo/page.tsx     # Ruta /catalogo con metadatos SEO y canónica
│   ├── glosario/page.tsx     # Ruta /glosario con metadatos SEO y canónica
│   ├── simulador/page.tsx    # Ruta /simulador con metadatos SEO y canónica
│   ├── apple-icon.tsx        # Icono PNG 180×180 para iOS / Safari
│   ├── error.tsx             # Límite de errores de segmento con aviso del navegador
│   ├── global-error.tsx      # Límite de errores global de respaldo
│   ├── globals.css           # Estilos globales, .hig-container, acentos multicolor, modo claro/oscuro y animaciones
│   ├── icon.svg              # Favicon oficial de CareMoji
│   ├── layout.tsx            # Layout raíz, fuentes Quicksand/Nunito/Fredoka, SEO, JSON-LD, Monitor y Analytics
│   ├── manifest.ts           # Manifiesto Web (/manifest.webmanifest)
│   ├── not-found.tsx         # Página 404 personalizada
│   ├── opengraph-image.tsx   # Imagen Open Graph 1200×630 con el nuevo icono
│   ├── page.tsx              # Portada de inicio (/)
│   ├── robots.ts             # Generador de /robots.txt
│   └── sitemap.ts            # Generador de /sitemap.xml
├── components/
│   ├── AgeBadge.tsx          # Marcador circular oficial de edad en Quicksand y rangos con cambio de tono
│   ├── AtresmediaGraphicBar.tsx # Barra broadcast 2D de Atresmedia con clip-path diagonal adaptable a plegables
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del nuevo icono multicolor
│   ├── BrowserNoticeMonitor.tsx # Monitor global de avisos del navegador (red, errores JS, almacenamiento)
│   ├── CatalogExplorer.tsx   # Explorador del catálogo, Modo seguro, filtros y vista filas/cuadrícula
│   ├── CatalogRail.tsx       # Carrusel horizontal táctil de pósteres sincronizado con ResizeObserver
│   ├── EmojiBubble.tsx       # Burbuja de advertencia en variantes glossy y flat (2D)
│   ├── FilterModal.tsx       # Panel desplegable de filtros avanzados
│   ├── GlossaryEmojiMarquee.tsx # Marquesina animada de los 16 emojis
│   ├── GlossaryView.tsx      # Glosario en acordeón con cajas de intensidad coloreadas
│   ├── GlossaryWorksModal.tsx # Pop-up simplificado de obras filtradas por emoji
│   ├── HeroAccordion.tsx     # Hero Acordeón cinematográfico minimalista con swipe 1:1 en móvil
│   ├── HomeHub.tsx           # Portada principal con Hero Acordeón, escala visual y accesos a zonas
│   ├── Icons.tsx             # Módulo unificado de Phosphor Icons (duotone / bold, SSR-safe)
│   ├── LiquidGlassBar.tsx    # Barra Liquid Glass con aparición secuencial
│   ├── MobileNavDrawer.tsx   # Menú desplegable lateral móvil con gestos táctiles 1:1 desde el borde
│   ├── RtveGraphicBar.tsx    # Barra broadcast 2D RTVE 2026 con 5 zonas semicirculares y animación melódica
│   ├── SimulatorView.tsx     # Simulador interactivo (estilos, canales, Obras, Personalizado y sonido)
│   ├── SiteFooter.tsx        # Pie de página unificado alineado a .hig-container y safe areas
│   ├── SiteHeader.tsx        # Cabecera estilo streaming con línea multicolor inferior
│   ├── SiteNav.tsx           # Navegación principal centrada con indicador deslizante
│   ├── SiteSearch.tsx        # Buscador global (píldora expansible en escritorio, icono desplegable en móvil)
│   ├── SiteSettingsMenu.tsx  # Pop-up de Ajustes (Modo seguro y tema Claro / Oscuro)
│   ├── ThemeToggle.tsx       # Selector de tema Claro / Oscuro persistido en localStorage
│   ├── WorkCard.tsx          # Tarjeta cinematográfica limpia centrada en el póster (sin bandeja por defecto)
│   └── WorkDetailModal.tsx   # Ficha sin spoilers con tono y outline de la obra, backdrop panorámico y cierre deslizando en móvil
├── data/
│   ├── ageRules.ts           # Normativa española de edades (TP, 7, 12, 16, 18) y matriz de bloqueo
│   ├── atresmediaChannels.ts # Paleta 2D oficial de Atresmedia (7 canales, atresplayer en rojo)
│   ├── catalog.ts            # Dataset semilla de 44 obras con pósteres y fondos locales
│   ├── rtveChannels.ts       # Paleta 2026 oficial de RTVE (9 canales, incl. La 2 Cat) con 5 zonas por canal
│   └── warnings.ts           # Formatos, 16 categorías con ejemplos, escala y regla de Modo seguro
├── db/
│   ├── catalog.ts            # Consultas en vivo a Neon Postgres (getCatalogWorks / getWorkById) y medición de latencia
│   ├── index.ts              # Cliente Neon + Drizzle ORM con inicialización diferida segura para build
│   └── schema.ts             # Esquema relacional PostgreSQL (works, work_warnings, work_segments, segment_warnings)
├── lib/
│   ├── ageSounds.ts          # Motor Web Audio API de sonidos cinematográficos multicapa por edad
│   ├── browserNotices.ts     # Canal de eventos caremoji:browser-notice para avisos del navegador
│   └── site.ts               # Resolución centralizada de URL canónica y metadatos base
└── types/
    └── content.ts            # Tipos TypeScript del dominio
```

---

## 🎨 Diseño y 🔒 Seguridad

- Consulta [DESIGN.md](./DESIGN.md) para la guía completa del sistema de diseño, tipografía, color, HIG y líneas gráficas.
- Consulta [SECURITY.md](./SECURITY.md) para información sobre versiones soportadas y divulgación responsable de vulnerabilidades.

---

## 📄 Licencia y Copyright

Copyright © 2027 **carlosAI1**.  
Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
