import { useTranslations } from "next-intl";
import { LinkButton } from "@/components/ui/Button";

export default function LocaleNotFound() {
  const t = useTranslations("errors");

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-fg text-3xl font-bold">{t("notFoundTitle")}</h1>
      <p className="text-fg-muted">{t("notFoundBody")}</p>
      <LinkButton href="/">{t("backHome")}</LinkButton>
    </div>
  );
}
