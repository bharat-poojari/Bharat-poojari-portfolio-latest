
import type { ReactNode } from "react";
import Link from "next/link";

type Crumb = {
  href: string;
  label: string;
};

type PageHeadProps = {
  chapter: string;
  title: string;
  lede: string;
  crumbs?: Crumb[];
  tone?: "blue" | "violet";
  children?: ReactNode;
};

export default function PageHead({
  chapter,
  title,
  lede,
  crumbs = [],
  tone = "blue",
  children,
}: PageHeadProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className={`drift absolute -right-24 -top-32 -z-10 size-96 rounded-full opacity-20 blur-3xl ${
          tone === "blue" ? "bg-blue" : "bg-violet"
        }`}
      />

      <div
        className="shell pb-8 sm:pb-10"
        style={{ paddingTop: "calc(var(--header-h, 68px) + 1vh)" }}
      >
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-text">
                Home
              </Link>
            </li>

            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-text"
                >
                  {crumb.label}
                </Link>
              </li>
            ))}

            <li aria-current="page" className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span>{title}</span>
            </li>
          </ol>
        </nav>

        <p
          className={`mb-3 text-xs font-semibold tracking-wide sm:text-sm ${
            tone === "blue" ? "text-blue" : "text-violet"
          }`}
        >
          {chapter}
        </p>

        <h1 className="h1">{title}</h1>

        <p className="lede mt-4 w-full !max-w-none leading-relaxed">
          {lede}
        </p>

        {children}
      </div>
    </header>
  );
}
