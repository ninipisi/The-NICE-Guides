"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Search, X } from "lucide-react";
import { games } from "@/data/games";
import { guides } from "@/data/guides";
import { filterGuides, getCompletionMap } from "@/lib/search/filterGuides";
import { readGuideCompletion } from "@/lib/progress/useGuideProgress";
import {
  DEFAULT_FILTERS,
  filtersFromSearchParams,
  filtersToSearchParams,
} from "@/lib/search/types";
import type { CompletionFilter, GuideFilters } from "@/lib/search/types";
import { GuideCard } from "./GuideCard";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/types/locale";

const CATEGORIES = [
  "walkthrough",
  "trophy-guide",
  "collectibles",
  "choices",
  "characters",
  "other",
] as const;
const DIFFICULTIES = ["casual", "standard", "challenging"] as const;
const PLATFORMS = ["PlayStation", "Xbox", "PC", "Nintendo Switch"];

interface GuidesExplorerProps {
  /** Restrict the explorer to a single game's guides (used on the game detail page). */
  gameSlug?: string;
}

export function GuidesExplorer({ gameSlug }: GuidesExplorerProps) {
  const t = useTranslations("search");
  const tGuides = useTranslations("guides");
  const tDifficulty = useTranslations("games");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => filtersFromSearchParams(searchParams), [searchParams]);
  const [completionByGuide, setCompletionByGuide] = useState<Record<string, number>>({});

  useEffect(() => {
    // Completion ratios live in localStorage, only readable client-side
    // after mount (hydration-safe pattern, see useGuideProgress).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompletionByGuide(getCompletionMap(guides, readGuideCompletion));
  }, []);

  function updateFilters(patch: Partial<GuideFilters>) {
    const next = { ...filters, ...patch };
    const params = filtersToSearchParams(next);
    router.replace(params.size ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  }

  const scopedGuides = gameSlug ? guides.filter((g) => g.gameSlug === gameSlug) : guides;
  const results = filterGuides(scopedGuides, games, locale, filters, completionByGuide);
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="flex flex-col gap-6">
      <div className="border-border bg-bg-raised flex flex-col gap-4 rounded-[var(--radius-lg)] border p-4">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="text-fg-muted pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2"
          />
          <label htmlFor="guide-search" className="sr-only">
            {t("label")}
          </label>
          <input
            id="guide-search"
            type="search"
            value={filters.q}
            onChange={(event) => updateFilters({ q: event.target.value })}
            placeholder={t("placeholder")}
            className="border-border-strong bg-bg-raised text-fg placeholder:text-fg-muted h-11 w-full rounded-[var(--radius-md)] border pr-3 pl-10"
          />
        </div>

        <fieldset className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <legend className="sr-only">{t("filtersTitle")}</legend>

          {!gameSlug && (
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-fg-muted font-medium">{t("gameLabel")}</span>
              <select
                value={filters.game}
                onChange={(event) => updateFilters({ game: event.target.value })}
                className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
              >
                <option value="">{t("allGames")}</option>
                {games.map((game) => (
                  <option key={game.slug} value={game.slug}>
                    {game.title}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fg-muted font-medium">{t("guideTypeLabel")}</span>
            <select
              value={filters.category}
              onChange={(event) => updateFilters({ category: event.target.value })}
              className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
            >
              <option value="">{t("anyOption")}</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {tGuides(`categories.${category}`)}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fg-muted font-medium">{t("platformLabel")}</span>
            <select
              value={filters.platform}
              onChange={(event) => updateFilters({ platform: event.target.value })}
              className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
            >
              <option value="">{t("anyOption")}</option>
              {PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fg-muted font-medium">{t("difficultyLabel")}</span>
            <select
              value={filters.difficulty}
              onChange={(event) => updateFilters({ difficulty: event.target.value })}
              className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
            >
              <option value="">{t("anyOption")}</option>
              {DIFFICULTIES.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {tDifficulty(`difficultyLevels.${difficulty}`)}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fg-muted font-medium">{t("completionLabel")}</span>
            <select
              value={filters.completion}
              onChange={(event) =>
                updateFilters({ completion: event.target.value as CompletionFilter })
              }
              className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
            >
              <option value="any">{t("completionAny")}</option>
              <option value="not-started">{t("completionNotStarted")}</option>
              <option value="in-progress">{t("completionInProgress")}</option>
              <option value="completed">{t("completionCompleted")}</option>
            </select>
          </label>
        </fieldset>

        {isFiltered ? (
          <Button
            variant="ghost"
            size="sm"
            className="self-start"
            onClick={() => router.replace(pathname, { scroll: false })}
          >
            <X aria-hidden="true" className="h-4 w-4" />
            {t("resetAll")}
          </Button>
        ) : null}
      </div>

      <p role="status" className="text-fg-muted text-sm">
        {t("resultsCount", { count: results.length })}
      </p>

      {results.length === 0 ? (
        <div className="border-border-strong rounded-[var(--radius-lg)] border border-dashed p-8 text-center">
          <p className="text-fg font-semibold">{t("noResultsTitle")}</p>
          <p className="text-fg-muted text-sm">{t("noResultsBody")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((guide) => (
            <GuideCard
              key={guide.slug}
              guide={guide}
              game={games.find((g) => g.slug === guide.gameSlug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
