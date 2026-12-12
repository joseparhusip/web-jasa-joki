"use client";

import { AlertCircle, Check, CircleCheck, Copy, Mail, Send } from "lucide-react";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { isEmailConfigured, siteConfig } from "@/config/site";
import { fill, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  composeInquiryText,
  fieldOrder,
  getInquiryOptions,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/inquiry";
import { buildMailtoUrl } from "@/lib/utils";
import { Button, Checkbox, FormError, FormField, Input, Modal, Select, Textarea, describedBy } from "@/components/ui";

type SendState = "idle" | "sending" | "sent" | "error";

type FormText = Dictionary["form"] & { closeDialog: string };

const emptyValues = (category: string): InquiryValues => ({
  fullName: "",
  email: "",
  phone: "",
  category,
  budget: "",
  deadline: "",
  description: "",
  hasDesigns: false,
});

/*
  "?service=..." preselects the category (links from the Services and Pricing pages).
  Read from window.location after hydration instead of useSearchParams, so /contact has no
  URL-dependent render and its whole page stays in the prerendered shell (instant navigation).
*/
const noSubscribe = () => () => {};
function useServiceFromUrl(options: { value: string }[]) {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const service = new URLSearchParams(search).get("service") ?? "";
  return options.some((option) => option.value === service) ? service : "";
}

export function InquiryForm({ locale, t }: { locale: Locale; t: FormText }) {
  const { categoryOptions, budgetOptions, deadlineOptions } = getInquiryOptions(locale);
  const errorMessages: Record<string, string> = t.errors;
  const presetCategory = useServiceFromUrl(categoryOptions);
  const [draft, setValues] = useState<InquiryValues>(() => emptyValues(""));
  // The URL preset only fills the category until the user picks one.
  const values: InquiryValues = { ...draft, category: draft.category || presetCategory };
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [sendState, setSendState] = useState<SendState>("idle");
  const [sendError, setSendError] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof InquiryValues>(key: K, value: InquiryValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit attempt, errors update live as the user fixes them.
    if (submitted) setErrors(validateInquiry(next, locale));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const result = validateInquiry(values, locale);
    setErrors(result);
    const firstInvalid = fieldOrder.find((key) => result[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#inquiry-${firstInvalid}`)?.focus();
      return;
    }
    setSendState("idle");
    setSendError("");
    setCopyState("idle");
    setReviewOpen(true);
  };

  const send = async () => {
    setSendState("sending");
    setSendError("");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, lang: locale, website: honeypotRef.current?.value ?? "" }),
      });
      const data: { ok?: boolean; confirmationSent?: boolean; error?: string; errors?: InquiryErrors } = await response
        .json()
        .catch(() => ({}));
      if (response.ok && data.ok) {
        setConfirmationSent(Boolean(data.confirmationSent));
        setSendState("sent");
        setReviewOpen(false);
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (data.errors) setErrors(data.errors);
      setSendState("error");
      setSendError(errorMessages[data.error ?? ""] ?? errorMessages.send_failed);
    } catch {
      setSendState("error");
      setSendError(errorMessages.network);
    }
  };

  const reset = () => {
    setValues(emptyValues(""));
    setErrors({});
    setSubmitted(false);
    setSendState("idle");
  };

  const message = composeInquiryText(values, siteConfig.name, locale);
  const subject = fill(t.subject, { name: values.fullName.trim() });
  const errorCount = Object.keys(errors).length;
  const mailtoUrl = isEmailConfigured ? buildMailtoUrl(siteConfig.contact.email, subject, message) : null;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${siteConfig.contact.email}\nSubject: ${subject}\n\n${message}`);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const field = (key: keyof InquiryValues, hint?: boolean) => ({
    id: `inquiry-${key}`,
    name: key,
    invalid: Boolean(errors[key]),
    "aria-describedby": describedBy(`inquiry-${key}`, { hint, error: errors[key] }),
  });

  if (sendState === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-5 rounded-md bg-surface p-6 focus:outline-none sm:p-8"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-md bg-primary text-accent">
          <CircleCheck aria-hidden="true" className="size-6" />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className="text-h3 font-semibold">{t.sentTitle}</h3>
          <p className="max-w-md text-body text-muted">
            {fill(t.sentBody, { name: values.fullName.trim().split(" ")[0] })}{" "}
            <strong className="font-semibold text-foreground">{values.email.trim()}</strong>.{" "}
            {confirmationSent ? t.sentConfirmation : t.sentNoConfirmation}
          </p>
        </div>
        <Button variant="outline" onClick={reset}>
          {t.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <>
      <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-col gap-6">

        {/* Stays mounted for screen readers; when empty it cancels the form gap so no blank space shows. */}
        <div aria-live="polite" className="empty:-mb-6">
          {submitted && errorCount > 0 && (
            <div className="rounded-md border border-destructive bg-background p-4">
              <FormError id="inquiry-summary">
                {errorCount === 1 ? t.summaryOne : fill(t.summaryMany, { count: errorCount })}
              </FormError>
            </div>
          )}
        </div>

        {/* Honeypot for spam bots: hidden from people and from assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="inquiry-website">Website</label>
          <input ref={honeypotRef} id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField id="inquiry-fullName" label={t.fullName} required error={errors.fullName}>
            <Input
              {...field("fullName")}
              autoComplete="name"
              placeholder={t.fullNamePlaceholder}
              required
              value={values.fullName}
              onChange={(e) => update("fullName", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-email" label={t.email} required error={errors.email}>
            <Input
              {...field("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="email@example.com"
              required
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-phone" label={t.phone} error={errors.phone} optionalLabel={t.optional}>
            <Input
              {...field("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={t.phonePlaceholder}
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-category" label={t.category} required error={errors.category}>
            <Select
              {...field("category")}
              required
              placeholder={t.categoryPlaceholder}
              options={categoryOptions}
              value={values.category}
              onChange={(e) => update("category", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-budget" label={t.budget} required error={errors.budget}>
            <Select
              {...field("budget")}
              required
              placeholder={t.budgetPlaceholder}
              options={budgetOptions}
              value={values.budget}
              onChange={(e) => update("budget", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-deadline" label={t.deadline} required error={errors.deadline}>
            <Select
              {...field("deadline")}
              required
              placeholder={t.deadlinePlaceholder}
              options={deadlineOptions}
              value={values.deadline}
              onChange={(e) => update("deadline", e.target.value)}
            />
          </FormField>
          <FormField
            id="inquiry-description"
            label={t.description}
            required
            className="sm:col-span-2"
            error={errors.description}
          >
            <Textarea
              {...field("description")}
              required
              rows={6}
              placeholder={t.descriptionPlaceholder}
              value={values.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </FormField>
        </div>

        <Checkbox
          id="inquiry-hasDesigns"
          name="hasDesigns"
          label={t.hasDesigns}
          checked={values.hasDesigns}
          onChange={(e) => update("hasDesigns", e.target.checked)}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="submit"
            size="lg"
            fullWidth
            className="sm:w-auto"
            leftIcon={<Mail aria-hidden="true" className="size-5" />}
          >
            {t.review}
          </Button>
        </div>
      </form>

      <Modal
        open={reviewOpen}
        onClose={() => {
          if (sendState !== "sending") setReviewOpen(false);
        }}
        title={t.modalTitle}
        description={t.modalDescription}
        closeLabel={t.closeDialog}
        footer={
          <>
            <Button variant="ghost" onClick={() => setReviewOpen(false)} disabled={sendState === "sending"}>
              {t.edit}
            </Button>
            <Button
              onClick={send}
              loading={sendState === "sending"}
              leftIcon={<Send aria-hidden="true" className="size-5" />}
            >
              {sendState === "sending" ? t.sending : sendState === "error" ? t.tryAgain : t.send}
            </Button>
          </>
        }
      >
        <pre className="max-h-64 overflow-auto rounded-md bg-surface p-4 font-sans text-small whitespace-pre-wrap">{message}</pre>

        <div aria-live="assertive">
          {sendState === "error" && (
            <div className="flex flex-col gap-3 rounded-md border border-destructive p-4">
              <p className="flex items-start gap-2 text-small text-destructive">
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  {sendError} {t.notSent}
                </span>
              </p>
              {mailtoUrl && (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={copyMessage}
                    leftIcon={
                      copyState === "copied" ? (
                        <Check aria-hidden="true" className="size-4" />
                      ) : (
                        <Copy aria-hidden="true" className="size-4" />
                      )
                    }
                  >
                    {copyState === "copied" ? t.copied : t.copy}
                  </Button>
                  <Button size="sm" variant="outline" href={mailtoUrl} leftIcon={<Mail aria-hidden="true" className="size-4" />}>
                    {t.sendFromApp}
                  </Button>
                </div>
              )}
              {copyState === "failed" && (
                <p className="text-small text-muted">{t.copyBlocked}</p>
              )}
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
