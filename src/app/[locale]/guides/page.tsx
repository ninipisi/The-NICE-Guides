import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GuidesExplorer } from "@/components/guides/GuidesExplorer";
import { KofiButton } from "@/components/kofi/KofiButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guides" });
  return { title: t("pageTitle"), description: t("pageSubtitle") };
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("guides");

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
      <div>
        <h1 className="text-fg text-3xl font-bold">{t("pageTitle")}</h1>
        <p className="text-fg-muted mt-2 max-w-2xl">{t("pageSubtitle")}</p>
      </div>
      <Suspense fallback={null}>
        <GuidesExplorer />
      </Suspense>
      <KofiButton className="self-center" />
    </div>
  );
}
