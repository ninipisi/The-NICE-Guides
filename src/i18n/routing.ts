import { defineRouting } from "next-intl/routing";

/**
 * Supported locales and defaults for the whole site.
 * German is the default/fallback locale (documented in the README).
 */
export const routing = defineRouting({
  locales: ["de", "en"],
  defaultLocale: "de",
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];
