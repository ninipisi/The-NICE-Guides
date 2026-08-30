import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { games } from "@/data/games";
import { guides } from "@/data/guides";
import { GameCard } from "@/components/games/GameCard";
import { GuideCard } from "@/components/guides/GuideCard";
import { HomeSearchForm } from "@/components/guides/HomeSearchForm";
import { KofiButton } from "@/components/kofi/KofiButton";
import { LinkButton } from "@/components/ui/Button";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("siteName"), description: t("defaultDescription") };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <div className="flex flex-col gap-20 pb-20">
      <section className="border-border bg-hero border-b">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-12 text-center sm:py-16">
          <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#e4a0ab] uppercase">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {t("hero.eyebrow")}
          </p>
          <h1 className="text-4xl font-bold text-[#feefdb] sm:text-5xl">{t("hero.title")}</h1>
          <p className="max-w-2xl text-lg text-[#cdc3e6]">{t("hero.subtitle")}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <LinkButton href="/games" size="lg">
              {t("hero.ctaPrimary")}
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </LinkButton>
            <LinkButton href="/guestbook" variant="secondary" size="lg">
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              {t("hero.ctaSecondary")}
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("gamesSection.title")}</h2>
          <p className="text-fg-muted mt-2">{t("gamesSection.subtitle")}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 text-center">
        <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("searchSection.title")}</h2>
        <p className="text-fg-muted mt-2 mb-6">{t("searchSection.subtitle")}</p>
        <HomeSearchForm />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("guidesSection.title")}</h2>
          <p className="text-fg-muted mt-2">{t("guidesSection.subtitle")}</p>
        </div>
        {guides.length === 0 ? (
          <div className="border-border-strong rounded-[var(--radius-lg)] border border-dashed p-10 text-center">
            <p className="text-fg font-semibold">{t("guidesSection.emptyTitle")}</p>
            <p className="text-fg-muted">{t("guidesSection.emptyBody")}</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.slice(0, 3).map((guide) => (
              <GuideCard
                key={guide.slug}
                guide={guide}
                game={games.find((g) => g.slug === guide.gameSlug)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 text-center">
        <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("progressSection.title")}</h2>
        <p className="text-fg-muted mt-2">{t("progressSection.body")}</p>
      </section>

      <section className="border-border bg-bg-muted mx-auto w-full max-w-3xl rounded-[var(--radius-lg)] border px-4 py-10 text-center">
        <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("kofiSection.title")}</h2>
        <p className="text-fg-muted mx-auto mt-2 mb-6 max-w-xl">{t("kofiSection.body")}</p>
        <KofiButton className="mx-auto" />
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 text-center">
        <h2 className="text-fg text-2xl font-bold sm:text-3xl">{t("guestbookSection.title")}</h2>
        <p className="text-fg-muted mx-auto mt-2 mb-6 max-w-xl">{t("guestbookSection.body")}</p>
        <LinkButton href="/guestbook" variant="secondary" size="lg">
          <MessageCircle aria-hidden="true" className="h-5 w-5" />
          {t("guestbookSection.cta")}
        </LinkButton>
      </section>
    </div>
  );
}
