import { describe, expect, it } from "vitest";
import { filterGuides } from "@/lib/search/filterGuides";
import { DEFAULT_FILTERS } from "@/lib/search/types";
import type { Guide } from "@/types/guide";
import type { Game } from "@/types/game";

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    slug: "demo-game",
    title: "Demo Game",
    franchise: "standalone",
    theme: "until-dawn",
    tagline: { de: "", en: "" },
    synopsis: { de: "", en: "" },
    releaseDate: null,
    platforms: null,
    developer: null,
    publisher: null,
    playtime: null,
    suggestedDifficulty: null,
    ageRating: null,
    trailerId: null,
    coverImageUrl: null,
    characters: [],
    relationships: [],
    achievements: null,
    contentWarnings: [],
    ...overrides,
  };
}

function makeGuide(overrides: Partial<Guide> = {}): Guide {
  return {
    slug: "demo-guide",
    gameSlug: "demo-game",
    gameTheme: "until-dawn",
    title: { de: "Titel", en: "Title" },
    shortDescription: { de: "Beschreibung", en: "Description" },
    category: "walkthrough",
    platforms: "all",
    difficulty: "standard",
    estimatedDurationMinutes: 60,
    prerequisites: [],
    tags: ["demo"],
    chapters: [
      {
        id: "c1",
        title: { de: "Kapitel 1", en: "Chapter 1" },
        steps: [
          { id: "s1", title: { de: "", en: "" }, body: { de: "", en: "" } },
          { id: "s2", title: { de: "", en: "" }, body: { de: "", en: "" } },
        ],
      },
    ],
    sources: [],
    downloads: [],
    updatedAt: "2026-01-01",
    isDemo: true,
    ...overrides,
  };
}

describe("filterGuides", () => {
  const games = [makeGame()];

  it("returns all guides when no filters are applied", () => {
    const guides = [makeGuide(), makeGuide({ slug: "other", gameSlug: "other-game" })];
    const result = filterGuides(guides, games, "en", DEFAULT_FILTERS);
    expect(result).toHaveLength(2);
  });

  it("filters by game slug", () => {
    const guides = [makeGuide(), makeGuide({ slug: "other", gameSlug: "other-game" })];
    const result = filterGuides(guides, games, "en", { ...DEFAULT_FILTERS, game: "demo-game" });
    expect(result.map((g) => g.slug)).toEqual(["demo-guide"]);
  });

  it("filters by category", () => {
    const guides = [
      makeGuide({ category: "walkthrough" }),
      makeGuide({ slug: "trophies", category: "trophy-guide" }),
    ];
    const result = filterGuides(guides, games, "en", {
      ...DEFAULT_FILTERS,
      category: "trophy-guide",
    });
    expect(result.map((g) => g.slug)).toEqual(["trophies"]);
  });

  it("matches the free-text query against title, description and tags", () => {
    const guides = [makeGuide({ title: { de: "Alle Trophäen", en: "All trophies" } })];
    const result = filterGuides(guides, games, "en", { ...DEFAULT_FILTERS, q: "trophies" });
    expect(result).toHaveLength(1);

    const noMatch = filterGuides(guides, games, "en", { ...DEFAULT_FILTERS, q: "nonexistent" });
    expect(noMatch).toHaveLength(0);
  });

  it("filters by completion status using the provided completion map", () => {
    const guides = [makeGuide({ slug: "a" }), makeGuide({ slug: "b" })];
    const completionByGuide = { a: 1, b: 0 };

    const completed = filterGuides(
      guides,
      games,
      "en",
      { ...DEFAULT_FILTERS, completion: "completed" },
      completionByGuide,
    );
    expect(completed.map((g) => g.slug)).toEqual(["a"]);

    const notStarted = filterGuides(
      guides,
      games,
      "en",
      { ...DEFAULT_FILTERS, completion: "not-started" },
      completionByGuide,
    );
    expect(notStarted.map((g) => g.slug)).toEqual(["b"]);
  });
});
