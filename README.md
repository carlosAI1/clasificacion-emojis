# SeñalEmoji 🎬📺📖

Aplicación web en **Next.js** para agrupar, explorar y filtrar advertencias de contenido de **cine, series y novelas** mediante **emojis descentralizados por bloques**, niveles de intensidad y una barra animada **Liquid Glass** con círculos de edad **neón + cristal**, sonidos sintetizados por edad y simulador de visión en **TV, Streaming y Películas**.

## ✨ Funcionalidades principales

- **Agrupación visual por 29 emojis en 6 bloques temáticos**: Organiza automáticamente **36 obras iniciales** (cine, series y novelas) con iconos renovados y categorías descentralizadas para localizar cualquier advertencia al instante.
- **Barra animada Liquid Glass en una sola línea**:
  - Acabado óptico translúcido (`blur(34px) saturate(215%)`) con reflejo especular superior y matiz prismático.
  - **Círculos de edad Neón + Cristal** con tipografía **Quicksand**, borde neón luminoso y resplandor según la edad (`0` a `21`).
  - **Chips coloreados por intensidad** (`🟢 Leve`, `🟡 Moderado`, `🟠 Intenso`, `🔴 Extremo`) cuyos significados se contraen suavemente tras unos segundos dejando solo los iconos (al pasar el cursor vuelve a mostrarse el texto).
- **Modos de visión en pantalla (`Ver pantalla`)**:
  - **📺 TV · La 1**: Barra compacta en la esquina superior izquierda que se desvanece suavemente y deja fijo el círculo de edad junto al **logo oficial en PNG de La 1 de RTVE (época 2026)** en la esquina inferior derecha.
  - **▶️ Streaming**: Simulación de plataforma OTT (`4K HDR` y línea de tiempo) donde el aviso desaparece dejando la pantalla completamente limpia.
  - **🎬 Películas**: Formato panorámico **2.39:1** con franjas *letterbox* superior e inferior y retirada limpia del pre-roll.
- **Sonidos sintetizados vinculados a cada edad (Web Audio API)**: Sin archivos de audio externos; cada franja de edad tiene su propio timbre, escala musical, acorde de cierre y sonido suave de desvanecimiento.
- **Modo Personalizado**: Permite diseñar tu propia barra eligiendo el círculo de edad/color/sonido, activando cualquiera de las 29 advertencias rápidas, cambiando su intensidad al clic sobre la barra o añadiendo emojis y significados propios.
- **Soporte de cambio de tono por etapas**: Series con evolución de tono como *Young Justice* (`+12 → +16`) y *Hora de Aventuras* (`+7 → +12`) incluyen selector de etapas, animación automática en vivo y comparativa en el detalle.
- **Modo Seguro (Evitar)**: Alterna entre filtrar obras que contienen ciertos emojis o **ocultar** todas las obras con temáticas sensibles que prefieras evitar.
- **Añadir obras propias**: Modal interactivo con persistencia en `localStorage`, protección de spoilers en el detalle y copia rápida del resumen en emojis.
- **Diseño responsive**: Adaptado a teléfonos (filtros desplegables y modales *bottom-sheet*), tablets (cuadrículas de 2 columnas y scroll interno automático en la barra Liquid Glass) y ordenadores (barra lateral fija + cuadrículas de hasta 4 columnas).

## 🏷️ Bloques y categorías de emojis (29)

### 1. Romance, Spicy y Emocional
`🌶️` Spicy y Romance Intenso · `🔞` Contenido Sexual Explícito · `💔` Relaciones Tóxicas y Abuso · `🌀` Salud Mental y Trauma · `🥀` Duelo, Muerte y Enfermedad

### 2. Terror, Cultos y Oscuridad
`😱` Terror y Suspenso · `👹` Sobrenatural y Criaturas · `🕯️` Sectas y Fanatismo · `🕷️` Fobias Específicas · `⚡` Estímulos Sensoriales

### 3. Violencia, Armas y Peligro
`🔪` Violencia y Gore · `🔫` Armas de Fuego y Tiroteos · `⚔️` Guerra y Combate Bélico · `🌋` Desastres y Supervivencia · `🚨` Accidentes y Peligro Extremo

### 4. Sociedad, Crimen y Poder
`🪧` Discriminación y Temas Sociales · `♟️` Abuso de Poder e Intriga · `⚖️` Crimen Organizado y Mafias · `⛓️` Esclavitud y Cautiverio · `🤬` Lenguaje Explícito

### 5. Psicología y Vulnerabilidad
`🎭` Gaslighting y Manipulación · `🧒` Peligro o Daño a Menores · `🤰` Embarazo y Complicaciones · `🎰` Deudas, Estafas y Apuestas

### 6. Cuerpo, Sustancias y Entorno
`💊` Sustancias y Adicciones · `💉` Contenido Médico y Hospitalario · `🍽️` TCA, Inanición y Dismorfia · `🩸` Canibalismo y Antropofagia · `🐾` Daño a Animales

### Escala de intensidad
- 🟢 **Leve** — Menciones breves o escenas muy estilizadas.
- 🟡 **Moderado** — Presencia puntual sin excesivo detalle gráfico.
- 🟠 **Intenso** — Escenas frecuentes, emocionalmente duras o explícitas.
- 🔴 **Extremo** — Tema central, muy gráfico o potencialmente perturbador.

### Edades, color neón y sonidos vinculados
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
public/
└── la1-rtve-2026.png            # Logo oficial en PNG de La 1 de RTVE (época 2026)
src/
├── app/
│   ├── globals.css              # Liquid Glass, círculos neón + cristal, tintes y animaciones
│   ├── layout.tsx               # Layout raíz, metadatos y carga de fuente Quicksand
│   └── page.tsx                 # Página principal
├── components/
│   ├── AddMediaModal.tsx        # Modal para clasificar y guardar nuevas obras
│   ├── EmojiCatalogApp.tsx      # Vista principal, barra lateral responsive y filtros
│   ├── EmojiGlossary.tsx        # Glosario descentralizado en 6 bloques y escala
│   ├── LiquidGlassRatingBar.tsx # Barra Liquid Glass, Modo Personalizado, cambio de tono y modos TV/Streaming/Cine
│   ├── MediaCard.tsx            # Tarjeta de obra con insignias de emojis y salto de edad
│   └── MediaDetailModal.tsx     # Detalle completo, comparativa de tono y copia en emojis
├── data/
│   ├── emojiWarnings.ts         # 6 bloques, 29 categorías de emojis, formatos y severidades
│   └── mediaCatalog.ts          # Catálogo inicial de 36 obras entre cine, series y novelas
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
