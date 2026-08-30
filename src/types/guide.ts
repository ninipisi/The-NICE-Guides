import type { LocalizedText } from "./locale";
import type { DifficultyLevel, GameThemeKey } from "./game";

export type GuideCategory =
  "walkthrough" | "trophy-guide" | "collectibles" | "choices" | "characters" | "other";

export interface GuideChoiceBlock {
  /** Who is presented with the choice, e.g. a character name. */
  character: string;
  options: LocalizedText[];
}

export interface GuideStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  optional?: boolean;
  warning?: LocalizedText;
  /** When true, body is wrapped in a spoiler reveal by default. */
  isSpoiler?: boolean;
  /** Collectible/location notes, rendered as a bullet list. */
  collectibles?: LocalizedText[];
  /** Dialogue or action choices to make, rendered as labelled option chips. */
  choices?: GuideChoiceBlock[];
  /** Optional accompanying video recommendation (e.g. a YouTube link). */
  videoUrl?: string;
  videoLabel?: LocalizedText;
}

export interface GuideChapter {
  id: string;
  title: LocalizedText;
  steps: GuideStep[];
}

export interface GuideSource {
  label: string;
  url: string;
}

/** A downloadable file attached to a guide (e.g. a savegame). */
export interface GuideDownload {
  label: string;
  description?: LocalizedText;
  url: string;
  sizeLabel?: string;
}

/**
 * A guide belongs to exactly one game (see {@link Game.slug}) and is built
 * from chapters made of individual, checkable steps. Content fields are
 * bilingual so the same structured record renders in both site languages.
 */
export interface Guide {
  slug: string;
  gameSlug: string;
  gameTheme: GameThemeKey;
  title: LocalizedText;
  shortDescription: LocalizedText;
  category: GuideCategory;
  platforms: string[] | "all";
  difficulty: DifficultyLevel | null;
  estimatedDurationMinutes: number | null;
  prerequisites: LocalizedText[];
  tags: string[];
  chapters: GuideChapter[];
  sources: GuideSource[];
  /** Files readers can download for this guide (e.g. savegames). Optional section. */
  downloads: GuideDownload[];
  updatedAt: string;
  /** Marks example content that ships before real guides are written. */
  isDemo: boolean;
}

/** Flattened, checkable unit used by the local progress tracker. */
export interface FlatGuideStep {
  chapterId: string;
  stepId: string;
}
