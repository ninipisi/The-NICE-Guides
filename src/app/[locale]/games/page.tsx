import { getTranslations, setRequestLocale } from "next-intl/server";
import { games } from "@/data/games";
import { GameCard } from "@/components/games/GameCard";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "games" });
  return { title: t("pageTitle"), description: t("pageSubtitle") };
}

export default async function GamesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("games");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-fg text-3xl font-bold">{t("pageTitle")}</h1>
      <p className="text-fg-muted mt-2 max-w-2xl">{t("pageSubtitle")}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </div>
  );
}
