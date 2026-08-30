import { useLocale, useTranslations } from "next-intl";
import { localize } from "@/lib/localize";
import type { GuideChapter } from "@/types/guide";

export function GuideTOC({ chapters }: { chapters: GuideChapter[] }) {
  const locale = useLocale();
  const t = useTranslations("guideDetail");

  return (
    <nav
      aria-label={t("tocTitle")}
      className="border-border bg-bg-raised border-t-game-accent! rounded-[var(--radius-lg)] border border-t-4 p-4"
    >
      <h2 className="text-fg-muted mb-2 text-sm font-semibold tracking-wide uppercase">
        {t("tocTitle")}
      </h2>
      <ol className="flex flex-col gap-1 text-sm">
        {chapters.map((chapter, index) => (
          <li key={chapter.id}>
            <a
              href={`#${chapter.id}`}
              className="text-fg hover:bg-game-accent-soft hover:text-game-accent block rounded-[var(--radius-sm)] px-2 py-1"
            >
              {t("chapterLabel", { number: index + 1 })} · {localize(chapter.title, locale)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
