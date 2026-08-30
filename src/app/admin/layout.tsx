import Script from "next/script";
import { Baloo_2, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ThemeProvider, themeInitScript } from "@/components/layout/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { AdminHeader } from "@/components/admin/AdminHeader";
import "../globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export async function generateMetadata() {
  const t = await getTranslations({ locale: "de", namespace: "meta" });
  return {
    title: `${t("siteName")} Admin`,
    robots: { index: false, follow: false },
  };
}

/**
 * The admin area is intentionally outside the [locale] segment: it is an
 * internal tool for the site owner, not part of the public bilingual
 * experience, and always renders in German (see README "Adminbereich").
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const messages = await getMessages({ locale: "de" });

  return (
    <html
      lang="de"
      className={`${baloo.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-fg flex min-h-full flex-col">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <NextIntlClientProvider locale="de" messages={messages}>
          <ThemeProvider>
            <ToastProvider>
              <AdminHeader />
              <main className="flex-1">{children}</main>
            </ToastProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
