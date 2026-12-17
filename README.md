# SeñalEmoji / EmojiSignal / SignalÉmoji 🎬📺📖

Aplicación web en **Next.js (Turbopack)** para agrupar, explorar y filtrar advertencias de contenido de **cine, series y novelas** mediante **emojis descentralizados por bloques**, niveles de intensidad y una barra animada **Liquid Glass** con círculos de edad en color intenso y sonidos sintetizados por edad.

## ✨ Funcionalidades principales

- **Soporte multi-idioma (`🇪🇸 ES` · `🇬🇧 EN` · `🇫🇷 FR`)**: Traducción completa de la interfaz (`SeñalEmoji` / `EmojiSignal` / `SignalÉmoji`), bloques temáticos, las **29 categorías de emojis**, intensidades, sonidos y las **37 obras iniciales** (títulos, géneros, sinopsis, advertencias y etapas de cambio de tono), con persistencia en `localStorage`.
- **Barra animada Liquid Glass en una sola línea**:
  - Acabado óptico translúcido con reflejo especular superior y **círculos de edad en cristal de color intenso** con tipografía **Quicksand**.
  - Chips coloreados por intensidad (`🟢 Leve`, `🟡 Moderado`, `🟠 Intenso`, `🔴 Extremo`) que contraen suavemente sus nombres tras unos segundos dejando solo los iconos (al pasar el cursor se vuelve a ver el significado).
  - Si una obra o barra personalizada no tiene advertencias, muestra **únicamente el círculo de edad**.
- **Modos de visión en pantalla (`Ver pantalla`)**:
  - **📺 TV · La 1**: Barra ultracompacta arriba a la izquierda que se desvanece suavemente y deja un **círculo de edad miniatura fijo a la derecha del logo oficial PNG de La 1 de RTVE (2026)** en la esquina inferior derecha.
  - **▶️ Streaming**: Reproductor OTT (`4K HDR` y línea de tiempo) donde el aviso ultracompacto desaparece dejando la pantalla limpia.
- **Modo Personalizado con límites por edad**:
  - Cada franja de edad (`ERI`, `0`, `+7`, `+12`, `+16`, `+18`, `+21`) habilita únicamente los emojis y niveles de intensidad coherentes con esa calificación y dispara su propio timbre sintetizado con **Web Audio API**.
  - Permite cambiar la intensidad al clic sobre cada chip o añadir emojis y significados propios.
- **Cambio de tono por etapas**: Series como *Young Justice* (`+12 → +16`) y *Hora de Aventuras* (`+7 → +12`) incluyen selector de etapas, evolución en vivo y comparativa en el detalle.
- **Modo Seguro (Evitar) y obras propias**: Oculta obras con temáticas que prefieras evitar, añade tus propias obras en `localStorage` (incluso sin advertencias) y copia el resumen en emojis con un clic.
- **Optimizado para teléfonos, tablets y ordenadores**: `next dev --turbopack`, filtros desplegables en móvil, `content-visibility: auto`, contadores precalculados, `React.memo` y `backdrop-filter` adaptado a pantallas móviles.

## 🏷️ Clasificaciones por edad, color y sonidos

| Calificación | Color del círculo | Descripción | Intensidad máx. | Sonido vinculado |
| :---: | :--- | :--- | :---: | :--- |
| **ERI** | 🌸 Rosa | Especialmente recomendada para la infancia | 🟢 Leve | 🎀 *Caja musical* |
| **0 (TP)** | 🟢 Verde | Apto para todos los públicos | 🟢 Leve | ✨ *Arpa luminosa* |
| **+7** | 🔵 Azul | Mayores de 7 años | 🟢 Leve | 🪵 *Kalimba suave* |
| **+12** | 🟡 Amarillo | Mayores de 12 años | 🟡 Moderado | 🔔 *Campana cristal* |
| **+16** | 🟠 Naranja | Mayores de 16 años | 🟠 Intenso | ⚡ *Tensión moderna* |
| **+18** | 🔴 Rojo | Solo adultos | 🔴 Extremo | 🎬 *Sub-grave cine* |
| **+21** | 🟣 Violeta | Contenido extremo | 🔴 Extremo | 🌑 *Eco profundo* |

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
│   ├── globals.css              # Liquid Glass, círculos de cristal intenso y optimizaciones móvil
│   ├── layout.tsx               # Layout raíz, metadatos y carga de fuente Quicksand
│   └── page.tsx                 # Página principal con LocaleProvider
├── components/
│   ├── AddMediaModal.tsx        # Modal para clasificar y guardar nuevas obras
│   ├── EmojiCatalogApp.tsx      # Vista principal, selector de idioma y filtros
│   ├── EmojiGlossary.tsx        # Glosario descentralizado en 6 bloques
│   ├── LiquidGlassRatingBar.tsx # Barra Liquid Glass, Modo Personalizado, TV/Streaming y cambio de tono
│   ├── MediaCard.tsx            # Tarjeta memoizada con insignias y salto de edad
│   └── MediaDetailModal.tsx     # Detalle completo, comparativa de tono y copia en emojis
├── data/
│   ├── emojiWarnings.ts         # 6 bloques, 29 categorías y reglas por edad (ERI a +21)
│   ├── mediaCatalog.ts          # Catálogo inicial de 37 obras (cine, series y novelas)
│   └── mediaTranslations.ts     # Traducciones EN y FR de obras y categorías
├── lib/
│   ├── i18n.tsx                 # Contexto multi-idioma (ES/EN/FR)
│   └── soundEngine.ts           # Motor de síntesis Web Audio API vinculado a cada edad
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
