
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  faGithub,
  faKaggle,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Loader2,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { site } from "@/content/site";

const contactDetails = {
  email: site.contact.email,
  phone: site.contact.phoneInternational,
  phoneLink: site.contact.phoneInternational,
  location: site.location.display,
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/bharat-poojari",
    icon: faGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bharat-poojari-397618359/",
    icon: faLinkedin,
  },
  {
    name: "Kaggle",
    href: "https://www.kaggle.com/bharatpoojari03",
    icon: faKaggle,
  },
];

type FormStatus = "idle" | "loading" | "success" | "error";

function BrandIcon({ icon }: { icon: IconDefinition }) {
  const [width, height, , , pathData] = icon.icon;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      className="size-4 shrink-0"
    >
      {Array.isArray(pathData) ? (
        pathData.map((path, index) => <path key={index} d={path} />)
      ) : (
        <path d={pathData} />
      )}
    </svg>
  );
}

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const result: unknown = await response.json();
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Unable to send your message. Please try again.";
        throw new Error(message);
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMessage("");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="relative overflow-hidden bg-background text-foreground">

      {/* Background ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]"
      />

      <div className="shell relative mx-auto space-y-10 pt-[calc(var(--header-h)+1vh)]">

        {/* Header */}
        <header className="w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-sm text-muted"
          >
            <Link href="/" className="transition-colors hover:text-violet">
              Home
            </Link>
            <span aria-hidden="true" className="text-muted/50">/</span>
            <span aria-current="page" className="font-medium text-foreground">
              Contact
            </span>
          </nav>

          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-4 py-2 text-xs font-bold tracking-[0.16em] text-violet">
            <span className="h-2 w-2 rounded-full bg-violet" />
            GET IN TOUCH
          </p>

          <h1 className="h1 font-display font-bold tracking-tight">
            Let&apos;s start a{" "}
            <span className="text-violet">conversation.</span>
          </h1>

          <p className="mt-4 w-full text-sm leading-7 text-muted sm:text-base">
            Have a project in mind, an opportunity to discuss, or simply
            want to connect? I&apos;d be happy to hear from you. Send me a
            message and let&apos;s make something meaningful happen.
          </p>

        </header>

        {/* Contact layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

          {/* LEFT: Contact information */}
          <aside className="space-y-6">

            <div className="rounded-3xl border border-line bg-panel p-6 shadow-xl shadow-black/5 sm:p-8">

              <div className="mb-8">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet">
                  <MessageCircle size={22} />
                </div>

                <p className="mb-2 text-xs font-bold tracking-[0.15em] text-violet">
                  DIRECT CONTACT
                </p>

                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Start a conversation.
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Whether it&apos;s about a project, collaboration, career
                  opportunity, or just an interesting idea, feel free
                  to reach out.
                </p>

              </div>

              {/* Contact channels */}
              <div className="space-y-3">

                <a
                  href={`mailto:${contactDetails.email}`}
                  className="group flex min-w-0 items-center gap-4 rounded-2xl border border-line bg-background/50 p-4 transition-all hover:-translate-y-0.5 hover:border-violet/40 hover:bg-violet/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <Mail size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-muted">
                      Email address
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold">
                      {contactDetails.email}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet"
                  />
                </a>

                <a
                  href={`tel:${contactDetails.phoneLink}`}
                  className="group flex min-w-0 items-center gap-4 rounded-2xl border border-line bg-background/50 p-4 transition-all hover:-translate-y-0.5 hover:border-violet/40 hover:bg-violet/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <Phone size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-muted">
                      Phone number
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {contactDetails.phone}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet"
                  />
                </a>

                <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-line bg-background/50 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <MapPin size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-muted">
                      Based in
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {contactDetails.location}
                    </span>
                  </span>
                </div>

              </div>

              {/* Availability */}
              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">

                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>

                <div>
                  <p className="text-sm font-semibold">
                    Open to opportunities
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Available for meaningful connections and discussions.
                  </p>
                </div>

              </div>

              {/* Social links */}
              <div className="mt-8 border-t border-line pt-6">

                <p className="mb-4 text-xs font-bold tracking-[0.15em] text-muted">
                  FIND ME ONLINE
                </p>

                <div className="flex flex-wrap gap-2">

                  {socialLinks.map(({ name, href, icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`Visit my ${name} profile`}
                      className="inline-flex items-center gap-2 rounded-xl border border-line bg-background/60 px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-violet/40 hover:bg-violet/10 hover:text-violet"
                    >
                      <BrandIcon icon={icon} />
                      {name}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}

                </div>
              </div>

            </div>

            {/* Additional message */}
            <div className="relative overflow-hidden rounded-3xl border border-violet/20 bg-violet/5 p-6 sm:p-7">

              <Sparkles
                size={25}
                className="mb-4 text-violet"
              />

              <h3 className="font-display text-xl font-bold">
                Have something interesting in mind?
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted">
                I&apos;m always interested in learning, building new things,
                and connecting with people who share a passion for
                technology and innovation.
              </p>

            </div>

          </aside>

          {/* RIGHT: Contact form */}
          <section className="rounded-3xl border border-line bg-panel p-6 shadow-xl shadow-black/5 sm:p-8 lg:p-10">

            {status === "success" ? (

              /* Success state */
              <div className="flex min-h-[500px] flex-col items-center justify-center py-12 text-center">

                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                  <CheckCircle2 size={42} />
                </div>

                <p className="mb-3 text-xs font-bold tracking-[0.15em] text-emerald-500">
                  MESSAGE SENT
                </p>

                <h2 className="font-display text-3xl font-bold">
                  Thank you for reaching out!
                </h2>

                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                  Your message has been successfully submitted.
                  Thank you for taking the time to connect. I&apos;ll
                  get back to you as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <Send size={16} />
                  Send another message
                </button>

              </div>

            ) : (

              <>
                {/* Form heading */}
                <div className="mb-8">

                  <p className="mb-3 text-xs font-bold tracking-[0.15em] text-violet">
                    MESSAGE FORM
                  </p>

                  <h2 className="font-display text-2xl font-bold sm:text-3xl">
                    Send me a message.
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-muted">
                    Fill in the details below. I&apos;ll get back to you
                    as soon as I can.
                  </p>

                  <p className="mt-3 text-xs text-muted">
                    Fields marked with <span className="text-violet">*</span> are required.
                  </p>

                </div>

                {/* Error message */}
                {status === "error" && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm"
                  >
                    <AlertCircle
                      size={19}
                      className="mt-0.5 shrink-0 text-red-500"
                    />

                    <div>
                      <p className="font-semibold text-red-500">
                        Message could not be sent
                      </p>
                      <p className="mt-1 leading-6 text-muted">
                        {errorMessage}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Please try again or contact me directly by email.
                      </p>
                    </div>
                  </div>
                )}

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* Name + Email */}
                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Your name <span className="text-violet">*</span>
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        autoComplete="name"
                        maxLength={100}
                        required
                        value={formData.name}
                        onChange={handleChange}
                        disabled={status === "loading"}
                        className="h-12 w-full rounded-xl border border-line bg-background/70 px-4 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet focus:ring-2 focus:ring-violet/15 disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Your email <span className="text-violet">*</span>
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        disabled={status === "loading"}
                        className="h-12 w-full rounded-xl border border-line bg-background/70 px-4 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet focus:ring-2 focus:ring-violet/15 disabled:opacity-60"
                      />
                    </div>

                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Subject <span className="text-violet">*</span>
                    </label>

                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What is this regarding?"
                      maxLength={150}
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="h-12 w-full rounded-xl border border-line bg-background/70 px-4 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet focus:ring-2 focus:ring-violet/15 disabled:opacity-60"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-semibold"
                      >
                        Your message <span className="text-violet">*</span>
                      </label>

                      <span className="text-xs tabular-nums text-muted">
                        {formData.message.length}/5000
                      </span>
                    </div>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project, idea, or opportunity..."
                      rows={6}
                      maxLength={5000}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="w-full resize-y rounded-xl border border-line bg-background/70 px-4 py-3.5 text-sm leading-7 outline-none transition-all placeholder:text-muted/60 focus:border-violet focus:ring-2 focus:ring-violet/15 disabled:opacity-60"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-violet px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:hover:translate-y-0"
                  >

                    {status === "loading" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending your message...
                      </>
                    ) : (
                      <>
                        <Send
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                        Send message
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}

                  </button>

                  <p className="text-center text-xs leading-6 text-muted">
                    Your information will only be used to respond
                    to your message.
                  </p>

                </form>
              </>
            )}

          </section>

        </div>

        {/* Bottom note */}
        <footer className="border-t border-line pt-7 text-center">

          <p className="text-sm text-muted">
            Have a great day. Looking forward to connecting with you.
          </p>

        </footer>

      </div>
    </main>
  );
}
