/**
 * @file drizzle.config.ts
 * @description Configuración de Drizzle Kit para generar y aplicar migraciones en Neon Postgres.
 * Ejecutar con `npm run db:push` o `npm run db:generate` (carga `.env.local` vía `dotenv-cli`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "",
  },
});
