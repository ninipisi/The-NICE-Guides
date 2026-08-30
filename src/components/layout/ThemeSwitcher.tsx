"use client";

import { useTranslations } from "next-intl";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { ThemePreference } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const OPTIONS: {
  value: ThemePreference;
  Icon: typeof Sun;
  labelKey: "themeLight" | "themeDark" | "themeSystem";
}[] = [
  { value: "light", Icon: Sun, labelKey: "themeLight" },
  { value: "dark", Icon: Moon, labelKey: "themeDark" },
  { value: "system", Icon: Monitor, labelKey: "themeSystem" },
];

export function ThemeSwitcher() {
  const t = useTranslations("nav");
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label={t("theme")}
      className="border-border bg-bg-muted flex items-center gap-1 rounded-[var(--radius-full)] border p-1"
    >
      {OPTIONS.map(({ value, Icon, labelKey }) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
          className={cn(
            "text-fg-muted flex h-8 w-8 items-center justify-center rounded-[var(--radius-full)] transition-colors",
            theme === value && "bg-bg-raised text-brand shadow-[var(--shadow-sm)]",
          )}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only">{t(labelKey)}</span>
        </button>
      ))}
    </div>
  );
}
