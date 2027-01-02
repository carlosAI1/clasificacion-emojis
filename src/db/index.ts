/**
 * @file index.ts
 * @description Cliente Neon Postgres + Drizzle ORM con inicialización diferida (lazy)
 * segura para tiempo de compilación (`next build`) sin envoltorios Proxy.
 * Compatible con variables aprovisionadas por Vercel Marketplace (`DATABASE_URL`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Resuelve la cadena de conexión de Neon Postgres desde el entorno.
 * Vercel Marketplace (Neon) inyecta `DATABASE_URL` (y opcionalmente `POSTGRES_URL`).
 */
export function getDatabaseUrl(): string | undefined {
  const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  return url && url.length > 0 ? url : undefined;
}

/**
 * Indica si existe una base de datos Neon configurada en el entorno actual.
 * Devuelve `false` durante la exportación estática de Capacitor (`CAPACITOR_BUILD=true`).
 */
export function isDatabaseConfigured(): boolean {
  if (process.env.CAPACITOR_BUILD === "true") return false;
  return Boolean(getDatabaseUrl());
}

function createDb() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error(
      "DATABASE_URL no está configurada. Ejecuta `vercel install neon` y `vercel env pull .env.local --yes`."
    );
  }
  const sql = neon(url);
  return drizzle(sql, { schema });
}

let _db: ReturnType<typeof createDb> | null = null;

/**
 * Devuelve la instancia singleton de Drizzle conectada a Neon Postgres.
 * Inicializada bajo demanda para evitar errores en `next build` cuando aún no hay env vars.
 */
export function getDb() {
  if (!_db) {
    _db = createDb();
  }
  return _db;
}

export * from "./schema";
