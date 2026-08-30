"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Menu } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { KofiButton } from "@/components/kofi/KofiButton";

export function Header() {
  const t = useTranslations("nav");
  const tMeta = useTranslations("meta");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/games", label: t("games") },
    { href: "/guides", label: t("guides") },
    { href: "/guestbook", label: t("guestbook") },
    { href: "/about", label: t("about") },
  ] as const;

  return (
    <>
      {/* Persistent site banner - shown on every page, scrolls away with the
          content above the sticky nav bar. Fills the full page width edge to
          edge; height caps out around 350px on desktop and scales down on
          smaller screens, cropping the top/bottom of the artwork slightly on
          very wide screens rather than leaving empty space at the sides. */}
      <div className="relative h-[160px] w-full overflow-hidden sm:h-[220px] md:h-[280px] lg:h-[350px]">
        <Image
          src="/images/hero-banner.png"
          alt={tMeta("siteName")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <header className="border-border sticky top-0 z-40 border-b bg-[color-mix(in_srgb,var(--color-bg)_88%,transparent)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <nav aria-label={t("mainNavigation")} className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "text-fg-muted hover:bg-bg-muted hover:text-fg rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium",
                    isActive && "bg-brand-soft text-brand",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <KofiButton compact />
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="ml-auto !h-11 !w-11 !p-0 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dialog"
            aria-label={t("menuOpen")}
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </Button>
        </div>

        <Dialog
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          title={t("home")}
          closeLabel={t("menuClose")}
        >
          <div id="mobile-nav-dialog" className="flex flex-col gap-4">
            <nav aria-label={t("mainNavigation")} className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "text-fg hover:bg-bg-muted rounded-[var(--radius-md)] px-3 py-3 text-base font-medium",
                      isActive && "bg-brand-soft text-brand",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-border flex items-center justify-between gap-3 border-t pt-4">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
            <KofiButton />
          </div>
        </Dialog>
      </header>
    </>
  );
}
