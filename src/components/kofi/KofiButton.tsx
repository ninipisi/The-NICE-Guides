import { useTranslations } from "next-intl";
import { Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

const KOFI_URL = process.env.NEXT_PUBLIC_KOFI_URL || "KO_FI_URL_PLACEHOLDER";

interface KofiButtonProps {
  className?: string;
  compact?: boolean;
}

/** Reusable Ko-fi call-to-action. Reads the URL from NEXT_PUBLIC_KOFI_URL. */
export function KofiButton({ className, compact }: KofiButtonProps) {
  const t = useTranslations("kofi");

  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("ariaLabel")}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-full)] bg-[#FF5E5B] px-4 font-semibold text-white shadow-[var(--shadow-sm)] transition-opacity hover:opacity-90",
        compact ? "text-sm" : "text-base",
        className,
      )}
    >
      <Coffee aria-hidden="true" className="h-5 w-5" />
      {t("supportLabel")}
    </a>
  );
}
