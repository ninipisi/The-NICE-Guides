import { useTranslations } from "next-intl";
import { Film } from "lucide-react";

export function TrailerEmbed({ trailerId, title }: { trailerId: string | null; title: string }) {
  const t = useTranslations("games");

  if (!trailerId) {
    return (
      <div className="border-border-strong bg-bg-muted text-fg-muted flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-dashed p-6 text-center">
        <Film aria-hidden="true" className="h-10 w-10" />
        <p className="text-fg font-medium">{t("trailerPlaceholderTitle")}</p>
        <p className="text-sm">{t("trailerPlaceholderBody")}</p>
      </div>
    );
  }

  return (
    <div className="border-border aspect-video w-full overflow-hidden rounded-[var(--radius-lg)] border">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${trailerId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
