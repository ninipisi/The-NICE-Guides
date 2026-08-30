import { getTranslations, setRequestLocale } from "next-intl/server";
import { Callout } from "@/components/ui/Callout";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t("guestbookRules.title") };
}

export default async function GuestbookRulesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-12">
      <h1 className="text-fg text-3xl font-bold">{t("guestbookRules.title")}</h1>
      <Callout variant="warning" title={t("guestbookRules.title")}>
        {t("placeholderNotice")}
      </Callout>
      <p className="text-fg-muted">{t("guestbookRules.intro")}</p>
      <ul className="text-fg-muted list-inside list-disc space-y-1">
        <li>{t("guestbookRules.rule1")}</li>
        <li>{t("guestbookRules.rule2")}</li>
        <li>{t("guestbookRules.rule3")}</li>
        <li>{t("guestbookRules.rule4")}</li>
        <li>{t("guestbookRules.rule5")}</li>
      </ul>
    </div>
  );
}
