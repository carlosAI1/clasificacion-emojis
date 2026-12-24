# 🛡️ CareMoji v1.5 — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye **tema Claro y Oscuro**, **Modo seguro**, un **simulador de barra Liquid Glass y Línea Gráfica RTVE (`/simulador`)**, un **glosario desplegable con pop-up de obras filtradas (`/glosario`)**, **animaciones fluidas** y soporte para obras con **cambio de tono entre temporadas o arcos**.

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

- **✨ Simulador (`/simulador`) con dos líneas gráficas**:
  - **Liquid Glass**: barra de cristal translúcido en tamaño compacto (`S`) con sistema hover interactivo (foco selectivo, cambio dinámico de halo y tooltips), **círculo de color con la clasificación de edad según la normativa española vigente (ICAA / CNMC, sin `ERI`, sin `13` y sin signo `+`)** en tipografía Quicksand — **🟢 `TP` (Verde)**, **🔵 `7` (Azul)**, **🟡 `12` (Amarillo, texto blanco)**, **🟠 `16` (Naranja)** y **🔴 `18` (Rojo)** — junto a las **burbujas de advertencia coloreadas según intensidad**.
  - **Línea Gráfica RTVE**: estilo broadcast basado en la última identidad visual de RTVE con mosca limpia en blanco, haz luminoso y colores oficiales de sus canales (**La 1** azul, **La 2** verde, **24h** rojo, **Teledeporte** naranja, **Clan** rosa y **RTVE Play** naranja/oscuro).
  - **Barra de escenario adaptable**: selector de estilo (*Liquid Glass* / *Línea RTVE*), selector de canales RTVE, 4 fondos (*Cine oscuro*, *Neón*, *Bosque* y *Tono obra*), interruptor de números de nivel y copia de ficha al portapapeles.
  - **Modo Obras**: desplegable simplificado de obras situado junto al selector de modo (con buscador, lista compacta, obras propias y selector de etapas para obras con cambio de tono), más botón para pasar la obra al modo Personalizado con un clic.
  - **Modo Personalizado con bloqueo por edad**: al elegir una clasificación de edad, se **bloquean automáticamente** las advertencias incompatibles y los niveles de intensidad superiores al límite permitido para esa edad, ajustando en tiempo real las advertencias activas.
- **🎞️ Animaciones de interfaz**: entradas escalonadas en tarjetas y vistas, modales con transición suave, **barras de intensidad animadas** en el detalle y comparativa de obras, burbujas reactivas y barra Liquid Glass animada (con soporte completo para `prefers-reduced-motion`).
- **🌓 Modo claro y modo oscuro**: selector de tema integrado en la cabecera global con persistencia en `localStorage` y carga inicial sin parpadeos, preservando el contraste en cabeceras degradadas, burbujas de edad y el escenario del simulador.
- **🛡️ Modo seguro**: interruptor en la barra superior del catálogo (persistido en `localStorage`) que oculta automáticamente las obras con intensidad **Extrema (4/4)** en cualquier categoría, contenido **🔞 Sexual / 🫣 Desnudez / 🌶️ Picante / 🪢 BDSM / ⛓️ Secuestro y esclavitud** elevado (**≥ 3/4**), o **🔪 Tortura** (**≥ 2/4**), indicando cuántas obras se han filtrado.
- **📚 Catálogo independiente (`/catalogo`) con desplegable de filtros avanzados**: panel desplegable integrado para filtrar por **categoría/formato, estudio/editorial, autoría, género, rango de años, edad orientativa, emoji, intensidad, cambio de tono y ordenación**, chips interactivos de filtros activos, **🛡️ Modo seguro**, paginación incremental y creador propio en `localStorage` (incluye obras como *Galactik Football*, *Red One*, *Solo en casa* y *Solo en casa 2*, entre muchas otras).
- **📖 Glosario detallado de emojis (`/glosario`)**: sección independiente con **categorías generales en modo desplegable (acordeón)** (con contador de advertencias y botón global para desplegar/contraer todas), burbujas interactivas de prueba (niveles 1 a 4), ejemplos concretos por nivel, notas por formato y **pop-up de obras filtradas dentro del propio glosario** (con filtros por intensidad, formato, búsqueda rápida y ficha sin spoilers sin necesidad de volver al catálogo).
- **5 formatos culturales**: 🎬 Cine, 📺 Series, 📖 Novelas, ⛩️ Manga y 💥 Cómics.
- **Cambio de tono por etapas / temporadas**: pensado para obras cuyo tono evoluciona drásticamente (por ejemplo, *Young Justice*: **Temp. 1–2** juvenil `7` frente a **Temp. 3–4** adulta `16`). Incluye selector interactivo en tarjetas, simulador y comparativa lado a lado con barras animadas en el detalle.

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
│   ├── globals.css           # Estilos globales, modo claro/oscuro, animaciones CSS y utilidades Liquid Glass
│   ├── icon.svg              # Favicon de la pestaña del navegador (Next.js App Router)
│   ├── layout.tsx            # Layout raíz, fuentes Inter/Quicksand (next/font), tema inicial y metadatos SEO
│   └── page.tsx              # Portada de inicio (/) con acceso a Catálogo, Simulador y Glosario
├── components/
│   ├── AddWorkModal.tsx      # Modal animado para clasificar nuevas obras (simple o por etapas)
│   ├── AgeBadge.tsx          # Pastilla oficial de edad (normativa española en Quicksand y rangos con gradiente)
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del logotipo general
│   ├── CatalogExplorer.tsx   # Explorador del catálogo, Modo seguro, desplegable y chips de filtros
│   ├── EmojiBubble.tsx       # Componente visual de burbuja coloreada y animada sobre el emoji
│   ├── FilterModal.tsx       # Panel desplegable de filtros avanzados (año, estudio, autoría, género, edad, emoji)
│   ├── GlossaryView.tsx      # Vista interactiva del glosario con categorías generales desplegables
│   ├── GlossaryWorksModal.tsx # Pop-up de obras filtradas por emoji dentro del propio glosario
│   ├── HomeHub.tsx           # Portada principal (Server Component) con accesos rápidos a todas las secciones
│   ├── LiquidGlassBar.tsx    # Barra Liquid Glass (edad en Quicksand + burbujas de intensidad)
│   ├── RtveGraphicBar.tsx    # Barra basada en la última línea gráfica de rtve con colores por canal
│   ├── SimulatorView.tsx     # Simulador interactivo (desplegable Modo Obras y Modo Personalizado con bloqueo por edad)
│   ├── SiteFooter.tsx        # Pie de página unificado y responsive para todas las secciones
│   ├── SiteHeader.tsx        # Cabecera unificada con navegación principal y selector de tema
│   ├── ThemeToggle.tsx       # Selector de tema Claro / Oscuro persistido en localStorage
│   ├── WorkCard.tsx          # Tarjeta animada de obra con conmutador de etapas en vivo
│   └── WorkDetailModal.tsx   # Vista detallada sin spoilers con barras de intensidad animadas y comparativa
├── data/
│   ├── ageRules.ts           # Normativa española de edades (TP, 7, 12, 16, 18) y matriz de bloqueo de advertencias
│   ├── catalog.ts            # Catálogo de obras (cine, series, novelas, manga y cómics)
│   ├── rtveChannels.ts       # Paleta oficial de canales de RTVE (La 1, La 2, 24h, tdp, Clan, RTVE Play)
│   └── warnings.ts           # Formatos, 15 categorías con ejemplos, escala y regla de Modo seguro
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
