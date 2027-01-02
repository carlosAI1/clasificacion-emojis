# 🎨 Sistema de Diseño · CareMoji

Guía oficial de identidad visual, tipografía, color, arquitectura de layout, navegación táctil y líneas gráficas broadcast de **CareMoji**.

---

## 1. Identidad y logotipo

El emblema oficial de CareMoji combina un contenedor *squircle* oscuro (`rx="18"`) con un **anillo multicolor segmentado en 4 arcos redondeados** (correspondientes a los 4 niveles de intensidad) rodeando una burbuja de cristal con una expresión minimalista.

- **Componente React**: `src/components/BrandLogo.tsx` (`sm: 24px`, `md: 40px`, `lg: 52px`)
- **Favicon y assets**: `src/app/icon.svg`, `public/logo.svg`
- **Icono iOS / Safari**: `src/app/apple-icon.tsx` (`180×180` PNG)
- **Iconos Android / PWA**: `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png` y variantes adaptativas `maskable` (`192×192` y `512×512`)
- **Open Graph**: `src/app/opengraph-image.tsx` (`1200×630` PNG)
- **Manifiesto Web (PWA)**: `src/app/manifest.ts`

---

## 2. Sistema de color

### Superficies base (Modo oscuro y Modo claro)

| Rol | Modo oscuro (`html.dark`) | Modo claro (`html.light`) |
| :--- | :--- | :--- |
| Fondo de página | `#080a10` | `#eaf0f7` |
| Tarjetas y contenedores | `#0f131d` / `slate-950` | `#f8fafc` |
| Superficies secundarias / inputs | `slate-900/70` / `white/5` | `#e9eff6` / `rgba(15,23,42,0.055)` |
| Texto principal | `#f8fafc` | `#0f172a` |
| Texto secundario | `#94a3b8` | `#475569` |

> Las zonas cinematográficas (pósteres, Hero Acordeón, escenario del Simulador y cabecera del modal de detalle) usan `.keep-dark` para preservar siempre el contraste sobre imagen o vídeo.

### Escala de 4 intensidades y acento multicolor CareMoji

CareMoji sustituye el violeta genérico por su propio **espectro multicolor de 4 niveles**:

| Nivel | Nombre | Hex principal | Contraste en modo claro |
| :---: | :--- | :---: | :---: |
| **1** | Leve | `#10b981` (Esmeralda) | `#065f46` |
| **2** | Moderada | `#f59e0b` / `#facc15` (Ámbar) | `#92400e` |
| **3** | Intensa | `#f97316` (Naranja) | `#9a3412` |
| **4** | Extrema | `#f43f5e` (Carmesí) | `#9f1239` |

Utilidades CSS globales en `src/app/globals.css`:
- `.caremoji-accent-line`: filete multicolor ampliado de 6 tonos (esmeralda → ámbar → naranja → carmesí → **morado `#a855f7` → azul `#3b82f6`**) con halo suave (borde inferior de la cabecera y superior de menús/avisos).
- `.caremoji-accent-bg` y `.caremoji-accent-surface`: botones, chips y estados activos con **outline degradado multicolor de `1.5px`** (`padding-box` / `border-box`) sobre interior limpio adaptado a modo oscuro y claro.
- `.caremoji-work-modal`, `.caremoji-work-modal-inner` y `.caremoji-work-outline`: marco degradado de `1.5px`, halo ambiental y botones outlined en el **tono dinámico de cada obra** dentro del pop-up de detalle (`WorkDetailModal.tsx`).
- `.caremoji-accent-dot`: punto indicador multicolor (ej. búsqueda activa en móvil).
- `.caremoji-accent-text`: texto con degradado multicolor adaptado a ambos temas.

---

## 3. Tipografía

Todas las fuentes se cargan vía `next/font/google` en `src/app/layout.tsx` con una familia coherente de **sans-serif geométricas redondeadas**:

| Uso | Fuente | Pesos | Aplicación CSS |
| :--- | :--- | :--- | :--- |
| **Títulos** | **Quicksand** | `400, 500, 600, 700` | `h1`–`h6`, `.font-heading`, `.font-quicksand`, círculos de edad |
| **Párrafos y UI base** | **Nunito** | `400, 500, 600, 700` | `body`, `p`, `--font-sans`, `.font-nunito` |
| **Énfasis** | **Fredoka** | `400, 500, 600, 700` | `strong`, `b`, `em`, `mark`, `blockquote`, `.font-emphasis`, `.font-fredoka` |

---

## 4. Iconografía

Se utiliza **Phosphor Icons** (`@phosphor-icons/react/dist/ssr`) centralizado en `src/components/Icons.tsx` (compatible con Server y Client Components):
- **`weight="duotone"`**: iconos de navegación, temas y utilidades principales (`Home`, `LayoutGrid`, `SlidersHorizontal`, `BookOpen`, `Settings`, `Palette`, `ShieldCheck`, `Film`, `Calendar`, etc.).
- **`weight="bold"`**: flechas, controles direccionales, cierres y acciones rápidas (`Chevron*`, `Arrow*`, `Menu`, `Search`, `X`, `Check`, `Shuffle`, `Rotate*`).

---

## 5. Layout y Apple Human Interface Guidelines (HIG)

La estructura sigue las guías **Apple Human Interface Guidelines — Layout**:

