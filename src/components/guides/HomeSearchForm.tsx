"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";

export function HomeSearchForm() {
  const t = useTranslations("search");
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        router.push(query ? `/guides?q=${encodeURIComponent(query)}` : "/guides");
      }}
      className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="home-search" className="sr-only">
        {t("label")}
      </label>
      <div className="relative flex-1">
        <Search
          aria-hidden="true"
          className="text-fg-muted pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2"
        />
        <input
          id="home-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("placeholder")}
          className="border-border-strong bg-bg-raised text-fg placeholder:text-fg-muted h-12 w-full rounded-[var(--radius-full)] border pr-4 pl-11"
        />
      </div>
      <Button type="submit" size="lg">
        {t("label")}
      </Button>
    </form>
  );
}
