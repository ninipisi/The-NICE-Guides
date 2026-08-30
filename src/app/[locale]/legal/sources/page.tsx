import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t("sources.title") };
}

export default async function SourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-12">
      <h1 className="text-fg text-3xl font-bold">{t("sources.title")}</h1>
      <p className="text-fg-muted">{t("sources.body")}</p>
    </div>
  );
}
