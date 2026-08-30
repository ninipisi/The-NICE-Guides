import type { LocalizedText } from "./locale";

export type DifficultyLevel = "casual" | "standard" | "challenging";

export type GameThemeKey =
  "until-dawn" | "man-of-medan" | "little-hope" | "house-of-ashes" | "devil-in-me" | "the-quarry";

export interface GameCharacter {
  id: string;
  name: string;
  role: LocalizedText;
  summary: LocalizedText;
  /** True when even the short summary reveals late-game information. */
  fateIsSpoiler?: boolean;
  /** Path to a rights-cleared portrait image, once one is supplied. */
  avatarUrl?: string | null;
}

export interface GameRelationship {
  id: string;
  /** Character ids (see {@link GameCharacter.id}) this relationship connects. */
  between: [string, string];
  summary: LocalizedText;
}

export interface AchievementInfo {
  /** e.g. "PlayStation (Trophies)", "Xbox / Steam (Achievements)" */
  platformLabel: string;
  totalCount: number | null;
  hasPlatinum: boolean | null;
  notes?: LocalizedText;
}

export interface ContentWarning {
  id: string;
  label: LocalizedText;
}

export interface AgeRating {
  /** Rating system, e.g. "USK", "PEGI", "ESRB". */
  system: string;
  rating: string;
}

/**
 * Structured, translatable data for one game's dedicated page.
 * Fields that hold verifiable facts (dates, platforms, ratings, trophy
 * counts, developer/publisher) are nullable on purpose: this project must
 * not invent facts, so unresolved fields render as clearly labelled
 * placeholders (see `FactPlaceholder`) until real data is filled in.
 */
export interface Game {
  slug: string;
  title: string;
  franchise: "dark-pictures" | "standalone";
  theme: GameThemeKey;
  tagline: LocalizedText;
  synopsis: LocalizedText;
  releaseDate: string | null;
  platforms: string[] | null;
  developer: string | null;
  publisher: string | null;
  playtime: { minHours: number; maxHours: number } | null;
  suggestedDifficulty: DifficultyLevel | null;
  ageRating: AgeRating | null;
  /** YouTube video id for an official, embeddable trailer. */
  trailerId: string | null;
  /**
   * Path to a rights-cleared cover/key art image under /public, supplied by
   * the site owner (see README "Medien- und Bildquellen"). Null until one
   * has been provided - components must render nothing (not a placeholder
   * box) in that case.
   */
  coverImageUrl: string | null;
  characters: GameCharacter[];
  relationships: GameRelationship[];
  achievements: AchievementInfo | null;
  contentWarnings: ContentWarning[];
}
