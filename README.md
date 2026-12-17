# SeñalEmoji / EmojiSignal / SignalEmoji 🎬📺📖

Aplicación web en **Next.js (Turbopack)** para agrupar, explorar y filtrar advertencias de contenido de **cine, series y novelas** mediante **emojis descentralizados por bloques**, niveles de intensidad, **clasificación por edades de Europa (EU) y Estados Unidos (US)** y una barra animada **Liquid Glass** con sonidos sintetizados por edad.

## ✨ Funcionalidades principales

- **Soporte multi-idioma (`🇪🇸 ES` · `🇬🇧 EN` · `🇫🇷 FR`)**: Traducción completa de la interfaz, bloques temáticos, las **29 categorías de emojis**, intensidades y las **37 obras iniciales** (títulos, géneros, sinopsis, advertencias y etapas de cambio de tono), con persistencia en `localStorage`.
- **Doble sistema de clasificación (`🇪🇺 EU` · `🇺🇸 US`)**:
  - **Europa / España**: `0 (TP)`, `+7`, `+12`, `+14`, `+16`, `+18`, `+21`.
  - **Estados Unidos (MPA / TV Parental Guidelines)**: `G`, `PG`, `PG-13`, `R`, `NC-17` (cine) y `TV-G`, `TV-Y7`, `TV-PG`, `TV-14`, `TV-MA` (series).
- **Barra animada Liquid Glass en una sola línea**:
  - Acabado óptico translúcido con reflejo especular superior y círculos de edad **neón + cristal** en tipografía **Quicksand**.
  - Chips coloreados por intensidad (`🟢 Leve`, `🟡 Moderado`, `🟠 Intenso`, `🔴 Extremo`) que contraen suavemente sus nombres tras unos segundos dejando solo los iconos (al pasar el cursor se vuelve a ver el significado).
  - Si una obra o barra personalizada no tiene advertencias, muestra **únicamente el círculo de edad**.
- **Modos de visión en pantalla (`Ver pantalla`)**:
  - **📺 TV · La 1**: Barra ultracompacta arriba a la izquierda que se desvanece suavemente y deja un **círculo de edad miniatura fijo a la derecha del logo oficial PNG de La 1 de RTVE (2026)** en la esquina inferior derecha.
  - **▶️ Streaming**: Reproductor OTT (`4K HDR` y línea de tiempo) donde el aviso ultracompacto desaparece dejando la pantalla limpia.
- **Modo Personalizado con límites por edad**:
  - Cada franja de edad (`0` a `21`) habilita únicamente los emojis y niveles de intensidad coherentes con esa calificación y tiene su propio timbre sintetizado con **Web Audio API**.
  - Permite cambiar la intensidad al clic sobre cada chip o añadir emojis y significados propios.
- **Cambio de tono por etapas**: Series como *Young Justice* (`+12 → +16` / `TV-PG → TV-MA`) y *Hora de Aventuras* (`+7 → +12` / `TV-Y7 → TV-PG`) incluyen selector de etapas, evolución en vivo y comparativa en el detalle.
- **Modo Seguro (Evitar) y obras propias**: Oculta obras con temáticas que prefieras evitar, añade tus propias obras en `localStorage` (incluso sin advertencias) y copia el resumen en emojis con un clic.
- **Optimizado para teléfonos, tablets y ordenadores**: `next dev --turbopack`, filtros desplegables en móvil, `content-visibility: auto`, contadores precalculados, `React.memo` y `backdrop-filter` adaptado a pantallas móviles.

## 🏷️ Clasificaciones por edad (EU vs. US) y sonidos

| Edad (EU) | Cine (US · MPA) | Series (US · TV) | Intensidad máx. | Sonido vinculado |
| :---: | :---: | :---: | :---: | :--- |
| **0 (TP)** | `G` | `TV-G` | 🟢 Leve | ✨ *Arpa luminosa* |
| **+7** | `PG` | `TV-Y7` | 🟢 Leve | 🪵 *Kalimba suave* |
| **+12** | `PG-13` | `TV-PG` | 🟡 Moderado | 🔔 *Campana cristal* |
| **+14** | `PG-13` | `TV-14` | 🟡 Moderado | 🌊 *Pulso ámbar* |
| **+16** | `R` | `TV-MA` | 🟠 Intenso | ⚡ *Tensión moderna* |
| **+18** | `R` | `TV-MA` | 🔴 Extremo | 🎬 *Sub-grave cine* |
| **+21** | `NC-17` | `TV-MA` | 🔴 Extremo | 🌑 *Eco profundo* |

## 🧩 Bloques y categorías de emojis (29)

1. **Romance, Spicy y Emocional**: `🌶️` Spicy · `🔞` Sexual · `💔` Rel. tóxicas · `🌀` Salud mental · `🥀` Duelo
2. **Terror, Cultos y Oscuridad**: `😱` Terror · `👹` Sobrenatural · `🕯️` Sectas · `🕷️` Fobias · `⚡` Sensorial
3. **Violencia, Armas y Peligro**: `🔪` Violencia · `🔫` Armas · `⚔️` Guerra · `🌋` Desastres · `🚨` Accidentes
4. **Sociedad, Crimen y Poder**: `🪧` Social · `♟️` Poder · `⚖️` Crimen · `⛓️` Cautiverio · `🤬` Lenguaje
5. **Psicología y Vulnerabilidad**: `🎭` Manipulación · `🧒` Menores · `🤰` Embarazo · `🎰` Deudas
6. **Cuerpo, Sustancias y Entorno**: `💊` Sustancias · `💉` Médico · `🍽️` TCA/Cuerpo · `🩸` Canibalismo · `🐾` Animales

## 🛠️ Tecnologías

- [Next.js 15](https://nextjs.org/) (App Router + Turbopack)
- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- Web Audio API (síntesis de sonido en tiempo real)

## 📁 Estructura del proyecto

```text
public/
└── la1-rtve-2026.png            # Logo oficial en PNG de La 1 de RTVE (2026)
src/
├── app/
│   ├── globals.css              # Liquid Glass, círculos neón + cristal y optimizaciones móvil
│   ├── layout.tsx               # Layout raíz, metadatos y carga de fuente Quicksand
│   └── page.tsx                 # Página principal con LocaleProvider
├── components/
│   ├── AddMediaModal.tsx        # Modal para clasificar y guardar nuevas obras
│   ├── EmojiCatalogApp.tsx      # Vista principal, selectores idioma/región y filtros
│   ├── EmojiGlossary.tsx        # Glosario descentralizado en 6 bloques
│   ├── LiquidGlassRatingBar.tsx # Barra Liquid Glass, Modo Personalizado, TV/Streaming y cambio de tono
│   ├── MediaCard.tsx            # Tarjeta memoizada con insignias y calificaciones EU/US
│   └── MediaDetailModal.tsx     # Detalle completo, comparativa de tono y copia en emojis
├── data/
│   ├── emojiWarnings.ts         # 6 bloques, 29 categorías y reglas por edad
│   ├── mediaCatalog.ts          # Catálogo inicial de 37 obras (cine, series y novelas)
│   └── mediaTranslations.ts     # Traducciones EN y FR de obras y categorías
├── lib/
│   ├── i18n.tsx                 # Contexto multi-idioma (ES/EN/FR) y sistema EU/US
│   ├── ratingSystems.ts         # Conversión de edades EU ↔ US (MPA / TV Guidelines)
│   └── soundEngine.ts           # Motor de síntesis Web Audio API por edad
└── types/
    └── content.ts               # Tipos TypeScript
```

## 🚀 Instalación y ejecución

Requisitos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo con Turbopack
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
