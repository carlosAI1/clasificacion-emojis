/**
 * @file catalog.ts
 * @description Capa de acceso directo a Neon Postgres (Drizzle ORM) sin respaldo local,
 * con medición de latencia real de consulta para verificar funcionamiento y retardo.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { asc, eq } from "drizzle-orm";
import type { ContentSegment, MediaWork, WarningEntry } from "@/types/content";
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
