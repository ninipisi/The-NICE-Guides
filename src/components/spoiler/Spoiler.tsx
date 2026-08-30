"use client";

import { useEffect, useId } from "react";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Eye, EyeOff } from "lucide-react";
import { useSpoilerContext } from "./SpoilerContext";

interface SpoilerProps {
  id?: string;
  children: ReactNode;
}

/** Inline spoiler for a single word or short phrase. Content is not rendered in the DOM until revealed. */
export function Spoiler({ id, children }: SpoilerProps) {
  const generatedId = useId();
  const spoilerId = id ?? generatedId;
  const t = useTranslations("spoiler");
  const { isOpen, toggle, register } = useSpoilerContext();

  useEffect(() => register(spoilerId), [register, spoilerId]);

  const open = isOpen(spoilerId);

  return (
    <span className="inline-flex items-center gap-1 align-baseline">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? t("hideButton") : t("showButton")}
        onClick={() => toggle(spoilerId)}
        className="bg-bg-muted text-fg-muted hover:text-fg inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-1.5 py-0.5 text-sm font-medium underline decoration-dotted underline-offset-2"
      >
        {open ? (
          <Eye aria-hidden="true" className="h-3.5 w-3.5" />
        ) : (
          <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
        )}
        {open ? children : t("hiddenLabel")}
      </button>
    </span>
  );
}
