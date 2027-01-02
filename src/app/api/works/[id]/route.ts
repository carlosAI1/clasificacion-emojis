/**
 * @file route.ts
 * @description Endpoint API `GET /api/works/[id]` que devuelve la ficha completa
 * de una obra desde Neon Postgres para abrir `WorkDetailModal` desde el buscador.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { NextRequest, NextResponse } from "next/server";
import { getWorkById } from "@/db/catalog";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || id.length > 100) {
    return NextResponse.json(
      { error: "ID de obra no válido" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const work = await getWorkById(id);
    if (!work) {
      return NextResponse.json(
        { error: "Obra no encontrada" },
        { status: 404, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { work },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(`[CareMoji API] Error en GET /api/works/${id}:`, error);
    return NextResponse.json(
      { error: "No se pudo cargar la obra desde Neon Postgres" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
