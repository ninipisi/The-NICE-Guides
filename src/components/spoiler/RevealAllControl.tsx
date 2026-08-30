"use client";

import { useTranslations } from "next-intl";
import { Eye, EyeOff } from "lucide-react";
import { useSpoilerContext } from "./SpoilerContext";
import { Button } from "@/components/ui/Button";

/** Page-level control to reveal or hide every spoiler registered on the current page. */
export function RevealAllControl() {
  const t = useTranslations("spoiler");
  const { allOpen, showAll, hideAll, hasSpoilers } = useSpoilerContext();

  if (!hasSpoilers) return null;

  return (
    <Button type="button" variant="secondary" size="sm" onClick={allOpen ? hideAll : showAll}>
      {allOpen ? (
        <EyeOff aria-hidden="true" className="h-4 w-4" />
      ) : (
        <Eye aria-hidden="true" className="h-4 w-4" />
      )}
      {allOpen ? t("hideAllButton") : t("showAllButton")}
    </Button>
  );
}
