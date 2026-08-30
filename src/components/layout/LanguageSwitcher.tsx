"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="border-border bg-bg-muted flex items-center gap-1 rounded-[var(--radius-full)] border p-1"
    >
      {routing.locales.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={locale === code}
          onClick={() => router.replace(pathname, { locale: code })}
          className={cn(
            "text-fg-muted rounded-[var(--radius-full)] px-2.5 py-1 text-xs font-semibold tracking-wide uppercase transition-colors",
            locale === code && "bg-bg-raised text-brand shadow-[var(--shadow-sm)]",
          )}
        >
          {code}
          <span className="sr-only"> - {code === "de" ? t("languageDe") : t("languageEn")}</span>
        </button>
      ))}
    </div>
  );
}
