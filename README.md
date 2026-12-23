# 🛡️ SelloEmoji — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye **Modo seguro**, un **glosario detallado en sección aparte (`/glosario`)** y soporte para obras con **cambio de tono entre temporadas o arcos**.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis**: cada advertencia se representa con un emoji dentro de una burbuja coloreada con brillo, borde y nivel numérico visible:
  | Nivel | Intensidad | Color | Descripción |
  | :---: | :--- | :---: | :--- |
  | **1** | **Leve** | 🟢 Verde esmeralda | Presencia sutil, estilizada o menciones puntuales. |
  | **2** | **Moderada** | 🟡 Ámbar | Apariciones claras en varias escenas o capítulos. |
  | **3** | **Intensa** | 🟠 Naranja | Frecuente, cruda o de alto impacto emocional y visual. |
  | **4** | **Extrema** | 🔴 Rojo carmesí | Explícita, gráfica o sostenida; máxima precaución. |

- **11 categorías de advertencias por emoji**:
  - 🩸 Violencia y sangre
  - 😱 Terror y tensión
  - 🔞 Contenido sexual
  - 🌶️ **Picante y tensión sensual** *(tensión romántica subida de tono, sensualidad, fanservice y romance spicy)*
  - 🤬 Lenguaje explícito
  - 💊 Drogas y alcohol
  - 🧠 Salud mental y trauma
  - 💔 Abuso y acoso
  - ⚡ Luces y estímulos
  - ⚔️ Guerra y conflicto
  - 💀 Muerte y duelo

- **🛡️ Modo seguro**: interruptor en la barra superior (persistido en `localStorage`) que oculta automáticamente las obras con intensidad **Extrema (4/4)** en cualquier categoría o con contenido **🔞 Sexual / 🌶️ Picante** elevado (**≥ 3/4**), indicando cuántas obras se han filtrado.
- **📖 Glosario detallado de emojis (`/glosario`)**: sección independiente dedicada a explicar cada uno de los 11 emojis con burbujas interactivas de prueba (niveles 1 a 4), ejemplos concretos por nivel, notas por formato y enlace directo al catálogo filtrado por ese emoji (`/?emoji=...`).
- **5 formatos culturales**: 🎬 Cine, 📺 Series, 📖 Novelas, ⛩️ Manga y 💥 Cómics (todos los registros actualizados con las 11 categorías).
- **Cambio de tono por etapas / temporadas**: pensado para obras cuyo tono evoluciona drásticamente (por ejemplo, *Young Justice*: **Temp. 1–2** juvenil `+10` frente a **Temp. 3–4** adulta `+16`). Incluye selector interactivo en las tarjetas y comparativa lado a lado en el detalle.
- **Filtros avanzados y clasificador propio**: búsqueda por título/autoría/género, filtro por formato, por emoji y por intensidad máxima, más formulario para añadir tus propias obras en `localStorage` y copiar fichas en emojis.

---

## 🚀 Instalación y uso

Requisitos previos: **Node.js 18+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para el catálogo o [http://localhost:3000/glosario](http://localhost:3000/glosario) para el glosario detallado.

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
public/
└── logo.svg                  # Logotipo oficial SVG de SelloEmoji
src/
├── app/
│   ├── glosario/
│   │   └── page.tsx          # Ruta independiente /glosario con el glosario detallado
│   ├── globals.css           # Estilos globales y tema oscuro (Tailwind CSS v4)
│   ├── icon.svg              # Favicon de la pestaña del navegador (Next.js App Router)
│   ├── layout.tsx            # Layout raíz, metadatos SEO e iconos del navegador
│   └── page.tsx              # Página principal del catálogo
├── components/
│   ├── AddWorkModal.tsx      # Modal para clasificar nuevas obras (simple o por etapas)
│   ├── BrandLogo.tsx         # Componente SVG reutilizable del logotipo general
│   ├── CatalogExplorer.tsx   # Explorador principal, Modo seguro, filtros y persistencia
│   ├── EmojiBubble.tsx       # Componente visual de burbuja coloreada sobre el emoji
│   ├── GlossaryView.tsx      # Vista interactiva del glosario detallado de los 11 emojis
│   ├── WorkCard.tsx          # Tarjeta de obra con conmutador de etapas en vivo
│   └── WorkDetailModal.tsx   # Vista detallada sin spoilers y comparativa de etapas
├── data/
│   ├── catalog.ts            # Catálogo de 25 obras (cine, series, novelas, manga y cómics)
│   └── warnings.ts           # Formatos, 11 categorías con ejemplos, escala y regla de Modo seguro
└── types/
    └── content.ts            # Tipos TypeScript del dominio
```

---

## 📄 Licencia y Copyright

Copyright © 2026 **carlosAI1**.  
Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
