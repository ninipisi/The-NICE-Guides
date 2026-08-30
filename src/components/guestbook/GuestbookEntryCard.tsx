"use client";

import { useLocale, useTranslations } from "next-intl";
import { Flag } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import type { GuestbookEntry } from "@/types/guestbook";

type PublicGuestbookEntry = Pick<
  GuestbookEntry,
  "id" | "display_name" | "subject" | "content_html" | "consent_name_public" | "created_at"
>;

export function GuestbookEntryCard({ entry }: { entry: PublicGuestbookEntry }) {
  const t = useTranslations("guestbook");
  const locale = useLocale();
  const { showToast } = useToast();
  const df = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });

  const displayName = entry.consent_name_public ? entry.display_name : t("list.anonymousLabel");

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-fg font-semibold">{displayName}</p>
        <p className="text-fg-muted text-xs">
          {t("list.postedOn", { date: df.format(new Date(entry.created_at)) })}
        </p>
      </div>
      {entry.subject ? <p className="text-fg mb-1 font-medium">{entry.subject}</p> : null}
      {/*
        Safe: content_html is produced by the server-side DOMPurify allowlist
        (see src/lib/sanitize/richText.ts) before it is ever stored, and this
        component only ever renders already-approved entries.
      */}
      <div
        className="text-fg [&_a]:text-brand text-sm [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p:not(:last-child)]:mb-2 [&_ul]:list-disc [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: entry.content_html }}
      />
      <button
        type="button"
        onClick={() => showToast(t("report.label"), "success")}
        className="text-fg-muted hover:text-fg mt-3 flex items-center gap-1 text-xs"
      >
        <Flag aria-hidden="true" className="h-3.5 w-3.5" />
        {t("report.button")}
      </button>
    </Card>
  );
}
