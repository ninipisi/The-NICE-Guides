import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { guestbookSubmissionSchema } from "@/lib/validation/guestbook";
import { sanitizeRichTextHtml, htmlToPlainText } from "@/lib/sanitize/richText";
import { MESSAGE_MAX } from "@/lib/validation/guestbook";
import { checkRateLimit } from "@/lib/rateLimit";
import { verifyTurnstileToken, isTurnstileEnabled } from "@/lib/captcha/turnstile";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function clientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = Math.min(Number(searchParams.get("limit") ?? 10), 50);
  const offset = Math.max(Number(searchParams.get("offset") ?? 0), 0);

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error, count } = await supabase
      .from("guestbook_entries")
      .select("id, display_name, subject, content_html, consent_name_public, created_at", {
        count: "exact",
      })
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return NextResponse.json({ entries: data, total: count ?? 0 });
  } catch {
    return NextResponse.json({ error: "guestbook_fetch_failed" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const parsed = guestbookSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }
  const payload = parsed.data;

  // Honeypot: bots that fill this hidden field get a fake success response.
  if (payload.website) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: rateLimit.retryAfterSeconds
          ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
          : undefined,
      },
    );
  }

  if (isTurnstileEnabled()) {
    const captchaToken =
      typeof body === "object" && body !== null && "captchaToken" in body
        ? String((body as Record<string, unknown>).captchaToken ?? "")
        : "";
    const captchaOk = await verifyTurnstileToken(captchaToken, ip);
    if (!captchaOk) {
      return NextResponse.json({ error: "captcha_failed" }, { status: 403 });
    }
  }

  const sanitizedHtml = sanitizeRichTextHtml(payload.contentHtml);
  const plainText = htmlToPlainText(sanitizedHtml);
  if (plainText.length === 0 || plainText.length > MESSAGE_MAX) {
    return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("guestbook_entries").insert({
      display_name: payload.displayName,
      subject: payload.subject || null,
      content_html: sanitizedHtml,
      content_json: payload.contentJson ?? null,
      consent_name_public: payload.consentNamePublic,
      status: "pending",
    });

    if (error) throw error;

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "guestbook_submit_failed" }, { status: 500 });
  }
}
