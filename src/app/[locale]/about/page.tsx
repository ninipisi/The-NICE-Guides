import { getTranslations, setRequestLocale } from "next-intl/server";
import { KofiButton } from "@/components/kofi/KofiButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title"), description: t("intro") };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-12">
      <h1 className="text-fg text-3xl font-bold">{t("title")}</h1>
      <p className="text-fg-muted text-lg">{t("intro")}</p>
      <p className="text-fg-muted">{t("paragraph1")}</p>
      <p className="text-fg-muted">{t("paragraph2")}</p>
      <h2 className="text-fg mt-4 text-xl font-semibold">{t("contactTitle")}</h2>
      <p className="text-fg-muted">{t("contactBody")}</p>
      <KofiButton className="mt-4 self-start" />
    </div>
  );
}
