export type Locale = "de" | "en";

/** Bilingual content field. Both languages must be maintained side by side. */
export type LocalizedText = Record<Locale, string>;
