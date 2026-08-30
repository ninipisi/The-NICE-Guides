"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GuestbookForm } from "@/components/guestbook/GuestbookForm";
import { GuestbookList } from "@/components/guestbook/GuestbookList";
import { KofiButton } from "@/components/kofi/KofiButton";

export function GuestbookPageClient() {
  const t = useTranslations("guestbook");
  const tList = useTranslations("guestbook.list");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-12">
      <div>
        <h1 className="text-fg text-3xl font-bold">{t("pageTitle")}</h1>
        <p className="text-fg-muted mt-2">{t("intro")}</p>
        <div className="mt-3 flex gap-4 text-sm">
          <Link href="/legal/guestbook-rules" className="text-brand underline">
            {t("rulesLink")}
          </Link>
          <Link href="/legal/datenschutz" className="text-brand underline">
            {t("privacyLink")}
          </Link>
        </div>
      </div>

      <GuestbookForm onSubmitted={() => setRefreshKey((key) => key + 1)} />

      <section aria-labelledby="guestbook-list-heading">
        <h2 id="guestbook-list-heading" className="text-fg mb-4 text-xl font-bold">
          {tList("title")}
        </h2>
        <GuestbookList refreshKey={refreshKey} />
      </section>

      <KofiButton className="self-center" />
    </div>
  );
}
