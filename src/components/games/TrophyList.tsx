import { useLocale, useTranslations } from "next-intl";
import { Trophy } from "lucide-react";
import { localize } from "@/lib/localize";
import { FactPlaceholder } from "./FactPlaceholder";
import type { AchievementInfo } from "@/types/game";

export function TrophyList({ achievements }: { achievements: AchievementInfo | null }) {
  const t = useTranslations("games");
  const tCommon = useTranslations("common");
  const locale = useLocale();

  if (!achievements) {
    return (
      <p className="text-fg-muted flex items-center gap-2 text-sm">
        <Trophy aria-hidden="true" className="h-5 w-5" />
        <FactPlaceholder />
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-fg flex items-center gap-2 font-medium">
        <Trophy aria-hidden="true" className="text-game-accent h-5 w-5" />
        {achievements.platformLabel}
        {": "}
        {achievements.totalCount != null ? (
          t("trophies.count", { count: achievements.totalCount })
        ) : (
          <FactPlaceholder />
        )}
      </p>
      {achievements.hasPlatinum != null && (
        <p className="text-fg-muted text-sm">
          {achievements.hasPlatinum ? t("trophies.platinum") : tCommon("no")}
        </p>
      )}
      {achievements.notes ? (
        <p className="text-fg-muted text-sm">{localize(achievements.notes, locale)}</p>
      ) : null}
    </div>
  );
}