- **Safe Areas**: `viewportFit: "cover"` en `src/app/layout.tsx` y respeto de `env(safe-area-inset-*)` en cabecera, menú lateral, modales, avisos y pie de página.
- **Márgenes de layout unificados (`.hig-container`)**:
  - Ancho máximo `1440px` centrado, aplicado de forma idéntica a `SiteHeader`, `HomeHub`, `CatalogExplorer`, `GlossaryView`, `SimulatorView` y `SiteFooter`.
  - Márgenes progresivos: `16px` (`< 640px`), `24px` (`sm`), `40px` (`lg`), `48px` (`xl`), combinados con `safe-area-inset-left/right`.
- **Áreas táctiles mínimas**: `44×44 pt` (`h-11 w-11` / `min-h-11`) en controles móviles de cabecera, menú lateral, cierres de modales y botones principales.
- **Jerarquía y agrupación**: ritmo vertical consistente (`py-6 sm:py-8 lg:py-10`, `space-y-8 sm:space-y-10`) y longitud de lectura controlada (`max-w-[58ch]`).

---

## 6. Navegación táctil y gestos

- **Base global (`globals.css`)**: `-webkit-tap-highlight-color: transparent`, `scroll-behavior: smooth` (respetando `prefers-reduced-motion`), `overscroll-behavior-x: none` y `.touch-scroll-x` para carriles horizontales.
- **Cabecera estilo streaming (`SiteHeader.tsx`)**:
  - **Escritorio (`lg+`)**: cristal translúcido (`backdrop-blur-xl`), 3 zonas (marca a la izquierda, navegación centrada `SiteNav` y buscador expansible + ajustes a la derecha).
  - **Móvil (`< lg`)**: fila compacta con disparador del menú lateral + marca a la izquierda y únicamente iconos de búsqueda y ajustes a la derecha.
- **Desplegable lateral (`MobileNavDrawer.tsx`)**: gestos táctiles 1:1 con aceleración GPU (`translate3d`) — deslizar desde el borde izquierdo (`≤ 28px`) para abrir y hacia la izquierda para cerrar con detección de velocidad e inercia.
- **Hero Acordeón (`HeroAccordion.tsx`)**: escaparate cinematográfico minimalista (solo título y año al desplegar, sin botón de ficha ni sinopsis ni burbujas), clicable completo, y swipe horizontal 1:1 en móvil con bloqueo de eje.
- **Pop-up de obra (`WorkDetailModal.tsx`)**: *bottom sheet* nativo en móvil con cierre arrastrando hacia abajo (seguimiento 1:1 del dedo, atenuación del fondo y cierre por distancia o *flick*), cabecera panorámica con encuadre superior del backdrop (`object-[center_20%]`) y marco/botones outlined con el tono de la obra.

---

## 7. Líneas gráficas del Simulador

### Liquid Glass (`LiquidGlassBar.tsx`)
Cápsula translúcida estilo cristal con burbujas `glossy`, círculo de edad español en Quicksand y aparición secuencial.

### Línea RTVE 2026 (`RtveGraphicBar.tsx` + `rtveChannels.ts`)
- Estética **2D plana** con burbujas `variant="flat"` (relleno interior oscurecido + contorno vivo del color de intensidad) y separadores blancos de alto contraste.
- **5 zonas semicirculares escalonadas** (`rounded-r-full`), 1 color sólido por zona, desde la izquierda más clara y amplia (**38%**) estrechándose y oscureciéndose hacia la derecha (**24% → 17% → 12% → 9%**).
- **Animación melódica**: expansión orgánica desde la izquierda (`960ms cubic-bezier(0.16, 1, 0.3, 1)`) en arpegio sincronizado con logo, edad y burbujas.
- **9 canales con gamas oficiales 2026**: La 1 (`#0172FF`), La 2 (`#01C6D7`), **La 2 Cat** (`#FF8061`), 24h (`#F21C00`), Teledeporte (`#FF6F00`), Clan (`#FF00FF`), RTVE Play (`#FF5100`), TVE Internacional (`#0172FF`) y Star TVE (`#00C54E`).

### Línea Atresmedia (`AtresmediaGraphicBar.tsx` + `atresmediaChannels.ts`)
- Estética **2D plana** con bloque corporativo lateral y corte diagonal geométrico mediante `clip-path: polygon(...)` (`.atresmedia-brand-cut`), cuerpo oscuro `#0b0e16`, burbujas `variant="flat"` y filete inferior sólido.
- Adaptada a **móviles, plegables e iPad Mini**: apilado limpio en `< 640px` y distribución flexible `min-w-0 flex-1` en `sm+` sin deformar el corte diagonal cuando las burbujas saltan a varias líneas.
- **7 canales**: Antena 3, laSexta, Neox, Nova, Mega, Atreseries y **atresplayer** (rojo `#E50914`).

---

## 8. Errores y avisos del navegador

- **Avisos en vivo (`BrowserNoticeMonitor.tsx`)**: notificaciones flotantes no intrusivas (`role="alert"` / `role="status"`) para pérdida/recuperación de red, errores JS no capturados, promesas rechazadas y bloqueo de `localStorage`.
- **Páginas de error dedicadas**: `src/app/error.tsx`, `src/app/global-error.tsx` y `src/app/not-found.tsx` alineadas con la línea visual multicolor.

---

Copyright © 2027 **carlosAI1**. Distribuido bajo licencia MIT.
