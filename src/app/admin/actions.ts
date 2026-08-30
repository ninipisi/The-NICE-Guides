"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient, getAdminUser } from "@/lib/supabase/server";
import type { GuestbookStatus } from "@/types/guestbook";

async function setEntryStatus(
  id: string,
  status: Extract<GuestbookStatus, "approved" | "rejected">,
) {
  const admin = await getAdminUser();
  if (!admin) {
    return { ok: false as const, error: "not_authorized" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("guestbook_entries")
    .update({ status, moderated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    return { ok: false as const, error: "update_failed" };
  }

  revalidatePath("/admin");
  return { ok: true as const };
}

export async function approveEntry(id: string) {
  return setEntryStatus(id, "approved");
}

export async function rejectEntry(id: string) {
  return setEntryStatus(id, "rejected");
}
