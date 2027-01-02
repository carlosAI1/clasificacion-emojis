/**
 * @file catalog.ts
 * @description Capa de acceso directo a Neon Postgres (Drizzle ORM) sin respaldo local:
 * catálogo completo (`getCatalogWorks`), búsqueda ligera con advertencias principales
 * (`searchCatalogWorks`) y ficha individual (`getWorkById`), con medición de latencia real.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { asc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import type {
  ContentSegment,
  MediaType,
  MediaWork,
  WarningEntry,
} from "@/types/content";
import {
  getDb,
  segmentWarnings,
  works,
  workSegments,
  workWarnings,
} from "./index";

export interface CatalogQueryResult {
  works: MediaWork[];
  latencyMs: number;
}

export interface SearchWorkItem {
  id: string;
  title: string;
  mediaType: MediaType;
  year: number;
  ageGuidance: string;
  posterUrl?: string;
  warnings: Pick<WarningEntry, "warningId" | "intensity">[];
}

export interface SearchWorksResult {
  results: SearchWorkItem[];
  latencyMs: number;
}

/**
 * Busca obras directamente en Neon Postgres por título, autoría, estudio, género o año.
 * Si la consulta está vacía, devuelve las primeras `limit` obras destacadas.
 * Incluye las advertencias principales para mostrar una ficha simplificada en el buscador.
 */
export async function searchCatalogWorks(
  rawQuery: string,
  limit = 6
): Promise<SearchWorksResult> {
  const query = rawQuery.trim().slice(0, 120);
  const safeLimit = Math.min(20, Math.max(1, Math.floor(limit)));

  const startedAt = performance.now();
  const db = getDb();

  const baseSelect = {
    id: works.id,
    title: works.title,
    mediaType: works.mediaType,
    year: works.year,
    ageGuidance: works.ageGuidance,
    posterUrl: works.posterUrl,
  };

  let rows;
  if (!query) {
    rows = await db
      .select(baseSelect)
      .from(works)
      .orderBy(asc(works.sortOrder), asc(works.id))
      .limit(safeLimit);
  } else {
    const escaped = query.replace(/[\\%_]/g, "\\$&");
    const pattern = `%${escaped}%`;
    rows = await db
      .select(baseSelect)
      .from(works)
      .where(
        or(
          ilike(works.title, pattern),
          ilike(works.creator, pattern),
          ilike(works.studio, pattern),
          ilike(works.genre, pattern),
          sql`CAST(${works.year} AS TEXT) ILIKE ${pattern}`
        )
      )
      .orderBy(asc(works.sortOrder), asc(works.id))
      .limit(safeLimit);
  }

  const warningsByWork = new Map<
    string,
    Pick<WarningEntry, "warningId" | "intensity">[]
  >();

  if (rows.length > 0) {
    const ids = rows.map((r) => r.id);
    const warnRows = await db
      .select({
        workId: workWarnings.workId,
        warningId: workWarnings.warningId,
        intensity: workWarnings.intensity,
      })
      .from(workWarnings)
      .where(inArray(workWarnings.workId, ids))
      .orderBy(asc(workWarnings.sortOrder), asc(workWarnings.id));

    for (const w of warnRows) {
      const list = warningsByWork.get(w.workId) ?? [];
      list.push({ warningId: w.warningId, intensity: w.intensity });
      warningsByWork.set(w.workId, list);
    }
  }

  const latencyMs = Math.round((performance.now() - startedAt) * 10) / 10;
  console.info(
    `[CareMoji DB] /api/search "${query}" -> ${rows.length} resultados en ${latencyMs} ms`
  );

  return {
    results: rows.map((row) => ({
      id: row.id,
      title: row.title,
      mediaType: row.mediaType,
      year: row.year,
      ageGuidance: row.ageGuidance,
      ...(row.posterUrl ? { posterUrl: row.posterUrl } : {}),
      warnings: (warningsByWork.get(row.id) ?? [])
        .sort((a, b) => b.intensity - a.intensity)
        .slice(0, 4),
    })),
    latencyMs,
  };
}

/**
 * Consulta todas las obras directamente en Neon Postgres sin respaldo local
 * y registra el retardo real de la base de datos en milisegundos.
 */
