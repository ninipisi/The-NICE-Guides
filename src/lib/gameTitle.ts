const DARK_PICTURES_PREFIX = "The Dark Pictures Anthology: ";

/**
 * Drops the "The Dark Pictures Anthology: " prefix for contexts that already
 * show the franchise via a separate badge (games overview, game detail hero).
 */
export function getShortGameTitle(title: string): string {
  return title.startsWith(DARK_PICTURES_PREFIX) ? title.slice(DARK_PICTURES_PREFIX.length) : title;
}
