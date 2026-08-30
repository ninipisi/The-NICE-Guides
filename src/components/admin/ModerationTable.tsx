"use client";

import { useMemo, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Check, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { approveEntry, rejectEntry } from "@/app/admin/actions";
import type { GuestbookEntry, GuestbookStatus } from "@/types/guestbook";

type StatusFilter = GuestbookStatus | "all";

const STATUS_BADGE: Record<GuestbookStatus, "warning" | "success" | "danger"> = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
};

export function ModerationTable({ entries }: { entries: GuestbookEntry[] }) {
  const t = useTranslations("admin");
  const tCommon = useTranslations("common");
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [search, setSearch] = useState("");
  const [confirmTarget, setConfirmTarget] = useState<{
    id: string;
    action: "approve" | "reject";
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (statusFilter !== "all" && entry.status !== statusFilter) return false;
      if (!query) return true;
      const haystack =
        `${entry.display_name} ${entry.subject ?? ""} ${entry.content_html}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [entries, statusFilter, search]);

  function runAction() {
    if (!confirmTarget) return;
    const { id, action } = confirmTarget;
    setConfirmTarget(null);
    startTransition(async () => {
      const result = action === "approve" ? await approveEntry(id) : await rejectEntry(id);
      if (result.ok) {
        showToast(
          action === "approve" ? t("actionSuccessApprove") : t("actionSuccessReject"),
          "success",
        );
      } else {
        showToast(t("actionError"), "error");
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-fg text-2xl font-bold">{t("dashboardTitle")}</h1>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm">
          <span className="text-fg-muted font-medium">{t("statusFilterLabel")}</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
            className="border-border-strong bg-bg-raised text-fg h-10 rounded-[var(--radius-md)] border px-2"
          >
            <option value="all">{t("statusAll")}</option>
            <option value="pending">{t("statusPending")}</option>
            <option value="approved">{t("statusApproved")}</option>
            <option value="rejected">{t("statusRejected")}</option>
          </select>
        </label>

        <div className="relative min-w-[200px] flex-1">
          <Search
            aria-hidden="true"
            className="text-fg-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
          />
          <label htmlFor="admin-search" className="sr-only">
            {t("searchLabel")}
          </label>
          <input
            id="admin-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchLabel")}
            className="border-border-strong bg-bg-raised text-fg h-10 w-full rounded-[var(--radius-md)] border pr-3 pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-fg-muted">{t("noEntries")}</p>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((entry) => (
            <Card key={entry.id}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <p className="text-fg font-semibold">{entry.display_name}</p>
                  <Badge variant={STATUS_BADGE[entry.status]}>
                    {t(`status${capitalize(entry.status)}`)}
                  </Badge>
                </div>
                <p className="text-fg-muted text-xs">
                  {new Date(entry.created_at).toLocaleString("de-DE")}
                </p>
              </div>
              {entry.subject ? (
                <p className="text-fg mb-1 text-sm font-medium">{entry.subject}</p>
              ) : null}
              <div
                className="text-fg text-sm [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: entry.content_html }}
              />
              {entry.status === "pending" ? (
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    disabled={isPending}
                    onClick={() => setConfirmTarget({ id: entry.id, action: "approve" })}
                  >
                    <Check aria-hidden="true" className="h-4 w-4" />
                    {t("approve")}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={isPending}
                    onClick={() => setConfirmTarget({ id: entry.id, action: "reject" })}
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                    {t("reject")}
                  </Button>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={confirmTarget !== null}
        title={
          confirmTarget?.action === "approve" ? t("approveConfirmTitle") : t("rejectConfirmTitle")
        }
        description={
          confirmTarget?.action === "approve" ? t("approveConfirmBody") : t("rejectConfirmBody")
        }
        confirmLabel={confirmTarget?.action === "approve" ? t("approve") : t("reject")}
        cancelLabel={tCommon("cancel")}
        closeLabel={tCommon("close")}
        variant={confirmTarget?.action === "reject" ? "danger" : "primary"}
        onCancel={() => setConfirmTarget(null)}
        onConfirm={runAction}
      />
    </div>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
