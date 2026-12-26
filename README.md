# 🛡️ CareMoji v1.7.0 — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js 16** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye **Hero Acordeón de pósteres sincronizado entre Inicio y Catálogo**, **tarjetas cinematográficas centradas en el póster**, **buscador global en la cabecera**, **tema Claro y Oscuro**, **Modo seguro**, un **simulador con desplegable de estilos (`Liquid Glass`, `Línea RTVE` y `Línea Atresmedia`) con sonidos por edad (`/simulador`)**, un **glosario desplegable con pop-up simplificado de obras (`/glosario`)** y soporte para obras con **cambio de tono entre temporadas o arcos**.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis**: cada advertencia se representa con un emoji dentro de una burbuja coloreada con brillo especular, borde, animación táctil y nivel numérico visible (disponible en tamaños `xs`, `sm`, `md` y `lg`):
  | Nivel | Intensidad | Color | Descripción |
  | :---: | :--- | :---: | :--- |
  | **1** | **Leve** | 🟢 Verde esmeralda | Presencia sutil, estilizada o menciones puntuales. |
  | **2** | **Moderada** | 🟡 Ámbar | Apariciones claras en varias escenas o capítulos. |
  | **3** | **Intensa** | 🟠 Naranja | Frecuente, cruda o de alto impacto emocional y visual. |
  | **4** | **Extrema** | 🔴 Rojo carmesí | Explícita, gráfica o sostenida; máxima precaución. |

- **15 categorías de advertencias por emoji**:
  - 🩸 Violencia y sangre
  - 😱 Terror y tensión
  - 🔞 **Contenido sexual** *(escenas sexuales y actividad íntima explícita, separado de la desnudez)*
  - 🫣 **Desnudez** *(desnudez parcial o integral — artística, cotidiana, médica o íntima)*
  - 🌶️ **Picante y tensión sensual** *(tensión romántica subida de tono, sensualidad, fanservice y romance spicy)*
  - 🤬 Lenguaje explícito
  - 💊 Drogas y alcohol
  - 🧠 Salud mental y trauma
  - 💔 Abuso y acoso
  - ⚡ Luces y estímulos
  - ⚔️ Guerra y conflicto
  - 💀 Muerte y duelo
  - ⛓️ **Secuestro y esclavitud** *(rapto, cautiverio prolongado, privación de libertad o servidumbre forzada)*
  - 🔪 **Tortura** *(sufrimiento físico o psicológico deliberado, interrogatorios brutales o castigos crueles)*
  - 🪢 **BDSM** *(dinámicas de dominación y sumisión, bondage, juegos de poder eróticos o prácticas fetichistas)*

- **🎬 Hero Acordeón sincronizado (`HeroAccordion`)**:
  - Presente tanto en **Inicio (`/`)** como en **Catálogo (`/catalogo`)** con selección de 6 obras destacadas sincronizada entre páginas vía `sessionStorage` y eventos personalizados.
  - En escritorio muestra un acordeón horizontal interactivo con el **póster vertical**, fondo panorámico, burbujas de advertencia, rotación pausada cada **15 segundos** (con pausa automática al pasar el cursor o abrir un modal) y botón **Otra selección**.
  - En móvil y tablet adapta la vista a tarjeta destacada con póster + fila inferior de 6 miniaturas clicables.
- **🖼️ Tarjetas cinematográficas de póster (`WorkCard`)**:
  - Diseño limpio centrado en el póster vertical (`aspect-2/3`) con los 38 pósteres oficiales y 14 fondos panorámicos alojados localmente en `public/works/`.
  - Muestra sobre el póster solo lo esencial: formato, indicador de cambio de tono, `AgeBadge`, año + intensidad máxima, título y una bandeja translúcida con **todas las burbujas de advertencia en tamaño compacto (`xs`)**.
- **🔎 Buscador global en cabecera (`SiteSearch`) y pop-up de Ajustes (`SiteSettingsMenu`)**:
  - El buscador vive en el header global: filtra en tiempo real en `/catalogo` y ofrece sugerencias instantáneas con póster desde cualquier otra sección.
  - Pop-up modular de **Ajustes** con tarjetas interactivas para **Modo seguro**, **Apariencia (Claro / Oscuro)** y contador en vivo de **Tus fichas** con acceso directo a «Clasificar nueva obra».
