import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { games, getGameBySlug } from "@/data/games";
import { guides } from "@/data/guides";
import { localize } from "@/lib/localize";
import { GameHero } from "@/components/games/GameHero";
import { TrailerEmbed } from "@/components/games/TrailerEmbed";
import { CharacterList } from "@/components/games/CharacterList";
import { RelationshipOverview } from "@/components/games/RelationshipOverview";
import { TrophyList } from "@/components/games/TrophyList";
import { ContentWarnings } from "@/components/games/ContentWarnings";
import { FactRow } from "@/components/games/FactRow";
import { GuidesExplorer } from "@/components/guides/GuidesExplorer";
import { KofiButton } from "@/components/kofi/KofiButton";
import type { Locale } from "@/types/locale";

// The [locale] layout already generates params per locale; a nested
// dynamic segment's generateStaticParams only needs to return its own
// param (slug) - including locale again here made Next/Turbopack fail to
// resolve this route at all.
export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};
  return {
    title: game.title,
    description: localize(game.tagline, locale as Locale),
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const t = await getTranslations("games");
  const tCommon = await getTranslations("common");
  const df = new Intl.DateTimeFormat(locale, { dateStyle: "long" });

  return (
    <div data-game={game.theme}>
      <GameHero game={game} />

      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10">
        <p className="text-fg max-w-3xl text-lg">{localize(game.synopsis, locale as Locale)}</p>

        <TrailerEmbed trailerId={game.trailerId} title={game.title} />

        <section
          aria-labelledby="facts-heading"
          className="border-border bg-bg-raised rounded-[var(--radius-lg)] border p-5"
        >
          <h2 id="facts-heading" className="sr-only">
            {t("pageTitle")}
          </h2>
          <dl>
            <FactRow
              label={t("fields.releaseDate")}
              value={game.releaseDate ? df.format(new Date(game.releaseDate)) : null}
            />
            <FactRow label={t("fields.platforms")} value={game.platforms?.join(", ") ?? null} />
            <FactRow label={t("fields.developer")} value={game.developer} />
            <FactRow label={t("fields.publisher")} value={game.publisher} />
            <FactRow
              label={t("fields.playtime")}
              value={game.playtime ? `${game.playtime.minHours}–${game.playtime.maxHours} h` : null}
            />
            <FactRow
              label={t("fields.difficulty")}
              value={
                game.suggestedDifficulty ? t(`difficultyLevels.${game.suggestedDifficulty}`) : null
              }
            />
            <FactRow
              label={t("fields.ageRating")}
              value={game.ageRating ? `${game.ageRating.system} ${game.ageRating.rating}` : null}
            />
          </dl>
        </section>

        <section aria-labelledby="characters-heading" className="flex flex-col gap-4">
          <h2 id="characters-heading" className="text-fg text-xl font-bold">
            {t("fields.characters")}
          </h2>
          <CharacterList characters={game.characters} />
        </section>

        {game.relationships.length > 0 ? (
          <section aria-labelledby="relationships-heading" className="flex flex-col gap-4">
            <h2 id="relationships-heading" className="text-fg text-xl font-bold">
              {t("fields.relationships")}
            </h2>
            <RelationshipOverview relationships={game.relationships} characters={game.characters} />
          </section>
        ) : null}

        <section aria-labelledby="trophies-heading" className="flex flex-col gap-4">
          <h2 id="trophies-heading" className="text-fg text-xl font-bold">
            {t("fields.trophies")}
          </h2>
          <TrophyList achievements={game.achievements} />
        </section>

        <ContentWarnings warnings={game.contentWarnings} />

        <section aria-labelledby="guides-heading" className="flex flex-col gap-4">
          <h2 id="guides-heading" className="text-fg text-xl font-bold">
            {t("fields.guides")}
          </h2>
          {guides.some((guide) => guide.gameSlug === game.slug) ? (
            <Suspense fallback={null}>
              <GuidesExplorer gameSlug={game.slug} />
            </Suspense>
          ) : (
            <p className="text-fg-muted border-border-strong rounded-[var(--radius-lg)] border border-dashed p-8 text-center italic">
              {tCommon("comingSoon")}
            </p>
          )}
        </section>

        <KofiButton className="self-center" />
      </div>
    </div>
  );
}
