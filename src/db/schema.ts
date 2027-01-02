/**
 * @file schema.ts
 * @description Esquema relacional PostgreSQL (Neon + Drizzle ORM) para el catálogo de obras
 * de CareMoji: obras (`works`), advertencias por emoji (`work_warnings`), segmentos de
 * cambio de tono (`work_segments`) y advertencias por segmento (`segment_warnings`).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import type { IntensityLevel, MediaType, WarningId } from "@/types/content";

/**
 * Tabla principal de obras culturales (cine, series, novelas, manga y cómics).
 */
export const works = pgTable(
  "works",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    mediaType: text("media_type").$type<MediaType>().notNull(),
    year: integer("year").notNull(),
    creator: text("creator").notNull(),
    studio: text("studio"),
    genre: text("genre").notNull(),
    ageGuidance: text("age_guidance").notNull(),
    synopsis: text("synopsis").notNull(),
    accentGradient: text("accent_gradient").notNull(),
    posterUrl: text("poster_url"),
    backdropUrl: text("backdrop_url"),
    toneShiftNote: text("tone_shift_note"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("works_media_type_idx").on(table.mediaType),
    index("works_year_idx").on(table.year),
    index("works_sort_order_idx").on(table.sortOrder),
  ]
);

/**
 * Advertencias por emoji e intensidad (1..4) asociadas a cada obra.
 */
export const workWarnings = pgTable(
  "work_warnings",
  {
    id: serial("id").primaryKey(),
    workId: text("work_id")
      .notNull()
      .references(() => works.id, { onDelete: "cascade" }),
    warningId: text("warning_id").$type<WarningId>().notNull(),
    intensity: integer("intensity").$type<IntensityLevel>().notNull(),
    note: text("note"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [
    index("work_warnings_work_id_idx").on(table.workId),
    index("work_warnings_warning_id_idx").on(table.warningId),
  ]
);

/**
 * Etapas o temporadas para obras con cambio de tono (ej. Gravity Falls, Young Justice, Korra).
 */
export const workSegments = pgTable(
  "work_segments",
  {
    id: text("id").primaryKey(),
    workId: text("work_id")
      .notNull()
      .references(() => works.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    subtitle: text("subtitle"),
    ageGuidance: text("age_guidance"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [index("work_segments_work_id_idx").on(table.workId)]
);

/**
 * Advertencias por emoji específicas de cada etapa/segmento.
 */
export const segmentWarnings = pgTable(
  "segment_warnings",
  {
    id: serial("id").primaryKey(),
    segmentId: text("segment_id")
      .notNull()
      .references(() => workSegments.id, { onDelete: "cascade" }),
    warningId: text("warning_id").$type<WarningId>().notNull(),
    intensity: integer("intensity").$type<IntensityLevel>().notNull(),
    note: text("note"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [index("segment_warnings_segment_id_idx").on(table.segmentId)]
);

export type WorkRow = typeof works.$inferSelect;
export type NewWorkRow = typeof works.$inferInsert;
export type WorkWarningRow = typeof workWarnings.$inferSelect;
export type WorkSegmentRow = typeof workSegments.$inferSelect;
export type SegmentWarningRow = typeof segmentWarnings.$inferSelect;