- **✨ Simulador (`/simulador`) con desplegable de líneas gráficas y sonido por edad**:
  - **Desplegable de estilos**: cambia entre **Liquid Glass**, **Línea RTVE** y **Línea Atresmedia** desde un selector compacto.
  - **Liquid Glass**: barra de cristal translúcido en tamaño compacto (`S`) con entrada secuencial natural en GPU, **círculo de color con la clasificación de edad según la normativa española vigente (ICAA / CNMC, sin `ERI`, sin `13` y sin signo `+`)** en tipografía Quicksand — **🟢 `TP` (Verde)**, **🔵 `7` (Azul)**, **🟡 `12` (Amarillo)**, **🟠 `16` (Naranja)** y **🔴 `18` (Rojo)** — junto a las **burbujas de advertencia coloreadas según intensidad**.
  - **Línea Gráfica RTVE**: estilo *broadcast* basado en la renovación visual de RTVE 2026 con logotipos oficiales en SVG blanco y colores corporativos de sus 8 canales (**La 1**, **La 2**, **24h**, **Teledeporte**, **Clan**, **RTVE Play**, **TVE Internacional** y **Star TVE**).
  - **Línea Gráfica Atresmedia**: estilo *broadcast* propio en dos bloques con corte diagonal corporativo, filete inferior luminoso, animación diagonal pausada y logotipos oficiales en SVG blanco de sus 7 canales (**Antena 3**, **laSexta**, **Neox**, **Nova**, **Mega**, **Atreseries** y **atresplayer**).
  - **🔊 Sonidos vinculados a la edad (Web Audio API)**: motor de síntesis multicapa con filtro paso bajo, armónicos, compresión dinámica y reverberación estéreo generada en cliente (sin archivos de audio externos), con una identidad sonora propia para cada edad (`TP`, `7`, `12`, `16` y `18`) e interruptor **Sonido ON / OFF**.
  - **Modo Obras** y **Modo Personalizado con bloqueo automático por edad**.
- **📚 Catálogo (`/catalogo`)**:
  - Carruseles horizontales (`CatalogRail`) con `ResizeObserver` y barra minimalista de pestañas de formato, desplegable de filtros avanzados y conmutador de vista **Filas / Cuadrícula**.
  - Pop-up de detalle sin spoilers (`WorkDetailModal`) con bloqueo de scroll del fondo (`overscroll-contain`), fondo panorámico, póster vertical, barras de intensidad animadas y comparativa lado a lado para obras con cambio de tono.
- **📖 Glosario detallado de emojis (`/glosario`)**: categorías generales en acordeón, marquesina animada de emojis, burbujas interactivas (niveles 1 a 4), ejemplos por formato y pop-up de obras filtradas por intensidad.
- **5 formatos culturales**: 🎬 Cine, 📺 Series, 📖 Novelas, ⛩️ Manga y 💥 Cómics.
- **📊 Analítica y rendimiento en Vercel**: integración nativa con `@vercel/analytics/next` y `@vercel/speed-insights/next` en el layout raíz.

---

## 🚀 Instalación y uso

