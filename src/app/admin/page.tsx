import { redirect } from "next/navigation";
import { getAdminUser, createSupabaseServerClient } from "@/lib/supabase/server";
import { ModerationTable } from "@/components/admin/ModerationTable";
import type { GuestbookEntry } from "@/types/guestbook";

export default async function AdminDashboardPage() {
  const admin = await getAdminUser();
  if (!admin) redirect("/admin/login");

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("guestbook_entries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <ModerationTable entries={(data as GuestbookEntry[]) ?? []} />
    </div>
  );
}
