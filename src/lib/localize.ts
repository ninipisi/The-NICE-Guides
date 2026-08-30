import type { Locale, LocalizedText } from "@/types/locale";

export function localize(text: LocalizedText, locale: string): string {
  return text[locale as Locale] ?? text.de;
}
