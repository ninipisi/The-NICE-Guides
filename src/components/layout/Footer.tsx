import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-border bg-bg-muted mt-16 border-t">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <h2 className="text-fg-muted mb-3 text-sm font-semibold tracking-wide uppercase">
            {t("navigationTitle")}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                {nav("home")}
              </Link>
            </li>
            <li>
              <Link href="/games" className="hover:underline">
                {nav("games")}
              </Link>
            </li>
            <li>
              <Link href="/guides" className="hover:underline">
                {nav("guides")}
              </Link>
            </li>
            <li>
              <Link href="/guestbook" className="hover:underline">
                {nav("guestbook")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline">
                {nav("about")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-fg-muted mb-3 text-sm font-semibold tracking-wide uppercase">
            {t("legalTitle")}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/legal/impressum" className="hover:underline">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/legal/datenschutz" className="hover:underline">
                Datenschutz / Privacy
              </Link>
            </li>
            <li>
              <Link href="/legal/guestbook-rules" className="hover:underline">
                Gästebuchregeln / Guestbook rules
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-fg-muted mb-3 text-sm font-semibold tracking-wide uppercase">
            {t("sourcesTitle")}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/legal/sources" className="hover:underline">
                Quellen & Bildnachweise
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-border text-fg-muted border-t px-4 py-6 text-center text-xs">
        <p>{t("copyright", { year })}</p>
        <p>{t("disclaimer")}</p>
      </div>
    </footer>
  );
}
