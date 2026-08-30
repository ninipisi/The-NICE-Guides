import { getTranslations, setRequestLocale } from "next-intl/server";
import { Callout } from "@/components/ui/Callout";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t("datenschutz.title") };
}

export default async function DatenschutzPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-12">
      <h1 className="text-fg text-3xl font-bold">{t("datenschutz.title")}</h1>
      <Callout variant="warning" title={t("datenschutz.title")}>
        {t("placeholderNotice")}
      </Callout>
      <p className="text-fg-muted">{t("datenschutz.body")}</p>
    </div>
  );
}
