# Política de Seguridad · CareMoji

## Versiones soportadas

Las siguientes versiones de **CareMoji** reciben actualmente actualizaciones de seguridad y correcciones de vulnerabilidades:

| Versión | Soportada |
| :---: | :---: |
| `2.x` (`>= 2.0`) | ✅ Sí |
| `< 2.0` | ❌ No |

---

## Cómo informar de una vulnerabilidad

Si descubres una vulnerabilidad de seguridad en este proyecto, te agradecemos que la notifiques de forma responsable para poder investigarla y corregirla antes de su divulgación pública.

1. **No abras un issue público** para vulnerabilidades sensibles o explotables.
2. Utiliza preferentemente **GitHub Security Advisories** (*Security → Advisories → Report a vulnerability*) en el repositorio oficial del proyecto.
3. Si no es posible usar Security Advisories, contacta de forma privada con el mantenedor (`carlosAI1`) indicando:
   - Descripción clara de la vulnerabilidad y su impacto potencial.
   - Pasos reproducibles o prueba de concepto (PoC).
   - Versión o commit afectado y entorno (navegador, Node.js, sistema operativo).
   - Sugerencia de mitigación, si dispones de ella.

### Tiempos estimados de respuesta

- **Acuse de recibo:** en un plazo máximo de **72 horas**.
- **Evaluación inicial:** en un plazo de **7 días naturales**.
- **Resolución y publicación del parche:** según la gravedad (crítica/alta con prioridad inmediata).

---

## Alcance y modelo de seguridad

CareMoji v2.0 es una aplicación web construida con **Next.js 16**, **React 19**, **TypeScript** y **Neon Postgres (Drizzle ORM)** aprovisionado mediante **Vercel Storage / Marketplace**:

- **Base de datos Neon Postgres solo en servidor (`src/db/`):** todas las consultas a PostgreSQL se ejecutan exclusivamente en Server Components / entorno servidor usando `@neondatabase/serverless` sobre TLS (`sslmode=require`) y consultas parametrizadas de **Drizzle ORM** (prevención nativa contra inyección SQL). Las credenciales (`DATABASE_URL`) residen únicamente en variables de entorno del servidor (`.env.local` excluido de Git y secretos de Vercel) y nunca se exponen al cliente.
- **Sin autenticación ni datos personales:** no se recopilan contraseñas, perfiles de usuario, contenido generado por terceros ni información financiera.
- **Almacenamiento local mínimo (`localStorage`):** únicamente se guardan las preferencias de interfaz (**Modo seguro** en `caremoji_safe_mode_v1` y tema **Claro / Oscuro** en `caremoji_theme_v1`) de forma local en el navegador; nunca se envían a servidores externos. Si el navegador bloquea el almacenamiento local, `BrowserNoticeMonitor` lo informa de forma transparente sin interrumpir la navegación.
- **Monitorización local de errores y conectividad (`BrowserNoticeMonitor`):** los eventos del navegador (`offline`, `online`, `error`, `unhandledrejection`) se gestionan exclusivamente en el cliente para mostrar avisos al usuario y permitir la recuperación, sin exfiltrar trazas ni datos de sesión a servicios externos.
- **Telemetría agregada y sin cookies:** `@vercel/analytics/next` y `@vercel/speed-insights/next` (montados una sola vez en `src/app/layout.tsx`) recogen métricas agregadas de tráfico y rendimiento (*Core Web Vitals*) sin seguimiento personal ni cookies de terceros.
- **Síntesis de audio cinematográfico en cliente:** los avisos sonoros del simulador (`src/lib/ageSounds.ts`) se generan localmente con Web Audio API, sin descargar recursos multimedia externos ni solicitar permisos de micrófono.
- **Cabeceras y renderizado seguro:** `next.config.ts` desactiva `poweredByHeader`. Todo el contenido dinámico se renderiza mediante JSX de React. Los únicos usos de `dangerouslySetInnerHTML` se encuentran en `src/app/layout.tsx` para:
  1. Un script estático sin entrada de usuario que aplica el tema guardado (`caremoji_theme_v1`) antes del primer pintado.
  2. La inyección estática de datos estructurados JSON-LD (`WebSite` / `SearchAction`) serializados desde constantes del proyecto (`src/lib/site.ts`).
- **Dependencias:** el árbol de dependencias se mantiene acotado (`next`, `react`, `@neondatabase/serverless`, `drizzle-orm`, `@phosphor-icons/react`, `@capacitor/*`, `@vercel/analytics`, `@vercel/speed-insights`) y se audita periódicamente con `npm audit`.

### Fuera de alcance

- Problemas exclusivos de navegadores obsoletos o extensiones de terceros instaladas por el usuario.
- Manipulación local del propio `localStorage` por parte del usuario en su dispositivo (Self-XSS / edición local).
- Informes automatizados sin prueba de impacto real.

---

## Buenas prácticas para colaboradores

- Mantén actualizadas las dependencias (`npm audit`) antes de enviar cambios.
- Evita introducir APIs inseguras (`eval`, `dangerouslySetInnerHTML` con datos no confiables, ejecución dinámica de scripts).
- Valida y sanea cualquier entrada proveniente de parámetros URL (`?q=`, `?formato=`, `?emoji=`, etc.) o almacenamiento local antes de procesarla.

---

Copyright © 2027 **carlosAI1**. Distribuido bajo licencia MIT.
