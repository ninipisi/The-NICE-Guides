import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download, ExternalLink } from "lucide-react";
import { guides, getGuideBySlug } from "@/data/guides";
import { getGameBySlug } from "@/data/games";
import { localize } from "@/lib/localize";
import { Badge } from "@/components/ui/Badge";
import { GuideInteractive } from "@/components/guides/GuideInteractive";
import { KofiButton } from "@/components/kofi/KofiButton";
import type { Locale } from "@/types/locale";

// The [locale] layout already generates params per locale; a nested
// dynamic segment's generateStaticParams only needs to return its own
// param (slug) - including locale again here made Next/Turbopack fail to
// resolve this route at all.
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title[locale as Locale],
    description: guide.shortDescription[locale as Locale],
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const game = getGameBySlug(guide.gameSlug);

  const t = await getTranslations("guideDetail");
  const tGuides = await getTranslations("guides");
  const tGames = await getTranslations("games");
  const df = new Intl.DateTimeFormat(locale, { dateStyle: "long" });

  const totalSteps = guide.chapters.reduce((sum, chapter) => sum + chapter.steps.length, 0);

  return (
    <div data-game={guide.gameTheme}>
      <header className="border-border bg-game-accent-soft border-b">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-start">
          {game?.coverImageUrl ? (
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] sm:w-48">
              <Image
                src={game.coverImageUrl}
                alt={tGames("coverPlaceholderAlt", { title: game.title })}
                fill
                sizes="(min-width: 640px) 192px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-3">
            {guide.isDemo ? <Badge variant="warning">{t("demoBadge")}</Badge> : null}
            <h1 className="text-fg text-3xl font-bold sm:text-4xl">
              {localize(guide.title, locale as Locale)}
            </h1>
            <p className="text-fg-muted max-w-2xl">
              {localize(guide.shortDescription, locale as Locale)}
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="game">{tGuides(`categories.${guide.category}`)}</Badge>
              {guide.difficulty ? (
                <Badge variant="neutral">{tGames(`difficultyLevels.${guide.difficulty}`)}</Badge>
              ) : null}
              <Badge variant="neutral">
                {guide.platforms === "all" ? t("allPlatforms") : guide.platforms.join(", ")}
              </Badge>
              {guide.estimatedDurationMinutes ? (
                <Badge variant="neutral">
                  {t("estimatedDuration")}: {Math.round(guide.estimatedDurationMinutes / 60)}h
                </Badge>
              ) : null}
            </div>
            {game ? <p className="text-fg-muted text-sm">{game.title}</p> : null}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        {guide.prerequisites.length > 0 ? (
          <section
            aria-labelledby="prereq-heading"
            className="border-border bg-bg-raised border-l-game-accent! rounded-[var(--radius-md)] border border-l-4 p-4"
          >
            <h2 id="prereq-heading" className="text-fg mb-2 font-semibold">
              {t("prerequisitesTitle")}
            </h2>
            <ul className="text-fg-muted list-inside list-disc text-sm">
              {guide.prerequisites.map((prereq, index) => (
                <li key={index}>{localize(prereq, locale as Locale)}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <GuideInteractive
          guideSlug={guide.slug}
          chapters={guide.chapters}
          totalSteps={totalSteps}
        />

        {guide.downloads.length > 0 ? (
          <section aria-labelledby="downloads-heading">
            <h2 id="downloads-heading" className="text-fg mb-2 font-semibold">
              {t("downloadsTitle")}
            </h2>
            <ul className="flex flex-col gap-2">
              {guide.downloads.map((download) => (
                <li key={download.url}>
                  <a
                    href={download.url}
                    rel="noopener noreferrer"
                    className="border-border-strong bg-bg-raised hover:border-game-accent flex items-center gap-3 rounded-[var(--radius-md)] border p-3 text-sm"
                  >
                    <Download aria-hidden="true" className="text-game-accent h-5 w-5 shrink-0" />
                    <span className="flex-1">
                      <span className="text-fg font-medium">{download.label}</span>
                      {download.description ? (
                        <span className="text-fg-muted block text-xs">
                          {localize(download.description, locale as Locale)}
                        </span>
                      ) : null}
                    </span>
                    {download.sizeLabel ? (
                      <span className="text-fg-muted text-xs">{download.sizeLabel}</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {guide.sources.length > 0 ? (
          <section aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="text-fg mb-2 font-semibold">
              {t("sourcesTitle")}
            </h2>
            <ul className="flex flex-col gap-1 text-sm">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-game-accent inline-flex items-center gap-1 hover:underline"
                  >
                    {source.label}
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="text-fg-muted text-xs">
          {t("lastUpdated", { date: df.format(new Date(guide.updatedAt)) })}
        </p>

        <KofiButton className="self-center" />
      </div>
    </div>
  );
}
