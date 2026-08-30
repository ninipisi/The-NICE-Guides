"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LogOut, ShieldCheck } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export function AdminHeader() {
  const t = useTranslations("admin");
  const tMeta = useTranslations("meta");
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="border-border bg-bg-raised border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <span className="text-fg flex items-center gap-2 font-bold">
          <ShieldCheck aria-hidden="true" className="text-brand h-5 w-5" />
          {tMeta("siteName")} Admin
        </span>
        {!isLoginPage ? (
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut aria-hidden="true" className="h-4 w-4" />
            {t("logout")}
          </Button>
        ) : null}
      </div>
    </header>
  );
}
