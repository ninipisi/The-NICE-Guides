"use client";

import { useEffect, useId } from "react";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ShieldAlert, EyeOff } from "lucide-react";
import { useSpoilerContext } from "./SpoilerContext";
import { Button } from "@/components/ui/Button";

interface SpoilerBlockProps {
  id?: string;
  label?: string;
  children: ReactNode;
}

/** Section-level spoiler (e.g. a guide step's body) with a clear warning before revealing. */
export function SpoilerBlock({ id, label, children }: SpoilerBlockProps) {
  const generatedId = useId();
  const spoilerId = id ?? generatedId;
  const t = useTranslations("spoiler");
  const { isOpen, toggle, register } = useSpoilerContext();

  useEffect(() => register(spoilerId), [register, spoilerId]);

  const open = isOpen(spoilerId);

  if (!open) {
    return (
      <div className="border-warning bg-warning-soft flex flex-col items-start gap-3 rounded-[var(--radius-md)] border border-dashed p-4">
        <p className="text-fg flex items-center gap-2 text-sm font-medium">
          <ShieldAlert aria-hidden="true" className="h-5 w-5 shrink-0" />
          {label ?? t("warning")}
        </p>
        <Button type="button" variant="secondary" size="sm" onClick={() => toggle(spoilerId)}>
          {t("showButton")}
        </Button>
      </div>
    );
  }

  return (
    <div className="border-border bg-bg-raised flex flex-col gap-3 rounded-[var(--radius-md)] border p-4">
      {children}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => toggle(spoilerId)}
        className="self-start"
      >
        <EyeOff aria-hidden="true" className="h-4 w-4" />
        {t("hideButton")}
      </Button>
    </div>
  );
}
