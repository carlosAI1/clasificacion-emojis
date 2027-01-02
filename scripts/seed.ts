/**
 * @file seed.ts
 * @description Script idempotente para poblar Neon Postgres con todas las obras,
 * advertencias por emoji y segmentos de cambio de tono de `INITIAL_CATALOG`.
 *
 * Uso:
 *   npm run db:push
 *   npm run db:seed
 *
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { eq, notInArray } from "drizzle-orm";
import { INITIAL_CATALOG } from "../src/data/catalog";
import {
  getDb,
  isDatabaseConfigured,
  segmentWarnings,
  works,
  workSegments,
  workWarnings,
} from "../src/db";

async function seed() {
  if (!isDatabaseConfigured()) {
    console.error(
      "Error: DATABASE_URL no está definida. Ejecuta primero:\n" +
        "  vercel install neon\n" +
        "  vercel env pull .env.local --yes"
    );
    process.exit(1);
  }

  const db = getDb();
  const catalogIds = INITIAL_CATALOG.map((w) => w.id);
  console.log(
    `Sincronizando ${INITIAL_CATALOG.length} obras en Neon Postgres...`
  );

  // Elimina obras que ya no están en INITIAL_CATALOG (cascade borra warnings y segments)
  if (catalogIds.length > 0) {
    const deleted = await db
      .delete(works)
      .where(notInArray(works.id, catalogIds))
      .returning({ id: works.id });
    if (deleted.length > 0) {
      console.log(
        `Eliminadas ${deleted.length} obras obsoletas: ${deleted.map((d) => d.id).join(", ")}`
      );
    }
  }

  for (let idx = 0; idx < INITIAL_CATALOG.length; idx++) {
    const work = INITIAL_CATALOG[idx];

    await db
      .insert(works)
      .values({
        id: work.id,
        title: work.title,
        mediaType: work.mediaType,
        year: work.year,
        creator: work.creator,
        studio: work.studio ?? null,
        genre: work.genre,
        ageGuidance: work.ageGuidance,
        synopsis: work.synopsis,
        accentGradient: work.accentGradient,
        posterUrl: work.posterUrl ?? null,
        backdropUrl: work.backdropUrl ?? null,
        toneShiftNote: work.toneShiftNote ?? null,
        sortOrder: idx,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: works.id,
        set: {
          title: work.title,
          mediaType: work.mediaType,
          year: work.year,
          creator: work.creator,
          studio: work.studio ?? null,
          genre: work.genre,
          ageGuidance: work.ageGuidance,
          synopsis: work.synopsis,
          accentGradient: work.accentGradient,
          posterUrl: work.posterUrl ?? null,
          backdropUrl: work.backdropUrl ?? null,
          toneShiftNote: work.toneShiftNote ?? null,
          sortOrder: idx,
          updatedAt: new Date(),
        },
      });

    // Reemplaza advertencias y segmentos de la obra para mantener el seed 100% idempotente
    await db.delete(workWarnings).where(eq(workWarnings.workId, work.id));
    await db.delete(workSegments).where(eq(workSegments.workId, work.id));

    if (work.warnings.length > 0) {
      await db.insert(workWarnings).values(
        work.warnings.map((w, wIdx) => ({
          workId: work.id,
          warningId: w.warningId,
          intensity: w.intensity,
          note: w.note ?? null,
          sortOrder: wIdx,
        }))
      );
    }

    if (work.segments && work.segments.length > 0) {
      for (let sIdx = 0; sIdx < work.segments.length; sIdx++) {
        const seg = work.segments[sIdx];
        await db.insert(workSegments).values({
          id: seg.id,
          workId: work.id,
          label: seg.label,
          subtitle: seg.subtitle ?? null,
          ageGuidance: seg.ageGuidance ?? null,
          sortOrder: sIdx,
        });

        if (seg.warnings.length > 0) {
          await db.insert(segmentWarnings).values(
            seg.warnings.map((sw, swIdx) => ({
              segmentId: seg.id,
              warningId: sw.warningId,
              intensity: sw.intensity,
              note: sw.note ?? null,
              sortOrder: swIdx,
            }))
          );
        }
      }
    }
  }

  console.log(`Seed completado: ${INITIAL_CATALOG.length} obras sincronizadas.`);
}

seed().catch((err) => {
  console.error("Error ejecutando seed en Neon Postgres:", err);
  process.exit(1);
});
