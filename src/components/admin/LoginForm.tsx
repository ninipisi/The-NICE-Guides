"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LogIn } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { TextField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function LoginForm() {
  const t = useTranslations("admin");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const supabase = createSupabaseBrowserClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(t("loginError"));
      setSubmitting(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <Card className="mx-auto mt-16 w-full max-w-sm">
      <h1 className="text-fg mb-1 text-xl font-bold">{t("loginTitle")}</h1>
      <p className="text-fg-muted mb-5 text-sm">{t("loginSubtitle")}</p>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {error ? (
          <p
            role="alert"
            className="border-danger bg-danger-soft text-fg rounded-[var(--radius-md)] border p-3 text-sm"
          >
            {error}
          </p>
        ) : null}
        <TextField
          label={t("emailLabel")}
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <TextField
          label={t("passwordLabel")}
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Button type="submit" disabled={submitting}>
          <LogIn aria-hidden="true" className="h-4 w-4" />
          {t("loginButton")}
        </Button>
      </form>
    </Card>
  );
}
