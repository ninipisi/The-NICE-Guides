import { getTranslations, setRequestLocale } from "next-intl/server";
import { GuestbookPageClient } from "./GuestbookPageClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guestbook" });
  return { title: t("pageTitle"), description: t("intro") };
}

export default async function GuestbookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GuestbookPageClient />;
}
