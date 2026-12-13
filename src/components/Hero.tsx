"use client";

import Link from "next/link";

import { ArrowRight, ArrowDown, Download, Mail, Phone, Globe } from "lucide-react";

import { site, socials } from "@/content/site";
import InteractivePortrait from "@/components/portrait/InteractivePortrait";

/* =========================================================
   SOCIAL ICONS
========================================================= */

function SocialIcon({ id }: { id: string }) {
  const iconProps = {
    "aria-hidden": true as const,
    className: "size-4 shrink-0",
    viewBox: "0 0 24 24",
    fill: "currentColor",
  };

  if (id === "github") {
    return (
      <svg {...iconProps}>
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  if (id === "linkedin") {
    return (
      <svg {...iconProps}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg
        {...iconProps}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (id === "whatsapp") {
    return (
      <svg
        {...iconProps}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.1 11.6a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.8a8.1 8.1 0 1 1 15.8-3.6Z" />
        <path d="M8.5 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.4.7 1.1 1.4 1.8 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.2.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.8.6-.6-.1-1.4-.3-2.4-.9-1.4-.8-2.5-2-3.1-2.9-.6-.9-1-1.8-.9-2.5.1-.6.5-1.2.8-1.4Z" />
      </svg>
    );
  }

  return <Globe size={16} aria-hidden="true" />;
}

/* =========================================================
   MAIN HERO SECTION
========================================================= */

export default function Hero() {
  const contactLinkClass =
    "group inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:border-line hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden border-b border-line pt-[calc(var(--header-h)+1vh)] pb-20"
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(99,102,241,0.15),transparent_48%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_5%_85%,rgba(59,130,246,0.12),transparent_42%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,92,246,0.045),transparent_65%)]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px] light:opacity-[0.045] light:[background-image:linear-gradient(rgba(30,41,59,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.5)_1px,transparent_1px)]" />

        <div className="absolute -right-32 top-0 size-[420px] rounded-full bg-violet/10 blur-[130px]" />

        <div className="absolute -bottom-40 -left-32 size-[400px] rounded-full bg-blue/10 blur-[130px]" />

        <div className="absolute left-[12%] top-[24%] size-1 rounded-full bg-violet/60 shadow-[0_0_18px_5px_rgba(139,92,246,0.25)]" />

        <div className="absolute right-[18%] top-[18%] size-1.5 rounded-full bg-blue/70 shadow-[0_0_18px_5px_rgba(59,130,246,0.25)]" />

        <div className="absolute bottom-[20%] right-[42%] size-1 rounded-full bg-violet/60 shadow-[0_0_15px_5px_rgba(139,92,246,0.2)]" />
      </div>

      {/* HERO GRID */}

      <div className="shell relative grid min-h-[calc(100svh-10rem)] items-center gap-5 py-5 md:grid-cols-[1.1fr_0.9fr] md:gap-4 md:py-0 lg:grid-cols-2 lg:gap-6">

        {/* 3D PORTRAIT */}

        <div className="order-1 relative z-0 mx-auto w-full max-w-[540px] md:order-2 md:translate-x-[-3%] lg:translate-x-[-5%]">
          <InteractivePortrait />
        </div>

        {/* TEXT CONTENT */}

        <div className="order-2 relative z-10 self-center md:order-1">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
            <ol>
              <li aria-current="page">Home</li>
            </ol>
          </nav>

          <p
            data-intro
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/75 px-3 py-1.5 text-[11px] font-medium tracking-wide text-muted shadow-lg shadow-black/5 backdrop-blur-xl sm:text-xs"
          >
            <span className="relative flex size-2">
              <span
                aria-hidden="true"
                className="absolute inline-flex size-full animate-ping rounded-full bg-good opacity-40 motion-reduce:animate-none"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex size-2 rounded-full bg-good"
              />
            </span>
            Open to entry-level roles
          </p>

          <h1
            id="hero-heading"
            className="hero-title mt-4 max-w-3xl font-bold leading-[0.94] tracking-[-0.065em] sm:mt-5"
          >
            {["Bharat", "Poojari"].map((word, index) => (
              <span
                key={word}
                className="mr-[0.2em] inline-block overflow-hidden pb-[0.1em] align-top"
              >
                <span
                  className={`inline-block ${
                    index === 1
                      ? "bg-gradient-to-r from-blue via-violet to-blue bg-clip-text text-transparent"
                      : "text-text"
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-4 font-display text-sm font-medium leading-snug tracking-wide text-violet sm:text-base md:text-lg">
            {site.title}
          </p>

          <p className="lede mt-4 w-full max-w-none text-sm leading-6 text-muted sm:text-base sm:leading-7">
            {site.summary}
          </p>

          <p className="mt-3 hidden max-w-xl text-sm leading-6 text-muted/80 md:block">
            {site.careerObjective}
          </p>

          {/* BUTTONS */}

          <div className="mt-5 flex flex-nowrap items-center gap-2 sm:mt-6">
            <Link
              href="/projects"
              className="group relative inline-flex min-h-10 shrink items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-blue px-3 py-2 text-[11px] font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue/90 hover:shadow-xl hover:shadow-blue/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:min-h-11 sm:gap-2 sm:px-4 sm:text-xs light:bg-[#e9eaff] light:text-[#29264b] light:shadow-indigo-900/10 light:hover:bg-[#dcdfff]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />

              <span className="relative">Explore Portfolio</span>

              <ArrowRight
                size={15}
                aria-hidden="true"
                className="relative transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href={site.assets.resume}
              download
              className="group inline-flex min-h-10 shrink items-center justify-center gap-1.5 rounded-xl border border-line bg-surface/75 px-3 py-2 text-[11px] font-semibold text-text shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue/50 hover:bg-surface-2 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:min-h-11 sm:gap-2 sm:px-4 sm:text-xs"
            >
              <Download
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
              Download Resume
            </a>
          </div>

          {/* CONTACT LINKS */}

          <nav
            aria-label="Contact and social links"
            className="mt-5 border-t border-line pt-4 sm:mt-6"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/65">
                Let&apos;s connect
              </p>

              <span className="inline-flex items-center gap-1.5 text-[10px] text-muted/60">
                <span className="size-1.5 rounded-full bg-good" />
                Available online
              </span>
            </div>

            <ul className="flex w-full flex-nowrap items-center gap-1 overflow-x-auto pb-2">
              <li>
                <a
                  className={contactLinkClass}
                  href={`mailto:${site.contact.email}`}
                  aria-label="Send an email"
                >
                  <Mail size={15} aria-hidden="true" className="text-blue" />
                  Email
                </a>
              </li>

              <li>
                <a
                  className={contactLinkClass}
                  href={`tel:${site.contact.phoneInternational}`}
                  aria-label="Call"
                >
                  <Phone
                    size={15}
                    aria-hidden="true"
                    className="text-violet"
                  />
                  Call
                </a>
              </li>

              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    className={contactLinkClass}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                  >
                    <SocialIcon id={social.id} />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* SCROLL INDICATOR */}

      <a
        href="#about"
        aria-label="Scroll down to explore the portfolio"
        className="group absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-muted/65 transition-colors hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-4 focus-visible:ring-offset-surface sm:bottom-5"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.24em]">
          Scroll to explore
        </span>

        <span className="animate-pulse motion-reduce:animate-none">
          <ArrowDown
            size={16}
            strokeWidth={1.7}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </span>
      </a>

      {/* BOTTOM AMBIENT LIGHT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-24 w-[70%] -translate-x-1/2 bg-violet/[0.06] blur-[80px]"
      />
    </section>
  );
}
