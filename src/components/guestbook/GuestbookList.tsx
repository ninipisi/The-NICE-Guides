"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";
import { GuestbookEntryCard } from "./GuestbookEntryCard";
import { Button } from "@/components/ui/Button";
import type { GuestbookEntry } from "@/types/guestbook";

type PublicGuestbookEntry = Pick<
  GuestbookEntry,
  "id" | "display_name" | "subject" | "content_html" | "consent_name_public" | "created_at"
>;

const PAGE_SIZE = 10;

export function GuestbookList({ refreshKey }: { refreshKey: number }) {
  const t = useTranslations("guestbook.list");
  const [entries, setEntries] = useState<PublicGuestbookEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("loading");

  const loadPage = useCallback(async (offset: number, replace: boolean) => {
    setStatus("loading");
    try {
      const response = await fetch(`/api/guestbook?limit=${PAGE_SIZE}&offset=${offset}`);
      if (!response.ok) throw new Error("fetch_failed");
      const data: { entries: PublicGuestbookEntry[]; total: number } = await response.json();
      setEntries((current) => (replace ? data.entries : [...current, ...data.entries]));
      setTotal(data.total);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    // Initial/refresh data fetch from the API route - there is no server
    // component data source here since the list must re-fetch after a
    // client-side submission, so triggering it from an effect is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPage(0, true);
  }, [loadPage, refreshKey]);

  if (status === "loading" && entries.length === 0) {
    return (
      <p className="text-fg-muted flex items-center gap-2">
        <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
        {t("loading")}
      </p>
    );
  }

  if (status === "error" && entries.length === 0) {
    return <p className="text-danger">{t("error")}</p>;
  }

  if (entries.length === 0) {
    return (
      <div className="border-border-strong rounded-[var(--radius-lg)] border border-dashed p-8 text-center">
        <p className="text-fg font-semibold">{t("emptyTitle")}</p>
        <p className="text-fg-muted">{t("emptyBody")}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-fg-muted text-sm">{t("pendingNotice")}</p>
      {entries.map((entry) => (
        <GuestbookEntryCard key={entry.id} entry={entry} />
      ))}
      {entries.length < total ? (
        <Button
          variant="secondary"
          onClick={() => loadPage(entries.length, false)}
          disabled={status === "loading"}
          className="self-center"
        >
          {t("loadMore")}
        </Button>
      ) : null}
    </div>
  );
}
