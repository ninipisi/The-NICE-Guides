export type CompletionFilter = "any" | "not-started" | "in-progress" | "completed";

export interface GuideFilters {
  q: string;
  game: string;
  platform: string;
  category: string;
  difficulty: string;
  completion: CompletionFilter;
}

export const DEFAULT_FILTERS: GuideFilters = {
  q: "",
  game: "",
  platform: "",
  category: "",
  difficulty: "",
  completion: "any",
};

export function filtersFromSearchParams(params: URLSearchParams): GuideFilters {
  return {
    q: params.get("q") ?? "",
    game: params.get("game") ?? "",
    platform: params.get("platform") ?? "",
    category: params.get("category") ?? "",
    difficulty: params.get("difficulty") ?? "",
    completion: (params.get("completion") as CompletionFilter) || "any",
  };
}

export function filtersToSearchParams(filters: GuideFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.game) params.set("game", filters.game);
  if (filters.platform) params.set("platform", filters.platform);
  if (filters.category) params.set("category", filters.category);
  if (filters.difficulty) params.set("difficulty", filters.difficulty);
  if (filters.completion && filters.completion !== "any")
    params.set("completion", filters.completion);
  return params;
}
