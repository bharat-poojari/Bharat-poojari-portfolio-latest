
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import {
  faGithub,
  faInstagram,
  faKaggle,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { nav, site, socials } from "@/content/site";

const socialIcons: Record<(typeof socials)[number]["id"], IconDefinition> = {
  github: faGithub,
  linkedin: faLinkedin,
  kaggle: faKaggle,
  instagram: faInstagram,
};

function BrandIcon({ icon }: { icon: IconDefinition }) {
  const [width, height, , , pathData] = icon.icon;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      className="size-[15px] shrink-0 transition-transform duration-200 group-hover:scale-110"
    >
      {Array.isArray(pathData) ? (
        pathData.map((path, index) => <path key={index} d={path} />)
      ) : (
        <path d={pathData} />
      )}
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);

  return (
    <footer className="relative mt-[1vh] overflow-hidden border-t border-line bg-background">

      {/* Decorative top accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/[0.035] blur-3xl"
      />

      <div className="shell relative">

        {/* Main footer content */}
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.35fr_0.8fr_1fr] lg:gap-16">

          {/* Brand and contact */}
          <div className="flex flex-col items-start">

            <Link
              href="/"
              aria-label={`${site.name} - Home`}
              className="group inline-flex items-center gap-3 text-2xl font-bold tracking-tight text-text transition-opacity duration-200 hover:opacity-75"
            >
              <Image
                src="/icon.svg"
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-contain"
              />
              {site.name}

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="opacity-0 -translate-y-1 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              Building thoughtful digital experiences through creativity,
              technology and continuous learning.
            </p>

            {/* Contact information */}
            <div className="mt-7 flex flex-col gap-4">

              {/* Location */}
              <div className="group flex items-start gap-3 text-sm text-muted">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 transition-colors duration-200 group-hover:border-primary/30">
                  <MapPin
                    size={15}
                    aria-hidden="true"
                    className="text-text"
                  />
                </span>

                <span className="pt-1.5 leading-5">
                  {site.location.display}
                </span>
              </div>

              {/* Email */}
              <a
                href={`mailto:${site.contact.email}`}
                className="group flex items-center gap-3 text-sm text-muted transition-colors duration-200 hover:text-text"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 transition-all duration-200 group-hover:border-primary/30 group-hover:bg-surface">
                  <Mail
                    size={15}
                    aria-hidden="true"
                    className="text-text"
                  />
                </span>

                <span className="break-all leading-5">
                  {site.contact.email}
                </span>

                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

              {/* Phone */}
              <a
                href={`tel:${site.contact.phoneInternational}`}
                className="group flex items-center gap-3 text-sm text-muted transition-colors duration-200 hover:text-text"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 transition-all duration-200 group-hover:border-primary/30 group-hover:bg-surface">
                  <Phone
                    size={15}
                    aria-hidden="true"
                    className="text-text"
                  />
                </span>

                <span className="leading-5">
                  {site.contact.phone}
                </span>

                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">

            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-text">
              Explore
            </h2>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-1">

              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-text"
                  >
                    <span className="size-1 rounded-full bg-muted/40 transition-all duration-200 group-hover:w-3 group-hover:bg-primary" />

                    {item.label}

                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}

            </ul>
          </nav>

          {/* Social links */}
          <div>

            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-text">
              Connect
            </h2>

            <p className="mb-5 max-w-xs text-sm leading-6 text-muted">
              Find me across the web and explore my work, projects and
              professional journey.
            </p>

            <ul className="flex flex-wrap gap-2.5">

              {socials.map((social) => {
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <BrandIcon icon={socialIcons[social.id]} />

                      <span>{social.label}</span>

                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        className="opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                );
              })}

            </ul>

            {/* Contact CTA */}
            <a
              href={`mailto:${site.contact.email}`}
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-text transition-colors duration-200 hover:text-primary"
            >
              Let&apos;s connect

              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Copyright */}
          <p className="text-xs leading-5 text-muted">
            © {year} {site.name}. All rights reserved.
          </p>

          {/* Bottom navigation */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted">

            <Link
              href="/"
              className="transition-colors duration-200 hover:text-text"
            >
              Home
            </Link>

            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-line"
            />

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Back to top"
            >
              Back to top

              <span className="flex size-7 items-center justify-center rounded-full border border-line bg-surface transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:bg-surface-2">
                <ArrowUp
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </span>
            </button>

          </div>
        </div>

      </div>
    </footer>
  );
}
