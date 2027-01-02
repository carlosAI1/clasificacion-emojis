/**
 * @file route.ts
 * @description Endpoint API `GET /api/search?q=...&limit=6` conectado directamente
 * a Neon Postgres (Drizzle ORM) para el buscador global `SiteSearch`.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { NextRequest, NextResponse } from "next/server";
import { searchCatalogWorks } from "@/db/catalog";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? "";
  const rawLimit = Number.parseInt(searchParams.get("limit") ?? "6", 10);
  const limit = Number.isNaN(rawLimit) ? 6 : rawLimit;

  try {
    const data = await searchCatalogWorks(q, limit);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[CareMoji API] Error en GET /api/search:", error);
    return NextResponse.json(
      { error: "No se pudo consultar Neon Postgres", results: [] },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
