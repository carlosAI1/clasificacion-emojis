import { AgeBracket, normalizeAgeBracket } from "@/lib/soundEngine";
import { MediaType } from "@/types/content";

export type RatingSystem = "eu" | "us";

/** Formats a work's age rating string for EU/Spain or United States (MPA / TV Guidelines) */
export function formatAgeRating(
  ageRating: string,
  mediaType: MediaType | "custom",
  system: RatingSystem
): string {
  if (system === "eu") return ageRating;

  const digits = ageRating.replace(/\D/g, "");
  const num = digits ? parseInt(digits, 10) : 0;
  const bracket = normalizeAgeBracket(num);

  return getUsRatingByBracket(bracket, mediaType);
}

/** Short label that fits cleanly inside the neon-glass age circle */
export function getUsRatingByBracket(
  bracket: AgeBracket,
  mediaType: MediaType | "custom"
): string {
  if (mediaType === "serie") {
    switch (bracket) {
      case 0:
        return "TV-G";
      case 7:
        return "TV-Y7";
      case 12:
        return "TV-PG";
      case 14:
        return "TV-14";
      case 16:
      case 18:
      case 21:
        return "TV-MA";
    }
  }

  if (mediaType === "cine") {
    switch (bracket) {
      case 0:
        return "G";
      case 7:
        return "PG";
      case 12:
      case 14:
        return "PG-13";
      case 16:
      case 18:
        return "R";
      case 21:
        return "NC-17";
    }
  }

  // Novels & Custom mode unified US scale
  switch (bracket) {
    case 0:
      return "G";
    case 7:
      return "PG";
    case 12:
      return "PG-13";
    case 14:
      return "TV-14";
    case 16:
      return "R";
    case 18:
      return "TV-MA";
    case 21:
      return "NC-17";
  }
}
