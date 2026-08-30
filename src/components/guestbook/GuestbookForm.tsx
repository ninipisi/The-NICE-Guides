"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TextField, CheckboxField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RichTextEditor } from "./RichTextEditor";
import { Turnstile } from "./Turnstile";
import { DISPLAY_NAME_MAX, SUBJECT_MAX, MESSAGE_MAX } from "@/lib/validation/guestbook";

interface FormErrors {
  displayName?: string;
  message?: string;
  consentRules?: string;
}

interface GuestbookFormProps {
  onSubmitted: () => void;
}

export function GuestbookForm({ onSubmitted }: GuestbookFormProps) {
  const t = useTranslations("guestbook.form");
  const tValidation = useTranslations("guestbook.form.validation");

  const [displayName, setDisplayName] = useState("");
  const [subject, setSubject] = useState("");
  const [html, setHtml] = useState("");
  const [json, setJson] = useState<unknown>(null);
  const [textLength, setTextLength] = useState(0);
  const [consentNamePublic, setConsentNamePublic] = useState(true);
  const [consentRulesAccepted, setConsentRulesAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | undefined>(undefined);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!displayName.trim()) next.displayName = tValidation("displayNameRequired");
    else if (displayName.length > DISPLAY_NAME_MAX)
      next.displayName = tValidation("displayNameTooLong", { max: DISPLAY_NAME_MAX });
    if (textLength === 0) next.message = tValidation("messageRequired");
    else if (textLength > MESSAGE_MAX)
      next.message = tValidation("messageTooLong", { max: MESSAGE_MAX });
    if (!consentRulesAccepted) next.consentRules = tValidation("consentRulesRequired");
    return next;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          subject,
          contentHtml: html,
          contentJson: json,
          consentNamePublic,
          consentRulesAccepted,
          website,
          captchaToken,
        }),
      });

      if (!response.ok) {
        setSubmitError(t("genericError"));
        return;
      }

      setSuccess(true);
      onSubmitted();
    } catch {
      setSubmitError(t("genericError"));
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <Card className="flex flex-col items-center gap-2 text-center">
        <CheckCircle2 aria-hidden="true" className="text-success h-10 w-10" />
        <p className="text-fg text-lg font-semibold">{t("successTitle")}</p>
        <p className="text-fg-muted">{t("successBody")}</p>
      </Card>
    );
  }

  const errorList = Object.values(errors).filter(Boolean) as string[];

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <h2 className="text-fg text-lg font-semibold">{t("title")}</h2>

        {errorList.length > 0 ? (
          <div
            role="alert"
            className="border-danger bg-danger-soft rounded-[var(--radius-md)] border p-4"
          >
            <p className="text-fg font-semibold">{t("errorSummaryTitle")}</p>
            <ul className="text-fg mt-1 list-inside list-disc text-sm">
              {errorList.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {submitError ? (
          <div
            role="alert"
            className="border-danger bg-danger-soft rounded-[var(--radius-md)] border p-4"
          >
            <p className="text-fg font-semibold">{t("errorTitle")}</p>
            <p className="text-fg text-sm">{submitError}</p>
          </div>
        ) : null}

        {/* Honeypot field: hidden from sighted and assistive-tech users, real visitors never fill it in. */}
        <div
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
          aria-hidden="true"
        >
          <label htmlFor="website">{t("honeypotLabel")}</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <TextField
          label={t("displayNameLabel")}
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          maxLength={DISPLAY_NAME_MAX}
          required
          error={errors.displayName}
          autoComplete="nickname"
        />

        <TextField
          label={t("subjectLabel")}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          maxLength={SUBJECT_MAX}
        />

        <RichTextEditor
          label={t("messageLabel")}
          error={errors.message}
          onChange={({ html: nextHtml, json: nextJson, textLength: nextLength }) => {
            setHtml(nextHtml);
            setJson(nextJson);
            setTextLength(nextLength);
          }}
        />

        <CheckboxField
          label={t("consentNameLabel")}
          checked={consentNamePublic}
          onChange={(event) => setConsentNamePublic(event.target.checked)}
        />

        <CheckboxField
          label={
            <>
              {t("consentRulesLabel")}{" "}
              <Link href="/legal/guestbook-rules" className="text-brand underline">
                ↗
              </Link>
            </>
          }
          checked={consentRulesAccepted}
          onChange={(event) => setConsentRulesAccepted(event.target.checked)}
          error={errors.consentRules}
          required
        />

        <Turnstile onVerify={setCaptchaToken} />

        <Button type="submit" disabled={submitting} className="self-start">
          <Send aria-hidden="true" className="h-4 w-4" />
          {submitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </Card>
  );
}
