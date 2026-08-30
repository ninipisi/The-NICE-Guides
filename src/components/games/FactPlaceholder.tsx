import { useTranslations } from "next-intl";
import { HelpCircle } from "lucide-react";

/** Renders a clearly marked placeholder for a fact that has not been filled in yet. */
export function FactPlaceholder() {
  const t = useTranslations("common");
  return (
    <span className="bg-bg-muted text-fg-muted inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-0.5 text-sm italic">
      <HelpCircle aria-hidden="true" className="h-3.5 w-3.5" />
      {t("placeholderLabel")}
    </span>
  );
}