Requisitos previos: **Node.js 18+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre:
- [http://localhost:3000](http://localhost:3000) — Portada de inicio con Hero Acordeón sincronizado
- [http://localhost:3000/catalogo](http://localhost:3000/catalogo) — Catálogo de pósteres, carruseles, filtros avanzados y Modo seguro
- [http://localhost:3000/simulador](http://localhost:3000/simulador) — Simulador de barras (`Liquid Glass`, `Línea RTVE` y `Línea Atresmedia`)
- [http://localhost:3000/glosario](http://localhost:3000/glosario) — Glosario detallado de los 15 emojis

### Otros comandos

```bash
# Compilar para producción
npm run build

# Ejecutar el servidor de producción
npm run start
```

> **Nota sobre rendimiento en Windows (`Slow filesystem`)**: `next.config.ts` desactiva `turbopackFileSystemCacheForDev` y fija `turbopack.root` para evitar cuellos de botella de E/S en desarrollo. Si el proyecto está en una unidad secundaria o bajo análisis en tiempo real de Windows Defender, añadir la carpeta del proyecto a las exclusiones de Seguridad de Windows acelera aún más `next dev`.

---

## 🗂️ Estructura del proyecto

```text
SECURITY.md                   # Política de seguridad y divulgación responsable
next.config.ts                # Configuración Next.js 16 y optimizaciones de Turbopack
public/
├── logo.svg                  # Logotipo oficial SVG de CareMoji
├── logos/
│   ├── atresmedia/           # Logotipos SVG blancos oficiales de Atresmedia (7 canales)
│   └── rtve/                 # Logotipos SVG blancos oficiales de RTVE 2026 (8 canales)
└── works/                    # Pósteres oficiales (38) y fondos panorámicos (14) del catálogo
src/
├── app/
│   ├── catalogo/
│   │   └── page.tsx          # Ruta independiente /catalogo con filtros avanzados
│   ├── glosario/
│   │   └── page.tsx          # Ruta independiente /glosario con el glosario detallado
│   ├── simulador/
│   │   └── page.tsx          # Ruta independiente /simulador con desplegable de líneas gráficas
│   ├── globals.css           # Estilos globales, modo claro/oscuro, animaciones GPU y barras broadcast
│   ├── icon.svg              # Favicon de la pestaña del navegador
│   ├── layout.tsx            # Layout raíz, fuentes Inter/Quicksand, tema inicial, SEO, Vercel Analytics y Speed Insights
│   └── page.tsx              # Portada de inicio (/) con Hero Acordeón sincronizado
├── components/
│   ├── AddWorkModal.tsx      # Modal animado para clasificar nuevas obras (simple o por etapas)
│   ├── AgeBadge.tsx          # Marcador circular oficial de edad en Quicksand y rangos con cambio de tono
│   ├── AtresmediaGraphicBar.tsx # Barra broadcast de Atresmedia con bloque diagonal, logos SVG y animación propia
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del logotipo general
│   ├── CatalogExplorer.tsx   # Explorador del catálogo, barra minimalista, Modo seguro y vista filas/cuadrícula
│   ├── CatalogRail.tsx       # Carrusel horizontal de pósteres con botones reactivos (`ResizeObserver`)
│   ├── EmojiBubble.tsx       # Burbuja coloreada sobre el emoji en tamaños xs, sm, md y lg
│   ├── FilterModal.tsx       # Panel desplegable de filtros avanzados (año, estudio, autoría, género, edad, emoji)
│   ├── GlossaryEmojiMarquee.tsx # Marquesina animada de los 15 emojis en el glosario
│   ├── GlossaryView.tsx      # Vista interactiva del glosario con categorías generales desplegables
│   ├── GlossaryWorksModal.tsx # Pop-up simplificado de obras filtradas por emoji dentro del propio glosario
│   ├── HeroAccordion.tsx     # Hero Acordeón sincronizado entre Inicio y Catálogo con rotación cada 15 s
│   ├── HomeHub.tsx           # Portada principal con Hero Acordeón, escala visual y accesos rápidos
│   ├── LiquidGlassBar.tsx    # Barra Liquid Glass con aparición secuencial natural
│   ├── RtveGraphicBar.tsx    # Barra broadcast RTVE 2026 con logos SVG y colores oficiales por canal
│   ├── SimulatorView.tsx     # Simulador interactivo (desplegable de estilos, canales, Obras, Personalizado y sonido)
│   ├── SiteFooter.tsx        # Pie de página unificado y responsive para todas las secciones
│   ├── SiteHeader.tsx        # Cabecera unificada con buscador global, navegación deslizante y ajustes
│   ├── SiteNav.tsx           # Navegación superior con indicador deslizante
│   ├── SiteSearch.tsx        # Buscador global del header con filtrado en vivo y sugerencias con póster
│   ├── SiteSettingsMenu.tsx  # Pop-up modular de Ajustes (Modo seguro, apariencia y contador de fichas propias)
│   ├── ThemeToggle.tsx       # Selector de tema Claro / Oscuro persistido en localStorage
│   ├── WorkCard.tsx          # Tarjeta cinematográfica de póster con bandeja translúcida de burbujas xs
│   └── WorkDetailModal.tsx   # Ficha detallada sin spoilers con bloqueo de scroll, póster, fondo y comparativa
├── data/
│   ├── ageRules.ts           # Normativa española de edades (TP, 7, 12, 16, 18) y matriz de bloqueo de advertencias
│   ├── atresmediaChannels.ts # Paleta oficial de canales de Atresmedia (Antena 3, laSexta, Neox, Nova, Mega, A3S, atresplayer)
│   ├── catalog.ts            # Catálogo de 38 obras con pósteres y fondos (cine, series, novelas, manga y cómics)
│   ├── rtveChannels.ts       # Paleta oficial de canales de RTVE (La 1, La 2, 24h, tdp, Clan, Play, Internacional, Star)
│   └── warnings.ts           # Formatos, 15 categorías con ejemplos, escala y regla de Modo seguro
├── lib/
│   └── ageSounds.ts          # Motor Web Audio API de sonidos sintetizados vinculados a cada edad
└── types/
    └── content.ts            # Tipos TypeScript del dominio
```

---

## 🔒 Seguridad

Consulta [SECURITY.md](./SECURITY.md) para información sobre versiones soportadas y cómo notificar vulnerabilidades de forma responsable.

---

## 📄 Licencia y Copyright

Copyright © 2027 **carlosAI1**.  
Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
