import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Clock, Gamepad2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { localize } from "@/lib/localize";
import type { Guide } from "@/types/guide";
import type { Game } from "@/types/game";

export function GuideCard({ guide, game }: { guide: Guide; game?: Game }) {
  const locale = useLocale();
  const tGuides = useTranslations("guides");
  const tGames = useTranslations("games");
  const tCommon = useTranslations("common");

  return (
    <Link
      href={`/guides/${guide.slug}`}
      data-game={guide.gameTheme}
      className="block rounded-[var(--radius-lg)]"
    >
      <Card className="h-full overflow-hidden p-0 hover:shadow-[var(--shadow-md)]">
        {game?.coverImageUrl ? (
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={game.coverImageUrl}
              alt={tGames("coverPlaceholderAlt", { title: game.title })}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {guide.isDemo ? <Badge variant="warning">{tCommon("demoLabel")}</Badge> : null}
            <Badge variant="game">{tGuides(`categories.${guide.category}`)}</Badge>
            {guide.difficulty ? (
              <Badge variant="neutral">{tGames(`difficultyLevels.${guide.difficulty}`)}</Badge>
            ) : null}
          </div>
          <CardTitle>{localize(guide.title, locale)}</CardTitle>
          <CardDescription>{localize(guide.shortDescription, locale)}</CardDescription>
          <div className="text-fg-muted mt-3 flex flex-wrap items-center gap-3 text-xs">
            {game ? (
              <span className="flex items-center gap-1">
                <Gamepad2 aria-hidden="true" className="h-3.5 w-3.5" />
                {game.title}
              </span>
            ) : null}
            {guide.estimatedDurationMinutes ? (
              <span className="flex items-center gap-1">
                <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                {Math.round(guide.estimatedDurationMinutes / 60)}h
              </span>
            ) : null}
          </div>
        </div>
      </Card>
    </Link>
  );
}
