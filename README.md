# 🛡️ CareMoji v1.5 — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye **tema Claro y Oscuro**, **Modo seguro**, un **simulador de barra Liquid Glass y Línea Gráfica RTVE (`/simulador`) con animaciones naturales y sonidos por edad**, un **glosario desplegable con pop-up simplificado de obras (`/glosario`)** y soporte para obras con **cambio de tono entre temporadas o arcos**.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis**: cada advertencia se representa con un emoji dentro de una burbuja coloreada con brillo especular, borde, animación táctil y nivel numérico visible:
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

- **✨ Simulador (`/simulador`) con dos líneas gráficas y sonido por edad**:
  - **Liquid Glass**: barra de cristal translúcido en tamaño compacto (`S`) con entrada secuencial natural en GPU, **círculo de color con la clasificación de edad según la normativa española vigente (ICAA / CNMC, sin `ERI`, sin `13` y sin signo `+`)** en tipografía Quicksand — **🟢 `TP` (Verde)**, **🔵 `7` (Azul)**, **🟡 `12` (Amarillo)**, **🟠 `16` (Naranja)** y **🔴 `18` (Rojo)** — junto a las **burbujas de advertencia coloreadas según intensidad**.
  - **Línea Gráfica RTVE**: estilo *broadcast* basado en la última identidad visual de RTVE con barrido horizontal de aparición, mosca limpia en blanco y colores oficiales de sus canales (**La 1** azul, **La 2** verde, **24h** rojo, **Teledeporte** naranja, **Clan** rosa y **RTVE Play** naranja/oscuro).
  - **🔊 Sonidos vinculados a la edad (Web Audio API)**: motor de síntesis multicapa con filtro paso bajo, armónicos, compresión dinámica y reverberación estéreo generada en cliente (sin archivos de audio externos), con una identidad sonora propia para cada edad (`TP`, `7`, `12`, `16` y `18`) e interruptor **Sonido ON / OFF**.
  - **Barra de escenario adaptable**: selector de estilo (*Liquid Glass* / *Línea RTVE*), selector de canales RTVE, 4 fondos (*Cine oscuro*, *Neón*, *Bosque* y *Tono obra*), botón **Repetir** para volver a ver la entrada y escuchar el tono, interruptor de números de nivel y copia de ficha al portapapeles.
  - **Modo Obras**: desplegable simplificado de obras situado junto al selector de modo (con buscador, lista compacta, obras propias y selector de etapas para obras con cambio de tono), más botón para pasar la obra al modo Personalizado con un clic.
  - **Modo Personalizado con bloqueo por edad**: al elegir una clasificación de edad, se **bloquean automáticamente** las advertencias incompatibles y los niveles de intensidad superiores al límite permitido para esa edad, ajustando en tiempo real las advertencias activas.
