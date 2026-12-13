
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";

import { contactSchema, fieldErrors } from "@/lib/contact";
import { site } from "@/content/site";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const fields = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "Enter your full name",
    autoComplete: "name",
    icon: User,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
    icon: Mail,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What would you like to discuss?",
    autoComplete: "off",
    icon: MessageSquare,
  },
] as const;

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [draft, setDraft] = useState("");

  const isSending = state.kind === "sending";

  function focusFirstError(found: Record<string, string>) {
    const firstField = Object.keys(found)[0];

    if (firstField) {
      requestAnimationFrame(() => {
        const element = document.getElementById(firstField);
        element?.focus();
      });
    }
  }

  function createMailto(data: {
    name: string;
    subject: string;
    message: string;
  }) {
    const body = [
      data.message,
      "",
      "Regards,",
      data.name,
    ].join("\n");

    return `mailto:${site.contact.email}?subject=${encodeURIComponent(
      data.subject
    )}&body=${encodeURIComponent(body)}`;
  }

  function handleFieldChange(name: string) {
    if (errors[name]) {
      setErrors((previous) => {
        const updated = { ...previous };
        delete updated[name];
        return updated;
      });
    }

    if (state.kind === "error" || state.kind === "sent") {
      setState({ kind: "idle" });
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(
      formData.entries()
    ) as Record<string, string>;

    // Client-side validation
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const found = fieldErrors(parsed.error);

      setErrors(found);
      setState({ kind: "idle" });
      focusFirstError(found);

      return;
    }

    setErrors({});
    setState({ kind: "sending" });

    const mailto = createMailto(parsed.data);
    setDraft(mailto);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Safely handle unexpected or empty server responses.
      let result: {
        fields?: Record<string, string>;
        error?: string;
      } = {};

      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok) {
        const serverErrors = result.fields ?? {};

        if (Object.keys(serverErrors).length > 0) {
          setErrors(serverErrors);
          focusFirstError(serverErrors);
        }

        setState({
          kind: "error",
          message:
            result.error ||
            "Your message could not be sent. Please try again.",
        });

        return;
      }

      form.reset();
      setErrors({});
      setDraft("");
      setState({ kind: "sent" });
    } catch {
      setState({
        kind: "error",
        message:
          "A network problem prevented your message from being sent. Please check your connection and try again.",
      });
    }
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-sm sm:rounded-3xl sm:p-7 lg:p-8"
    >
      {/* SUBTLE DECORATION */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        {/* FORM HEADER */}
        <div className="mb-7 border-b border-line pb-5">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-violet/20 bg-violet/10 text-violet">
            <Mail size={20} />
          </div>

          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Send me a message
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted">
            Have a question, opportunity or project idea? Fill out
            the form below and I'll get back to you by email.
          </p>
        </div>

        {/* INPUT FIELDS */}
        <div className="grid gap-5">
          {fields.map((field) => {
            const Icon = field.icon;
            const hasError = Boolean(errors[field.name]);

            return (
              <div key={field.name} className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 flex items-center gap-2 text-sm font-semibold"
                >
                  <Icon size={15} className="text-violet" />
                  {field.label}
                  <span className="text-bad" aria-hidden="true">
                    *
                  </span>
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                  disabled={isSending}
                  onChange={() => handleFieldChange(field.name)}
                  aria-invalid={hasError}
                  aria-describedby={
                    hasError ? `${field.name}-error` : undefined
                  }
                  className={`field mt-0 w-full min-w-0 transition-all duration-200 ${
                    hasError
                      ? "border-bad focus:border-bad focus:ring-bad/20"
                      : ""
                  }`}
                />

                {hasError && (
                  <p
                    id={`${field.name}-error`}
                    className="mt-2 flex items-start gap-1.5 text-xs text-bad"
                  >
                    {errors[field.name]}
                  </p>
                )}
              </div>
            );
          })}

          {/* MESSAGE FIELD */}
          <div className="min-w-0">
            <label
              htmlFor="message"
              className="mb-2 flex items-center gap-2 text-sm font-semibold"
            >
              <MessageSquare size={15} className="text-violet" />
              Your message
              <span className="text-bad" aria-hidden="true">
                *
              </span>
            </label>

            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={4000}
              required
              disabled={isSending}
              placeholder="Write your message here..."
              data-lenis-prevent
              onChange={() => handleFieldChange("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "message-error" : "message-hint"
              }
              className={`field mt-0 min-h-36 w-full resize-y transition-all duration-200 ${
                errors.message
                  ? "border-bad focus:border-bad focus:ring-bad/20"
                  : ""
              }`}
            />

            <div className="mt-2 flex items-start justify-between gap-3">
              {errors.message ? (
                <p
                  id="message-error"
                  className="text-xs text-bad"
                >
                  {errors.message}
                </p>
              ) : (
                <p id="message-hint" className="text-xs text-muted">
                  Include the details that will help me understand your enquiry.
                </p>
              )}

              <span className="shrink-0 text-[10px] text-muted">
                Max. 4000 characters
              </span>
            </div>
          </div>
        </div>

        {/* HONEYPOT FIELD */}
        <div
          className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-7">
          <button
            type="submit"
            disabled={isSending}
            className="btn btn-primary group inline-flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSending ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Sending message...
              </>
            ) : (
              <>
                <Send
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                Send message
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          <p className="mt-3 text-xs leading-5 text-muted">
            Your information is used only to respond to your enquiry.
          </p>
        </div>

        {/* SUBMISSION STATUS */}
        <div
          className="mt-5"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {state.kind === "sent" && (
            <div className="flex items-start gap-3 rounded-xl border border-good/20 bg-good/5 p-4">
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-good"
              />

              <div>
                <p className="text-sm font-semibold text-good">
                  Message sent successfully!
                </p>

                <p className="mt-1 text-xs leading-5 text-muted">
                  Thank you for reaching out. I'll reply to you by email.
                </p>
              </div>
            </div>
          )}

          {state.kind === "error" && (
            <div className="rounded-xl border border-bad/20 bg-bad/5 p-4">
              <p className="text-sm font-semibold text-bad">
                Unable to send your message
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                {state.message}
              </p>

              {draft && (
                <a
                  href={draft}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-violet transition-colors hover:text-foreground"
                >
                  Open your email app instead
                  <ArrowRight size={13} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}