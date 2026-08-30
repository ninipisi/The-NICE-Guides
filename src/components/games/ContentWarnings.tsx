import { useLocale, useTranslations } from "next-intl";
import { ShieldAlert } from "lucide-react";
import { localize } from "@/lib/localize";
import type { ContentWarning } from "@/types/game";

export function ContentWarnings({ warnings }: { warnings: ContentWarning[] }) {
  const t = useTranslations("games");
  const locale = useLocale();

  if (warnings.length === 0) return null;

  return (
    <details className="border-warning bg-warning-soft rounded-[var(--radius-md)] border p-4">
      <summary className="text-fg flex cursor-pointer list-none items-center gap-2 font-medium marker:content-none">
        <ShieldAlert aria-hidden="true" className="h-5 w-5 shrink-0" />
        {t("fields.contentWarnings")}
      </summary>
      <p className="text-fg-muted mt-2 text-sm">{t("contentWarningsIntro")}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {warnings.map((warning) => (
          <li
            key={warning.id}
            className="bg-bg-raised text-fg rounded-[var(--radius-full)] px-3 py-1 text-sm"
          >
            {localize(warning.label, locale)}
          </li>
        ))}
      </ul>
    </details>
  );
}
