"use client";

import { useEffect, useId } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ImageOff } from "lucide-react";
import { useSpoilerContext } from "./SpoilerContext";
import { Button } from "@/components/ui/Button";

interface SpoilerImageProps {
  id?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Image wrapped in a spoiler reveal. The image element itself is not rendered until opened. */
export function SpoilerImage({ id, src, alt, width, height }: SpoilerImageProps) {
  const generatedId = useId();
  const spoilerId = id ?? generatedId;
  const t = useTranslations("spoiler");
  const { isOpen, toggle, register } = useSpoilerContext();

  useEffect(() => register(spoilerId), [register, spoilerId]);

  const open = isOpen(spoilerId);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => toggle(spoilerId)}
        aria-label={t("showButton")}
        style={{ aspectRatio: `${width} / ${height}` }}
        className="border-border-strong bg-bg-muted text-fg-muted hover:text-fg flex w-full max-w-md flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border-2 border-dashed p-6"
      >
        <ImageOff aria-hidden="true" className="h-8 w-8" />
        <span className="text-sm font-medium">{t("imageAlt")}</span>
      </button>
    );
  }

  return (
    <div className="flex max-w-md flex-col items-start gap-2">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="border-border rounded-[var(--radius-lg)] border"
      />
      <Button type="button" variant="ghost" size="sm" onClick={() => toggle(spoilerId)}>
        {t("hideButton")}
      </Button>
    </div>
  );
}
