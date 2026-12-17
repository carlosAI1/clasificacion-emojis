# SeñalEmoji 🎬📺📖

Aplicación web en **Next.js** para agrupar, explorar y filtrar advertencias de contenido de **cine, series y novelas** mediante **emojis**, niveles de intensidad y una barra animada **Liquid Glass** con sonidos sintetizados por edad.

## ✨ Funcionalidades principales

- **Agrupación visual por emojis**: Organiza automáticamente películas, series y novelas en **18 categorías de advertencias**, ordenadas de mayor a menor intensidad dentro de cada grupo.
- **Barra animada Liquid Glass en una sola línea**:
  - Círculo 3D suave con la edad recomendada en tipografía **Quicksand** y color vinculado.
  - Chips de advertencias coloreados según su intensidad (`🟢 Leve`, `🟡 Moderado`, `🟠 Intenso`, `🔴 Extremo`).
  - Los significados aparecen de forma secuencial y se contraen suavemente tras unos segundos dejando una cápsula compacta de emojis (al pasar el cursor se vuelve a revelar el texto).
- **Sonidos sintetizados vinculados a cada edad (Web Audio API)**: Sin archivos de audio externos; cada franja de edad dispara su propio timbre, escala musical y acorde final.
- **Modo Personalizado**: Permite diseñar tu propia barra Liquid Glass eligiendo el círculo de edad/color/sonido, activando cualquiera de las 18 advertencias rápidas, cambiando su intensidad al clic o añadiendo emojis y significados propios.
- **Soporte de cambio de tono por etapas**: Obras como *Young Justice* (`+12 → +16`) incluyen selector de etapas, animación de evolución en vivo (`T1–T2 → T3–T4`) y comparativa visual en el detalle.
- **Modo Seguro (Evitar)**: Alterna entre filtrar obras que contienen ciertos emojis o **ocultar** todas las obras que incluyan temáticas sensibles que prefieras evitar.
- **Añadir obras propias**: Formulario modal con persistencia en `localStorage` para clasificar nuevas películas, series o novelas.
- **Protección de spoilers y copia rápida**: En el detalle de cada obra el contexto con posibles spoilers permanece oculto hasta hacer clic, y puedes copiar el resumen en emojis con un botón.
- **Diseño responsive**: Adaptado a teléfonos (panel de filtros desplegable y modales *bottom-sheet*), tablets (cuadrículas de 2 columnas y scroll interno en la barra Liquid Glass) y ordenadores (barra lateral fija + cuadrículas de hasta 4 columnas).

## 🏷️ Categorías de emojis (18)

| Emoji | Categoría | Emoji | Categoría |
| :---: | :--- | :---: | :--- |
| 🩸 | Violencia y Gore | ⛓️ | Esclavitud y Cautiverio |
| 🧠 | Salud Mental y Trauma | 🗡️ | Guerra y Combate Bélico |
| 🔞 | Contenido Sexual y Desnudez | 💔 | Relaciones Tóxicas y Abuso |
| 🍷 | Sustancias y Adicciones | 🔥 | Desastres y Supervivencia Extrema |
| 👻 | Terror, Suspenso y Fobias | 🩺 | Contenido Médico y Hospitalario |
| ⚖️ | Discriminación y Temas Sociales | 🕷️ | Fobias Específicas |
| 🐾 | Daño a Animales | 👑 | Abuso de Poder e Intriga Política |
| ⚡ | Estímulos Sensoriales | 🏎️ | Accidentes y Peligro Extremo |
| 🤬 | Lenguaje Explícito | 🕯️ | Duelo, Muerte y Enfermedad |

### Escala de intensidad
- 🟢 **Leve** — Menciones breves o escenas muy estilizadas.
- 🟡 **Moderado** — Presencia puntual sin excesivo detalle gráfico.
- 🟠 **Intenso** — Escenas frecuentes, emocionalmente duras o explícitas.
- 🔴 **Extremo** — Tema central, muy gráfico o potencialmente perturbador.

### Edades y sonidos vinculados
- **0** (Turquesa) — ✨ *Arpa luminosa*
- **7** (Verde) — 🪵 *Kalimba suave*
- **12** (Azul) — 🔔 *Campana cristal*
- **14** (Ámbar) — 🌊 *Pulso ámbar*
- **16** (Naranja) — ⚡ *Tensión moderna*
- **18** (Rojo) — 🎬 *Sub-grave cine*
- **21** (Violeta) — 🌑 *Eco profundo*

## 🛠️ Tecnologías

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- Web Audio API (síntesis de sonido en tiempo real)

## 📁 Estructura del proyecto

```text
src/
├── app/
│   ├── globals.css              # Estilos Liquid Glass, tintes por intensidad y animaciones
│   ├── layout.tsx               # Layout raíz, metadatos y carga de fuente Quicksand
│   └── page.tsx                 # Página principal
├── components/
│   ├── AddMediaModal.tsx        # Modal para clasificar y guardar nuevas obras
│   ├── EmojiCatalogApp.tsx      # Vista principal, barra lateral responsive y filtros
│   ├── EmojiGlossary.tsx        # Glosario de las 18 categorías y escala de intensidad
│   ├── LiquidGlassRatingBar.tsx # Barra animada Liquid Glass, Modo Personalizado y cambio de tono
│   ├── MediaCard.tsx            # Tarjeta de obra con insignias de emojis y salto de edad
│   └── MediaDetailModal.tsx     # Detalle completo, comparativa de tono y copia en emojis
├── data/
│   ├── emojiWarnings.ts         # Taxonomía de emojis, formatos y severidades
│   └── mediaCatalog.ts          # Catálogo inicial de cine, series y novelas
├── lib/
│   └── soundEngine.ts           # Motor de síntesis Web Audio API vinculado a cada edad
└── types/
    └── content.ts               # Tipos TypeScript
```

## 🚀 Instalación y ejecución

Requisitos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Otros scripts

```bash
# Compilar para producción
npm run build

# Ejecutar la compilación de producción
npm run start

# Comprobar tipos de TypeScript
npx tsc --noEmit
```
