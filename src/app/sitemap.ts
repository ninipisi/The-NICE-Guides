import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { games } from "@/data/games";
import { guides } from "@/data/guides";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

function entry(path: string): MetadataRoute.Sitemap[number] {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
  );
  return {
    url: `${SITE_URL}/${routing.defaultLocale}${path}`,
    alternates: { languages },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/games", "/guides", "/guestbook", "/about"];
  const gamePaths = games.map((game) => `/games/${game.slug}`);
  const guidePaths = guides.map((guide) => `/guides/${guide.slug}`);

  return [...staticPaths, ...gamePaths, ...guidePaths].map(entry);
}
