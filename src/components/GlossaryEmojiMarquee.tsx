/**
 * @file GlossaryEmojiMarquee.tsx
 * @description Marquesina infinita de dos filas con los 15 emojis de advertencia de CareMoji
 * para la tarjeta de la sección Glosario, adaptada respetando la línea gráfica de la app.
 *
 * From Uiverse.io by barisdogansutcu - https://uiverse.io/barisdogansutcu/blue-badger-94
 * MIT License, Copyright (c) barisdogansutcu (Barış Doğan Sütçü)
 *
 * @copyright Copyright (c) 2026 carlosAI1. Distribuido bajo licencia MIT.
 */

import React from "react";
import { WARNING_CATEGORIES } from "@/data/warnings";

const ROW_1 = WARNING_CATEGORIES.slice(0, 8);
const ROW_2 = WARNING_CATEGORIES.slice(8);

export function GlossaryEmojiMarquee() {
  return (
    <div
      className="caremoji-marquee-content mt-5"
      aria-label={`Vista previa animada de los ${WARNING_CATEGORIES.length} emojis de advertencia`}
    >
      <div className="caremoji-marquee-tracks">
        <div className="caremoji-marquee-row caremoji-marquee-row-1">
          {[...ROW_1, ...ROW_1].map((cat, idx) => (
            <span
              key={`r1-${cat.id}-${idx}`}
              title={cat.label}
              aria-hidden={idx >= ROW_1.length ? true : undefined}
              className="caremoji-marquee-tile"
            >
              {cat.emoji}
            </span>
          ))}
        </div>

        <div className="caremoji-marquee-row caremoji-marquee-row-2">
          {[...ROW_2, ...ROW_2].map((cat, idx) => (
            <span
              key={`r2-${cat.id}-${idx}`}
              title={cat.label}
              aria-hidden={idx >= ROW_2.length ? true : undefined}
              className="caremoji-marquee-tile"
            >
              {cat.emoji}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
