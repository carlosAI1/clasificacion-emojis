# 🛡️ SelloEmoji — Clasificador Visual de Advertencias de Contenido

Aplicación web desarrollada en **Next.js** que clasifica advertencias de contenido mediante **emojis envueltos en burbujas de colores** según su nivel de intensidad. La clasificación cubre **cine, series, novelas, manga y cómics**, e incluye soporte para obras con **cambio de tono entre temporadas o arcos**.

---

## ✨ Características principales

- **Burbujas de intensidad sobre emojis**: cada advertencia se representa con un emoji dentro de una burbuja coloreada con brillo, borde y nivel numérico visible:
  | Nivel | Intensidad | Color | Descripción |
  | :---: | :--- | :---: | :--- |
  | **1** | **Leve** | 🟢 Verde esmeralda | Presencia sutil, estilizada o menciones puntuales. |
  | **2** | **Moderada** | 🟡 Ámbar | Apariciones claras en varias escenas o capítulos. |
  | **3** | **Intensa** | 🟠 Naranja | Frecuente, cruda o de alto impacto emocional y visual. |
  | **4** | **Extrema** | 🔴 Rojo carmesí | Explícita, gráfica o sostenida; máxima precaución. |

- **10 categorías de advertencias por emoji**:
  - 🩸 Violencia y sangre
  - 😱 Terror y tensión
  - 🔞 Contenido sexual
  - 🤬 Lenguaje explícito
  - 💊 Drogas y alcohol
  - 🧠 Salud mental y trauma
  - 💔 Abuso y acoso
  - ⚡ Luces y estímulos
  - ⚔️ Guerra y conflicto
  - 💀 Muerte y duelo

- **5 formatos culturales**: 🎬 Cine, 📺 Series, 📖 Novelas, ⛩️ Manga y 💥 Cómics.
- **Cambio de tono por etapas / temporadas**: pensado para obras cuyo tono evoluciona drásticamente (por ejemplo, *Young Justice*: **Temp. 1–2** juvenil `+10` frente a **Temp. 3–4** adulta `+16`). Incluye selector interactivo en las tarjetas y comparativa lado a lado en el detalle.
- **Filtros avanzados**: búsqueda por título/autoría/género, filtro por formato, filtro por emoji concreto y umbral máximo de intensidad tolerada.
- **Clasificador propio con persistencia local**: añade tus propias obras (con o sin cambio de tono) y guárdalas automáticamente en `localStorage`, además de copiar fichas resumidas en emojis al portapapeles.

---

## 🚀 Instalación y uso

Requisitos previos: **Node.js 18+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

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
src/
├── app/
│   ├── globals.css           # Estilos globales y tema oscuro (Tailwind CSS v4)
│   ├── layout.tsx            # Layout raíz y metadatos en español
│   └── page.tsx              # Página principal
├── components/
│   ├── AddWorkModal.tsx      # Modal para clasificar nuevas obras (simple o por etapas)
│   ├── CatalogExplorer.tsx   # Explorador principal, filtros, leyenda y persistencia
│   ├── EmojiBubble.tsx       # Componente visual de burbuja coloreada sobre el emoji
│   ├── WorkCard.tsx          # Tarjeta de obra con conmutador de etapas en vivo
│   └── WorkDetailModal.tsx   # Vista detallada sin spoilers y comparativa de etapas
├── data/
│   ├── catalog.ts            # Catálogo inicial (cine, series, novelas, manga y cómics)
│   └── warnings.ts           # Definición de formatos, categorías de emojis e intensidades
└── types/
    └── content.ts            # Tipos TypeScript del dominio
```

---

## 📄 Licencia y Copyright

Copyright © 2026 **carlosAI1**.  
Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
