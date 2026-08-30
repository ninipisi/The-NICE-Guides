"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

interface GuideProgressPanelProps {
  totalSteps: number;
  completedCount: number;
  percent: number;
  hydrated: boolean;
  onReset: () => void;
}

export function GuideProgressPanel({
  totalSteps,
  completedCount,
  percent,
  hydrated,
  onReset,
}: GuideProgressPanelProps) {
  const t = useTranslations("progress");
  const tCommon = useTranslations("common");
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="border-border bg-bg-raised border-t-game-accent! flex flex-col gap-3 rounded-[var(--radius-lg)] border border-t-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-fg font-semibold">{t("title")}</h2>
        <span className="text-fg-muted text-sm font-medium">
          {t("percentLabel", { percent: hydrated ? percent : 0 })}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={hydrated ? percent : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t("title")}
        className="bg-bg-muted h-3 w-full overflow-hidden rounded-[var(--radius-full)]"
      >
        <div
          className="bg-game-accent h-full rounded-[var(--radius-full)] transition-[width]"
          style={{ width: `${hydrated ? percent : 0}%` }}
        />
      </div>

      <p className="text-fg-muted text-sm">
        {t("stepsCompleted", { done: hydrated ? completedCount : 0, total: totalSteps })}
      </p>

      <Button
        variant="secondary"
        size="sm"
        className="self-start"
        onClick={() => setConfirmOpen(true)}
        disabled={!hydrated || completedCount === 0}
      >
        <RotateCcw aria-hidden="true" className="h-4 w-4" />
        {t("reset")}
      </Button>

      <p className="text-fg-muted text-xs">{t("privacyNote")}</p>

      <ConfirmDialog
        open={confirmOpen}
        title={t("resetConfirmTitle")}
        description={t("resetConfirmBody")}
        confirmLabel={t("resetConfirmAction")}
        cancelLabel={tCommon("cancel")}
        closeLabel={tCommon("close")}
        variant="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          onReset();
          setConfirmOpen(false);
        }}
      />
    </div>
  );
}