export async function getCatalogWorksWithTiming(): Promise<CatalogQueryResult> {
  const startedAt = performance.now();
  const db = getDb();

  const [workRows, warningRows, segmentRows, segWarningRows] =
    await Promise.all([
      db.select().from(works).orderBy(asc(works.sortOrder), asc(works.id)),
      db
        .select()
        .from(workWarnings)
        .orderBy(asc(workWarnings.sortOrder), asc(workWarnings.id)),
      db
        .select()
        .from(workSegments)
        .orderBy(asc(workSegments.sortOrder), asc(workSegments.id)),
      db
        .select()
        .from(segmentWarnings)
        .orderBy(asc(segmentWarnings.sortOrder), asc(segmentWarnings.id)),
    ]);

  const warningsByWork = new Map<string, WarningEntry[]>();
  for (const row of warningRows) {
    const list = warningsByWork.get(row.workId) ?? [];
    list.push({
      warningId: row.warningId,
      intensity: row.intensity,
      ...(row.note ? { note: row.note } : {}),
    });
    warningsByWork.set(row.workId, list);
  }

  const warningsBySegment = new Map<string, WarningEntry[]>();
  for (const row of segWarningRows) {
    const list = warningsBySegment.get(row.segmentId) ?? [];
    list.push({
      warningId: row.warningId,
      intensity: row.intensity,
      ...(row.note ? { note: row.note } : {}),
    });
    warningsBySegment.set(row.segmentId, list);
  }

  const segmentsByWork = new Map<string, ContentSegment[]>();
  for (const seg of segmentRows) {
    const list = segmentsByWork.get(seg.workId) ?? [];
    list.push({
      id: seg.id,
      label: seg.label,
      ...(seg.subtitle ? { subtitle: seg.subtitle } : {}),
      ...(seg.ageGuidance ? { ageGuidance: seg.ageGuidance } : {}),
      warnings: warningsBySegment.get(seg.id) ?? [],
    });
    segmentsByWork.set(seg.workId, list);
  }

  const mappedWorks = workRows.map((row): MediaWork => {
    const segments = segmentsByWork.get(row.id);
    return {
      id: row.id,
      title: row.title,
      mediaType: row.mediaType,
      year: row.year,
      creator: row.creator,
      ...(row.studio ? { studio: row.studio } : {}),
      genre: row.genre,
      ageGuidance: row.ageGuidance,
      synopsis: row.synopsis,
      accentGradient: row.accentGradient,
      ...(row.posterUrl ? { posterUrl: row.posterUrl } : {}),
      ...(row.backdropUrl ? { backdropUrl: row.backdropUrl } : {}),
      ...(row.toneShiftNote ? { toneShiftNote: row.toneShiftNote } : {}),
      warnings: warningsByWork.get(row.id) ?? [],
      ...(segments && segments.length > 0 ? { segments } : {}),
    };
  });

  const latencyMs = Math.round((performance.now() - startedAt) * 10) / 10;
  console.info(
    `[CareMoji DB] Neon Postgres respondió ${mappedWorks.length} obras en ${latencyMs} ms`
  );

  return { works: mappedWorks, latencyMs };
}

/**
 * Devuelve todas las obras directamente desde Neon Postgres (sin respaldo local).
 */
export async function getCatalogWorks(): Promise<MediaWork[]> {
  const { works: mappedWorks } = await getCatalogWorksWithTiming();
  return mappedWorks;
}

/**
 * Obtiene una obra individual directamente desde Neon Postgres (sin respaldo local).
 */
export async function getWorkById(id: string): Promise<MediaWork | null> {
  const startedAt = performance.now();
  const db = getDb();

  const [row] = await db.select().from(works).where(eq(works.id, id)).limit(1);
  if (!row) {
    return null;
  }

  const [warningRows, segmentRows] = await Promise.all([
    db
      .select()
      .from(workWarnings)
      .where(eq(workWarnings.workId, id))
      .orderBy(asc(workWarnings.sortOrder), asc(workWarnings.id)),
    db
      .select()
      .from(workSegments)
      .where(eq(workSegments.workId, id))
      .orderBy(asc(workSegments.sortOrder), asc(workSegments.id)),
  ]);

  const segments: ContentSegment[] = [];
  for (const seg of segmentRows) {
    const segWarns = await db
      .select()
      .from(segmentWarnings)
      .where(eq(segmentWarnings.segmentId, seg.id))
      .orderBy(asc(segmentWarnings.sortOrder), asc(segmentWarnings.id));
    segments.push({
      id: seg.id,
      label: seg.label,
      ...(seg.subtitle ? { subtitle: seg.subtitle } : {}),
      ...(seg.ageGuidance ? { ageGuidance: seg.ageGuidance } : {}),
      warnings: segWarns.map((w) => ({
        warningId: w.warningId,
        intensity: w.intensity,
        ...(w.note ? { note: w.note } : {}),
      })),
    });
  }

  const latencyMs = Math.round((performance.now() - startedAt) * 10) / 10;
  console.info(
    `[CareMoji DB] Neon Postgres obra '${id}' consultada en ${latencyMs} ms`
  );

  return {
    id: row.id,
    title: row.title,
    mediaType: row.mediaType,
    year: row.year,
    creator: row.creator,
    ...(row.studio ? { studio: row.studio } : {}),
    genre: row.genre,
    ageGuidance: row.ageGuidance,
    synopsis: row.synopsis,
    accentGradient: row.accentGradient,
    ...(row.posterUrl ? { posterUrl: row.posterUrl } : {}),
    ...(row.backdropUrl ? { backdropUrl: row.backdropUrl } : {}),
    ...(row.toneShiftNote ? { toneShiftNote: row.toneShiftNote } : {}),
    warnings: warningRows.map((w) => ({
      warningId: w.warningId,
      intensity: w.intensity,
      ...(w.note ? { note: w.note } : {}),
    })),
    ...(segments.length > 0 ? { segments } : {}),
  };
}
