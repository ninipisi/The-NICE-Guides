import type { Guide } from "@/types/guide";
import type { Game } from "@/types/game";
import type { Locale } from "@/types/locale";
import type { GuideFilters } from "./types";

function countSteps(guide: Guide) {
  return guide.chapters.reduce((sum, chapter) => sum + chapter.steps.length, 0);
}

/**
 * Filters guides against the given criteria. `completionByGuide` maps a
 * guide slug to a 0-1 completion ratio, read from localStorage by the
 * caller (this function stays pure/testable and knows nothing about
 * storage).
 */
export function filterGuides(
  guides: Guide[],
  games: Game[],
  locale: Locale,
  filters: GuideFilters,
  completionByGuide: Record<string, number> = {},
): Guide[] {
  const gameBySlug = new Map(games.map((game) => [game.slug, game]));
  const query = filters.q.trim().toLowerCase();

  return guides.filter((guide) => {
    const game = gameBySlug.get(guide.gameSlug);

    if (filters.game && guide.gameSlug !== filters.game) return false;
    if (filters.category && guide.category !== filters.category) return false;
    if (filters.difficulty && guide.difficulty !== filters.difficulty) return false;
    if (
      filters.platform &&
      guide.platforms !== "all" &&
      !guide.platforms.includes(filters.platform)
    ) {
      return false;
    }

    if (filters.completion !== "any") {
      const ratio = completionByGuide[guide.slug] ?? 0;
      if (filters.completion === "not-started" && ratio > 0) return false;
      if (filters.completion === "in-progress" && (ratio <= 0 || ratio >= 1)) return false;
      if (filters.completion === "completed" && ratio < 1) return false;
    }

    if (query) {
      const haystack = [
        guide.title[locale],
        guide.shortDescription[locale],
        game?.title,
        guide.category,
        ...guide.tags,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function getCompletionMap(guides: Guide[], reader: (slug: string, total: number) => number) {
  const map: Record<string, number> = {};
  for (const guide of guides) {
    map[guide.slug] = reader(guide.slug, countSteps(guide));
  }
  return map;
}
