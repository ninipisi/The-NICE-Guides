import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { localize } from "@/lib/localize";
import { getShortGameTitle } from "@/lib/gameTitle";
import { Badge } from "@/components/ui/Badge";
import type { Game } from "@/types/game";

export function GameHero({ game }: { game: Game }) {
  const t = useTranslations("games");
  const locale = useLocale();
  const displayTitle = getShortGameTitle(game.title);

  return (
    <div className="border-border bg-game-accent-soft border-b">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center">
        {game.coverImageUrl ? (
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] sm:w-72">
            <Image
              src={game.coverImageUrl}
              alt={t("coverPlaceholderAlt", { title: game.title })}
              fill
              sizes="(min-width: 640px) 288px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        ) : null}
        <div>
          <Badge variant="game" className="mb-3">
            {game.franchise === "dark-pictures" ? "The Dark Pictures Anthology" : "Standalone"}
          </Badge>
          <h1 className="text-fg text-3xl font-bold sm:text-4xl">{displayTitle}</h1>
          <p className="text-fg-muted mt-2 max-w-xl">{localize(game.tagline, locale)}</p>
        </div>
      </div>
    </div>
  );
}