- **🎞️ Animaciones optimizadas en GPU**: entradas naturales sin sobreiluminación ni filtros `backdrop-blur` anidados, modales con transición limpia y **barras de intensidad animadas por `transform: scaleX`** en el detalle y comparativa de obras.
- **🌓 Modo claro y modo oscuro**: selector de tema integrado en la cabecera global con persistencia en `localStorage` y carga inicial sin parpadeos, preservando el contraste en cabeceras degradadas, burbujas de edad y el escenario del simulador.
- **🛡️ Modo seguro**: interruptor en la barra superior del catálogo (persistido en `localStorage`) que oculta automáticamente las obras con intensidad **Extrema (4/4)** en cualquier categoría, contenido **🔞 Sexual / 🫣 Desnudez / 🌶️ Picante / 🪢 BDSM / ⛓️ Secuestro y esclavitud** elevado (**≥ 3/4**), o **🔪 Tortura** (**≥ 2/4**), indicando cuántas obras se han filtrado.
- **📚 Catálogo independiente (`/catalogo`) con desplegable de filtros avanzados**: panel desplegable integrado para filtrar por **categoría/formato, estudio/editorial, autoría, género, rango de años, edad orientativa, emoji, intensidad, cambio de tono y ordenación**, chips interactivos de filtros activos, **🛡️ Modo seguro**, paginación incremental y creador propio en `localStorage` (incluye obras como *Galactik Football*, *Red One*, *Solo en casa* y *Solo en casa 2*, entre muchas otras).
- **📖 Glosario detallado de emojis (`/glosario`)**: sección independiente con **categorías generales en modo desplegable (acordeón)** (con contador de advertencias y botón global para desplegar/contraer todas), burbujas interactivas de prueba (niveles 1 a 4), ejemplos concretos por nivel, notas por formato y **pop-up simplificado de obras dentro del propio glosario** (lista compacta con filtro rápido por nivel de intensidad y acceso directo a la ficha sin spoilers).
- **5 formatos culturales**: 🎬 Cine, 📺 Series, 📖 Novelas, ⛩️ Manga y 💥 Cómics.
- **Cambio de tono por etapas / temporadas**: pensado para obras cuyo tono evoluciona drásticamente (por ejemplo, *Young Justice*: **Temp. 1–2** juvenil `7` frente a **Temp. 3–4** adulta `16`). Incluye marcador de edad en doble pastilla para rangos (`7 → 16`), actualización dinámica de edad por etapa en tarjetas y detalle, selector en simulador y comparativa lado a lado.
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
- [http://localhost:3000](http://localhost:3000) — Portada de inicio
- [http://localhost:3000/catalogo](http://localhost:3000/catalogo) — Catálogo con filtros avanzados y Modo seguro
- [http://localhost:3000/simulador](http://localhost:3000/simulador) — Simulador de barra Liquid Glass (Modos Obras y Personalizado)
- [http://localhost:3000/glosario](http://localhost:3000/glosario) — Glosario detallado de los 15 emojis

### Otros comandos

```bash
# Compilar para producción
npm run build

# Ejecutar el servidor de producción
npm run start
```

---

## 🗂️ Estructura del proyecto

```text
SECURITY.md                   # Política de seguridad y divulgación responsable
public/
└── logo.svg                  # Logotipo oficial SVG de CareMoji
src/
├── app/
│   ├── catalogo/
│   │   └── page.tsx          # Ruta independiente /catalogo con filtros avanzados
│   ├── glosario/
│   │   └── page.tsx          # Ruta independiente /glosario con el glosario detallado
│   ├── simulador/
│   │   └── page.tsx          # Ruta independiente /simulador con barra Liquid Glass
│   ├── globals.css           # Estilos globales, modo claro/oscuro, animaciones GPU y utilidades Liquid Glass
│   ├── icon.svg              # Favicon de la pestaña del navegador
│   ├── layout.tsx            # Layout raíz, fuentes Inter/Quicksand, tema inicial, SEO, Vercel Analytics y Speed Insights
│   └── page.tsx              # Portada de inicio (/) con acceso a Catálogo, Simulador y Glosario
├── components/
│   ├── AddWorkModal.tsx      # Modal animado para clasificar nuevas obras (simple o por etapas)
│   ├── AgeBadge.tsx          # Pastilla oficial de edad en Quicksand y doble pastilla para rangos con cambio de tono
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del logotipo general
│   ├── CatalogExplorer.tsx   # Explorador del catálogo, Modo seguro, desplegable y chips de filtros
│   ├── EmojiBubble.tsx       # Componente visual ligero de burbuja coloreada sobre el emoji
│   ├── FilterModal.tsx       # Panel desplegable de filtros avanzados (año, estudio, autoría, género, edad, emoji)
│   ├── GlossaryView.tsx      # Vista interactiva del glosario con categorías generales desplegables
│   ├── GlossaryWorksModal.tsx # Pop-up simplificado de obras filtradas por emoji dentro del propio glosario
│   ├── HomeHub.tsx           # Portada principal (Server Component) con accesos rápidos a todas las secciones
│   ├── LiquidGlassBar.tsx    # Barra Liquid Glass con aparición secuencial natural
│   ├── RtveGraphicBar.tsx    # Barra estilo broadcast RTVE con barrido horizontal y colores por canal
│   ├── SimulatorView.tsx     # Simulador interactivo (Obras, Personalizado con bloqueo por edad, sonido y repetición)
│   ├── SiteFooter.tsx        # Pie de página unificado y responsive para todas las secciones
│   ├── SiteHeader.tsx        # Cabecera unificada con navegación responsive centrada y selector de tema
│   ├── ThemeToggle.tsx       # Selector de tema Claro / Oscuro persistido en localStorage
│   ├── WorkCard.tsx          # Tarjeta de obra con conmutador de etapas y actualización dinámica de edad
│   └── WorkDetailModal.tsx   # Vista detallada sin spoilers con barras de intensidad animadas y comparativa
├── data/
│   ├── ageRules.ts           # Normativa española de edades (TP, 7, 12, 16, 18) y matriz de bloqueo de advertencias
│   ├── catalog.ts            # Catálogo de obras (cine, series, novelas, manga y cómics)
│   ├── rtveChannels.ts       # Paleta oficial de canales de RTVE (La 1, La 2, 24h, tdp, Clan, RTVE Play)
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

Copyright © 2026 **carlosAI1**.  
Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
