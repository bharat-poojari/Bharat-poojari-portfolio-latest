"use client";
import { useState } from "react";
import { contactSchema, fieldErrors } from "@/lib/contact";
import { site } from "@/content/site";

type State = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };
const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const;

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [draft, setDraft] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      setState({ kind: "idle" });
      (form.elements.namedItem(Object.keys(found)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setState({ kind: "sending" });
    setDraft(`mailto:${site.email}?subject=${encodeURIComponent(parsed.data.subject)}&body=${encodeURIComponent(`${parsed.data.message}\n\n${parsed.data.name}`)}`);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await res.json();
      if (!res.ok) { setErrors(body.fields ?? {}); setState({ kind: "error", message: body.error }); return; }
      form.reset();
      setState({ kind: "sent" });
    } catch {
      setState({ kind: "error", message: "Network problem. Check your connection and try again." });
    }
  }

  return (
    <form onSubmit={submit} noValidate className="panel grid gap-4">
      {fields.map((f) => {
        const props = { id: f.name, name: f.name, className: "field mt-1", autoComplete: f.autoComplete, required: true, "aria-invalid": Boolean(errors[f.name]), "aria-describedby": errors[f.name] ? `${f.name}-error` : undefined };
        return (
          <div key={f.name}>
            <label htmlFor={f.name} className="font-semibold">{f.label}</label>
            {f.type === "textarea" ? <textarea {...props} rows={6} maxLength={4000} data-lenis-prevent /> : <input {...props} type={f.type} />}
            {errors[f.name] && <p id={`${f.name}-error`} className="mt-1 text-sm text-bad">{errors[f.name]}</p>}
          </div>
        );
      })}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label><input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn btn-primary" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : "Send message"}</button>
      <div role="status" aria-live="polite">
        {state.kind === "sent" && <p className="text-good">Message sent. I will reply by email.</p>}
        {state.kind === "error" && <p className="text-bad">{state.message} <a className="link" href={draft}>Open it in your email app</a></p>}
      </div>
    </form>
  );
}
