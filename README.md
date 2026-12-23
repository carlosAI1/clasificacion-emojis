# 🛡️ CareMoji — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye **Modo seguro**, un **simulador de barra Liquid Glass (`/simulador`)**, un **glosario detallado (`/glosario`)**, **animaciones fluidas** y soporte para obras con **cambio de tono entre temporadas o arcos**.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis**: cada advertencia se representa con un emoji dentro de una burbuja coloreada con brillo especular, borde, animación táctil y nivel numérico visible:
  | Nivel | Intensidad | Color | Descripción |
  | :---: | :--- | :---: | :--- |
  | **1** | **Leve** | 🟢 Verde esmeralda | Presencia sutil, estilizada o menciones puntuales. |
  | **2** | **Moderada** | 🟡 Ámbar | Apariciones claras en varias escenas o capítulos. |
  | **3** | **Intensa** | 🟠 Naranja | Frecuente, cruda o de alto impacto emocional y visual. |
  | **4** | **Extrema** | 🔴 Rojo carmesí | Explícita, gráfica o sostenida; máxima precaución. |

- **12 categorías de advertencias por emoji**:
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

- **✨ Simulador Liquid Glass (`/simulador`)**:
  - **Barra Liquid Glass animada con aparición secuencial**: primero aparece el **círculo de color con la clasificación de edad según la normativa española vigente (ICAA / CNMC, sin `ERI`, sin `13` y sin signo `+`)** en tipografía Quicksand — **🟢 `TP` (Verde)**, **🔵 `7` (Azul)**, **🟡 `12` (Amarillo, texto blanco)**, **🟠 `16` (Naranja)** y **🔴 `18` (Rojo)** —, después se despliegan las **burbujas de advertencia junto a su nombre** y, tras unos segundos, los nombres desaparecen suavemente dejando la barra compacta.
  - **Barra de escenario adaptable**: 4 fondos (*Cine oscuro*, *Neón*, *Bosque* y *Tono obra*), **desplegable de obras integrado directamente en la barra de fondo en Modo Obras**, selector de tamaño (`S/M/L`), interruptor de números de nivel, botón para repetir la animación y copia de ficha al portapapeles.
  - **Modo Obras**: selecciona cualquier obra del catálogo desde el desplegable integrado (con buscador, filtro por formato, obras propias y selector de etapas para obras con cambio de tono), más botón para pasar la obra al modo Personalizado con un clic.
  - **Modo Personalizado con bloqueo por edad**: al elegir una clasificación de edad, se **bloquean automáticamente** las advertencias incompatibles y los niveles de intensidad superiores al límite permitido para esa edad, ajustando en tiempo real las advertencias activas.
- **🎞️ Animaciones de interfaz**: entradas escalonadas en tarjetas y vistas, modales con transición suave, **barras de intensidad animadas** en el detalle y comparativa de obras, burbujas reactivas y barra Liquid Glass animada (con soporte completo para `prefers-reduced-motion`).
- **🛡️ Modo seguro**: interruptor en la barra superior del catálogo (persistido en `localStorage`) que oculta automáticamente las obras con intensidad **Extrema (4/4)** en cualquier categoría o con contenido **🔞 Sexual / 🫣 Desnudez / 🌶️ Picante** elevado (**≥ 3/4**), indicando cuántas obras se han filtrado.
- **📚 Catálogo independiente (`/catalogo`) con pop-up de filtros avanzados**: modal de filtros por **categoría/formato, estudio/editorial, autoría, género, rango de años, edad orientativa, emoji, intensidad, cambio de tono y ordenación**, chips interactivos de filtros activos, **🛡️ Modo seguro** y creador propio en `localStorage`.
- **📖 Glosario detallado de emojis (`/glosario`)**: sección independiente dedicada a explicar cada uno de los 12 emojis con burbujas interactivas de prueba (niveles 1 a 4), ejemplos concretos por nivel, notas por formato y enlace directo al catálogo filtrado por ese emoji (`/catalogo?emoji=...`).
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
- [http://localhost:3000/glosario](http://localhost:3000/glosario) — Glosario detallado de los 12 emojis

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
│   ├── globals.css           # Estilos globales, animaciones CSS y utilidades Liquid Glass
│   ├── icon.svg              # Favicon de la pestaña del navegador (Next.js App Router)
│   ├── layout.tsx            # Layout raíz, fuentes Inter/Quicksand (next/font) y metadatos SEO
│   └── page.tsx              # Portada de inicio (/) con acceso a Catálogo, Simulador y Glosario
├── components/
│   ├── AddWorkModal.tsx      # Modal animado para clasificar nuevas obras (simple o por etapas)
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del logotipo general
│   ├── CatalogExplorer.tsx   # Explorador del catálogo, Modo seguro y chips de filtros
│   ├── EmojiBubble.tsx       # Componente visual de burbuja coloreada y animada sobre el emoji
│   ├── FilterModal.tsx       # Pop-up animado de filtros (año, formato, estudio, autoría, género, edad)
│   ├── GlossaryView.tsx      # Vista interactiva del glosario detallado de los 12 emojis
│   ├── HomeHub.tsx           # Portada principal con accesos rápidos a todas las secciones
│   ├── LiquidGlassBar.tsx    # Barra Liquid Glass animada (edad en Quicksand + burbujas de intensidad)
│   ├── SimulatorView.tsx     # Simulador interactivo (desplegable Modo Obras y Modo Personalizado con bloqueo por edad)
│   ├── WorkCard.tsx          # Tarjeta animada de obra con conmutador de etapas en vivo
│   └── WorkDetailModal.tsx   # Vista detallada sin spoilers con barras de intensidad animadas y comparativa
├── data/
│   ├── ageRules.ts           # Normativa española de edades (TP, 7, 12, 16, 18) y matriz de bloqueo de advertencias
│   ├── catalog.ts            # Catálogo de obras (cine, series, novelas, manga y cómics)
│   └── warnings.ts           # Formatos, 12 categorías con ejemplos, escala y regla de Modo seguro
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
