import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { localize } from "@/lib/localize";
import { getShortGameTitle } from "@/lib/gameTitle";
import type { Game } from "@/types/game";

export function GameCard({ game }: { game: Game }) {
  const t = useTranslations("games");
  const locale = useLocale();
  const displayTitle = getShortGameTitle(game.title);

  return (
    <Link
      href={`/games/${game.slug}`}
      data-game={game.theme}
      className="group block rounded-[var(--radius-lg)] focus-visible:outline-none"
    >
      <Card className="h-full overflow-hidden p-0 transition-transform group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-md)]">
        {game.coverImageUrl ? (
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={game.coverImageUrl}
              alt={t("coverPlaceholderAlt", { title: game.title })}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="p-5">
          <Badge variant="game" className="mb-2">
            {game.franchise === "dark-pictures" ? "The Dark Pictures Anthology" : "Standalone"}
          </Badge>
          <CardTitle>{displayTitle}</CardTitle>
          <CardDescription>{localize(game.tagline, locale)}</CardDescription>
        </div>
      </Card>
    </Link>
  );
}
