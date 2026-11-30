"use client";

import { AlertCircle, Check, CircleCheck, Copy, Mail, Send } from "lucide-react";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { isEmailConfigured, siteConfig } from "@/config/site";
import {
  budgetOptions,
  categoryOptions,
  composeInquiryText,
  deadlineOptions,
  fieldOrder,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/inquiry";
import { buildMailtoUrl } from "@/lib/utils";
import { Button, Checkbox, FormError, FormField, Input, Modal, Select, Textarea, describedBy } from "@/components/ui";

type SendState = "idle" | "sending" | "sent" | "error";

const errorMessages: Record<string, string> = {
  rate_limited: "Too many messages from this connection in a short time. Please wait a few minutes and try again.",
  not_configured: "Sending from the website is not set up yet.",
  invalid_fields: "Some answers did not pass the check. Close this window and review the highlighted fields.",
  send_failed: "The mail server did not accept the message just now.",
  network: "Your connection dropped before the message was sent.",
};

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
function useServiceFromUrl() {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const service = new URLSearchParams(search).get("service") ?? "";
  return categoryOptions.some((option) => option.value === service) ? service : "";
}

export function InquiryForm() {
  const presetCategory = useServiceFromUrl();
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
    if (submitted) setErrors(validateInquiry(next));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const result = validateInquiry(values);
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
        body: JSON.stringify({ ...values, website: honeypotRef.current?.value ?? "" }),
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

  const message = composeInquiryText(values, siteConfig.name);
  const subject = `Project inquiry from ${values.fullName.trim()}`;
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
          <h3 className="text-h3 font-semibold">Inquiry sent</h3>
          <p className="max-w-md text-body text-muted">
            Thanks, {values.fullName.trim().split(" ")[0]}. Your brief is in our inbox, and we will reply to{" "}
            <strong className="font-semibold text-foreground">{values.email.trim()}</strong>.{" "}
            {confirmationSent
              ? "We have also sent a confirmation to that address. Check your spam folder if it is not in your inbox."
              : "Check your spam folder if our reply does not arrive."}
          </p>
        </div>
        <Button variant="outline" onClick={reset}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <>
      <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="inquiry-intro" className="flex flex-col gap-6">
        <p id="inquiry-intro" className="text-small text-muted">
          All fields are required unless marked optional. Your answers go straight to our inbox, and we reply by email.
          Nothing is stored on this website.
        </p>

        <div aria-live="polite">
          {submitted && errorCount > 0 && (
            <div className="rounded-md border border-destructive bg-background p-4">
              <FormError id="inquiry-summary">
                {errorCount === 1 ? "1 field needs attention" : `${errorCount} fields need attention`} before the message can
                be sent.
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
          <FormField id="inquiry-fullName" label="Full name" required error={errors.fullName}>
            <Input
              {...field("fullName")}
              autoComplete="name"
              placeholder="Your name"
              required
              value={values.fullName}
              onChange={(e) => update("fullName", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-email" label="Email address" required hint="We reply to this address." error={errors.email}>
            <Input
              {...field("email", true)}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="email@example.com"
              required
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-phone" label="Phone number" hint="Only if you'd like a call." error={errors.phone}>
            <Input
              {...field("phone", true)}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0812 3456 7890"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-category" label="Project category" required error={errors.category}>
            <Select
              {...field("category")}
              required
              placeholder="Choose a category"
              options={categoryOptions}
              value={values.category}
              onChange={(e) => update("category", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-budget" label="Estimated budget" required error={errors.budget}>
            <Select
              {...field("budget")}
              required
              placeholder="Choose a range"
              options={budgetOptions}
              value={values.budget}
              onChange={(e) => update("budget", e.target.value)}
            />
          </FormField>
          <FormField id="inquiry-deadline" label="Project deadline" required error={errors.deadline}>
            <Select
              {...field("deadline")}
              required
              placeholder="Choose a timeframe"
              options={deadlineOptions}
              value={values.deadline}
              onChange={(e) => update("deadline", e.target.value)}
            />
          </FormField>
          <FormField
            id="inquiry-description"
            label="Project description"
            required
            className="sm:col-span-2"
            hint="What should it do, who will use it, and is there anything already built?"
            error={errors.description}
          >
            <Textarea
              {...field("description", true)}
              required
              rows={6}
              placeholder="Drop your project details here..."
              value={values.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </FormField>
        </div>

        <Checkbox
          id="inquiry-hasDesigns"
          name="hasDesigns"
          label="I already have designs, a reference site or a document to share"
          description="Optional. You can send them when we reply to your email."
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
            Review your message
          </Button>
        </div>
      </form>

      <Modal
        open={reviewOpen}
        onClose={() => {
          if (sendState !== "sending") setReviewOpen(false);
        }}
        title="Review your message"
        description="Check your answers. Sending delivers them straight to our inbox, and we reply to your email address."
        footer={
          <>
            <Button variant="ghost" onClick={() => setReviewOpen(false)} disabled={sendState === "sending"}>
              Edit answers
            </Button>
            <Button
              onClick={send}
              loading={sendState === "sending"}
              leftIcon={<Send aria-hidden="true" className="size-5" />}
            >
              {sendState === "sending" ? "Sending..." : sendState === "error" ? "Try again" : "Send inquiry"}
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
                <span>{sendError} Your message was not sent.</span>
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
                    {copyState === "copied" ? "Copied" : "Copy message"}
                  </Button>
                  <Button size="sm" variant="outline" href={mailtoUrl} leftIcon={<Mail aria-hidden="true" className="size-4" />}>
                    Send from my email app
                  </Button>
                </div>
              )}
              {copyState === "failed" && (
                <p className="text-small text-muted">Copying was blocked by the browser. Select the text above and copy it.</p>
              )}
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
