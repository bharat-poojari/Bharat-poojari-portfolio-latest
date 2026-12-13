
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileBadge,
  FileText,
  Hash,
  Layers3,
  List,
  LayoutGrid,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  X,
} from "lucide-react";

import { certifications } from "@/content/certifications";
import DocViewer from "./DocViewer";

/* ------------------------------------------------------------------ */
/* TYPES & CONSTANTS                                                   */
/* ------------------------------------------------------------------ */

type Certificate = (typeof certifications)[number];

type SortKey = "listed" | "newest" | "oldest" | "az";
type ViewMode = "list" | "grid";
type TabKey = "overview" | "skills" | "impact";

type CertificateExtras = {
  verifyUrl?: string;
  url?: string;
};

const HEADER_OFFSET = "calc(var(--header-h, 4rem) + 1.5rem)";

const categories = [
  "All",
  ...Array.from(new Set(certifications.map((c) => c.category))),
];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "listed", label: "As listed" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "Title A–Z" },
];

const tabs: {
  key: TabKey;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { key: "overview", label: "Overview", icon: BookOpen },
  { key: "skills", label: "Skills", icon: Wrench },
  { key: "impact", label: "Impact", icon: Target },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

const toTime = (value: string) => {
  const time = Date.parse(value);
  return Number.isNaN(time) ? 0 : time;
};

const yearOf = (value: string) => {
  const time = Date.parse(value);
  return Number.isNaN(time)
    ? ""
    : String(new Date(time).getFullYear());
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getDocUrl = (doc: unknown): string | null => {
  if (!doc) return null;

  if (typeof doc === "string") return doc;

  if (typeof doc === "object") {
    const record = doc as Record<string, unknown>;

    for (const key of ["download", "src", "url", "href", "file", "path"]) {
      if (typeof record[key] === "string") {
        return record[key] as string;
      }
    }
  }

  return null;
};

const getExtension = (url: string | null) => {
  if (!url) return "FILE";

  const clean = url.split(/[?#]/)[0];
  const ext = clean.includes(".") ? clean.split(".").pop() : "";

  return ext && ext.length <= 5
    ? ext.toUpperCase()
    : "FILE";
};

/* ------------------------------------------------------------------ */
/* REVEAL                                                              */
/* ------------------------------------------------------------------ */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${Math.min(delay, 300)}ms`,
      }}
      className={`
        transition-all duration-700 ease-out
        motion-reduce:transition-none
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DOWNLOAD ACTIONS                                                    */
/* ------------------------------------------------------------------ */

function DocActions({
  certificate,
}: {
  certificate: Certificate;
}) {
  const url = getDocUrl(certificate.document);

  const extras = certificate as Certificate & CertificateExtras;

  const verifyUrl = extras.verifyUrl ?? extras.url ?? certificate.verify;

  if (!url && !verifyUrl) return null;

  const fileName = `${slugify(certificate.title)}.pdf`;

  return (
    <div className="flex flex-wrap items-center gap-2">

      {url && (
        <>
          <a
            href={url}
            download={fileName}
            aria-label={`Download ${certificate.title} PDF`}
            className="
              group inline-flex items-center justify-center
              gap-2.5 rounded-xl bg-violet px-4 py-3
              text-sm font-semibold text-white
              shadow-lg shadow-violet/20
              transition-all duration-300
              hover:-translate-y-0.5
              hover:shadow-xl hover:shadow-violet/30
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-violet
              focus-visible:ring-offset-2
              focus-visible:ring-offset-background
            "
          >
            <Download
              size={16}
              className="transition-transform group-hover:translate-y-0.5"
            />

            <span>Download PDF</span>
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Preview ${certificate.title}`}
            className="
              inline-flex items-center gap-2 rounded-xl
              border border-line bg-background px-4 py-3
              text-sm font-semibold text-muted
              transition-all duration-300
              hover:border-violet/40 hover:text-violet
            "
          >
            <ExternalLink size={15} />
            Preview
          </a>
        </>
      )}

      {verifyUrl && (
        <a
          href={verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${certificate.title}`}
          className="
            inline-flex items-center gap-2 rounded-xl
            border border-line bg-background px-4 py-3
            text-sm font-semibold text-muted
            transition-all duration-300
            hover:border-violet/40 hover:text-violet
          "
        >
          <ShieldCheck size={15} />
          Verify
        </a>
      )}

    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DETAIL COMPONENTS                                                   */
/* ------------------------------------------------------------------ */

function Detail({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line/70 bg-background/40 p-4">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted">
        {label}
      </p>

      <div className="text-sm leading-6 text-foreground">
        {children}
      </div>
    </div>
  );
}

function TagList({
  items,
  accent = false,
}: {
  items: string[];
  accent?: boolean;
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`
            rounded-lg px-3 py-1.5 text-xs font-medium
            ${
              accent
                ? "border border-violet/20 bg-violet/10 text-violet"
                : "border border-line bg-panel text-muted"
            }
          `}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* STAT                                                                */
/* ------------------------------------------------------------------ */

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Award;
  value: number;
  label: string;
}) {
  return (
    <div
      className="
        flex items-center gap-3 rounded-2xl
        border border-line bg-panel/80 p-4
        transition-all duration-300
        hover:-translate-y-1 hover:border-violet/30
      "
    >
      <span className="
        flex h-10 w-10 shrink-0 items-center
        justify-center rounded-xl bg-violet/10 text-violet
      ">
        <Icon size={18} />
      </span>

      <div className="min-w-0">
        <p className="font-display text-2xl font-bold leading-none tabular-nums">
          {value}
        </p>

        <p className="mt-1 text-xs font-medium text-muted">
          {label}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CERTIFICATE CARD                                                    */
/* ------------------------------------------------------------------ */

function CertCard({
  certificate,
  index,
  view,
}: {
  certificate: Certificate;
  index: number;
  view: ViewMode;
}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabKey>("overview");
  const [copied, setCopied] = useState(false);
  const panelId = `${certificate.id}-details`;
  const year = yearOf(certificate.date);
  const extras = certificate as Certificate & CertificateExtras;
  const verifyUrl = extras.verifyUrl ?? extras.url ?? certificate.verify;

  useEffect(() => {
    const run = () => {
      if (window.location.hash.slice(1) !== certificate.id) return;
      setOpen(true);
      document.getElementById(certificate.id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };
    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [certificate.id]);

  const copyCredential = async () => {
    if (!certificate.credentialId) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      id={certificate.id}
      style={{ scrollMarginTop: HEADER_OFFSET }}
      className={`group relative min-w-0 overflow-hidden rounded-2xl border border-line bg-panel transition-all duration-300 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/5 lg:rounded-3xl ${view === "grid" ? "h-full" : ""}`} 
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-violet to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className={`grid min-w-0 ${view === "list" ? "lg:grid-cols-[minmax(260px,0.82fr)_minmax(0,1.18fr)]" : "grid-cols-1"}`}>
        {/* LEFT: certificate preview, download, and vertical detail switcher */}
        <div
          className={`flex min-w-0 flex-col gap-4 bg-gradient-to-br from-background/80 to-background/30 ${
            view === "grid"
              ? "p-3 sm:p-4"
              : "p-4 sm:p-6 lg:border-r lg:border-line"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-muted">
              <FileBadge size={14} className="text-violet" /> CERTIFICATE PREVIEW
            </span>
            <span className="font-display text-xs font-semibold tabular-nums text-muted/60">{String(index + 1).padStart(2, "0")}</span>
          </div>

          <div className="relative w-full overflow-hidden rounded-xl border border-line bg-surface-2 shadow-inner ring-1 ring-black/5">
            <div className={`relative w-full ${view === "grid" ? "aspect-[1.414/1]" : "aspect-[4/3] sm:aspect-[1.414/1]"}`}>
              {certificate.document ? (
                <div className="absolute inset-0 [&>*]:h-full [&>*]:w-full">
                  <DocViewer doc={certificate.document} />
                </div>
              ) : (
                <div className="absolute inset-0 grid place-items-center p-6 text-center">
                  <div>
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-background text-violet"><FileBadge size={24} /></div>
                    <p className="text-sm font-semibold">Certificate preview unavailable</p>
                    <p className="mt-2 text-xs leading-5 text-muted">The certificate document has not been added yet.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Download is directly below the certificate image. */}
          <div className="flex flex-wrap items-center gap-2">
            <DocActions certificate={certificate} />
          </div>

          <div className="mt-1 border-t border-line pt-4">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-3 rounded-lg py-1 text-left text-sm font-semibold transition-colors hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              <span className="inline-flex items-center gap-2"><Sparkles size={16} className="text-violet" /> What it covers</span>
              <ChevronDown size={17} className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>

            <div id={panelId} aria-hidden={!open} className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="min-h-0 overflow-hidden">
                <div role="tablist" aria-label={`${certificate.title} details`} className="flex flex-col gap-1">
                  {tabs.map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={tab === key}
                      tabIndex={open ? 0 : -1}
                      onClick={() => setTab(key)}
                      className={`inline-flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-all ${tab === key ? "bg-violet text-white shadow-md shadow-violet/20" : "text-muted hover:bg-violet/10 hover:text-violet"}`}
                    >
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: certificate information and expanded content. */}
        <div
          className={`flex min-w-0 flex-col ${
            view === "grid" ? "p-4 sm:p-5" : "p-5 sm:p-7 lg:p-8"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-violet"><Layers3 size={12} />{certificate.category}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-background/60 px-3 py-1.5 text-[11px] font-medium text-muted"><CalendarDays size={13} />{certificate.date}</span>
          </div>

          <div className="mt-5">
            <h3 className={`font-display font-bold leading-snug tracking-tight transition-colors group-hover:text-violet ${view === "grid" ? "text-lg" : "text-xl sm:text-2xl"}`}>{certificate.title}</h3>
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-line/70 bg-background/40 p-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet"><Building2 size={18} /></span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Issued by</p>
                <p className="mt-1 text-sm font-semibold">{certificate.issuer}{year && <span className="ml-2 font-normal text-muted">· {year}</span>}</p>
              </div>
            </div>
          </div>

          {(certificate.enrollmentDate || certificate.duration || certificate.grade) && (
            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-line/70 bg-background/40 p-3.5 text-xs">
              {certificate.enrollmentDate && (
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Date joined</dt>
                  <dd className="mt-1 font-medium">{certificate.enrollmentDate}</dd>
                </div>
              )}
              {certificate.duration && (
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Duration</dt>
                  <dd className="mt-1 font-medium">{certificate.duration}</dd>
                </div>
              )}
              {certificate.grade && (
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Grade</dt>
                  <dd className="mt-1 font-medium">{certificate.grade}</dd>
                </div>
              )}
            </dl>
          )}

          {certificate.skills.length > 0 && (
            <div className="mt-5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-muted">Key skills</p>
              <TagList items={certificate.skills.slice(0, 6)} />
            </div>
          )}

          {certificate.credentialId && (
            <div className="mt-5 flex min-w-0 items-center gap-3 rounded-xl border border-line bg-background/70 p-3.5">
              <Hash size={16} className="shrink-0 text-violet" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-wider text-muted">CREDENTIAL ID</p>
                <code className="mt-1 block break-all text-xs">{certificate.credentialId}</code>
              </div>
              <button type="button" onClick={copyCredential} aria-label={copied ? "Credential ID copied" : "Copy credential ID"} className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-all ${copied ? "border-violet bg-violet text-white" : "border-line bg-panel text-muted hover:border-violet/40 hover:text-violet"}`}>
                {copied ? <Check size={13} /> : <Copy size={13} />}<span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          )}

          {verifyUrl && (
            <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-2 text-xs font-semibold text-violet transition-colors hover:text-foreground"><ShieldCheck size={14} /> Verify credential <ExternalLink size={12} /></a>
          )}

          {/* Expanded details live in the right column, beside the image and vertical tabs. */}
          <div className={`grid transition-all duration-300 ease-out ${open ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="min-h-0 overflow-hidden">
              <div role="tabpanel" className="border-t border-line pt-5">
                {tab === "overview" && (
                  <div className="grid gap-3 xl:grid-cols-2">
                    <Detail label="Learning objective">{certificate.objectives}</Detail>
                    <Detail label="Topics covered"><TagList items={certificate.topics} /></Detail>
                  </div>
                )}
                {tab === "skills" && (
                  <Detail label="Skills developed"><TagList items={certificate.skills} accent /></Detail>
                )}
                {tab === "impact" && (
                  <div className="grid gap-3 xl:grid-cols-2">
                    <Detail label="Practical applications">{certificate.applications}</Detail>
                    <Detail label="Why it is relevant">{certificate.relevance}</Detail>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center gap-2 border-t border-line pt-5 text-xs text-muted">
            <CheckCircle2 size={15} className="shrink-0 text-violet" />
            <span>Part of my continuous learning journey</span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN CERTIFICATION GALLERY                                          */
/* ------------------------------------------------------------------ */

export default function CertGallery() {

  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("listed");
  const [view, setView] = useState<ViewMode>("list");

  const [hydrated, setHydrated] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);

  /* Statistics */

  const stats = useMemo(
    () => ({
      total: certifications.length,

      categories: new Set(
        certifications.map((c) => c.category)
      ).size,

      issuers: new Set(
        certifications.map((c) => c.issuer)
      ).size,

      skills: new Set(
        certifications.flatMap((c) => c.skills)
      ).size,
    }),
    []
  );

  /* Category counts */

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      All: certifications.length,
    };

    certifications.forEach((c) => {
      map[c.category] = (map[c.category] ?? 0) + 1;
    });

    return map;
  }, []);

  /* Search, filter and sort */

  const results = useMemo(() => {

    const q = query.trim().toLowerCase();

    const list = certifications.filter((c) => {

      if (filter !== "All" && c.category !== filter) {
        return false;
      }

      if (!q) return true;

      return [
        c.title,
        c.issuer,
        c.category,
        ...c.skills,
        ...c.topics,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);

    });

    if (sort === "listed") return list;

    return [...list].sort((a, b) => {

      if (sort === "az") {
        return a.title.localeCompare(b.title);
      }

      const diff = toTime(b.date) - toTime(a.date);

      return sort === "newest" ? diff : -diff;

    });

  }, [filter, query, sort]);

  const isFiltered =
    filter !== "All" || query.trim() !== "";

  /* Reset */

  const resetAll = useCallback(() => {
    setFilter("All");
    setQuery("");
    setSort("listed");
  }, []);

  /* URL hydration */

  useEffect(() => {

    const p = new URLSearchParams(window.location.search);

    const cat = p.get("category");

    if (cat && categories.includes(cat)) {
      setFilter(cat);
    }

    const q = p.get("q");

    if (q) setQuery(q);

    const s = p.get("sort");

    if (s === "newest" || s === "oldest" || s === "az") {
      setSort(s);
    }

    if (p.get("view") === "grid") {
      setView("grid");
    }

    setHydrated(true);

  }, []);

  /* URL synchronization */

  useEffect(() => {

    if (!hydrated) return;

    const p = new URLSearchParams();

    if (filter !== "All") {
      p.set("category", filter);
    }

    if (query.trim()) {
      p.set("q", query.trim());
    }

    if (sort !== "listed") {
      p.set("sort", sort);
    }

    if (view !== "list") {
      p.set("view", view);
    }

    const qs = p.toString();

    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`
    );

  }, [hydrated, filter, query, sort, view]);

  /* Keyboard shortcut */

  useEffect(() => {

    const onKey = (event: KeyboardEvent) => {

      const target = event.target as HTMLElement | null;

      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }

    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };

  }, []);

  /* ---------------------------------------------------------------- */
  /* RENDER                                                           */
  /* ---------------------------------------------------------------- */

  return (

    <section
      className="
        shell relative mt-8 space-y-8
        pb-0 pt-4 sm:mt-10 sm:space-y-10
      "
      aria-label="My certifications"
    >

      {/* Background */}

      <div
        aria-hidden
        className="
          pointer-events-none absolute -top-20
          left-1/2 -z-10 h-80
          w-[min(90vw,60rem)]
          -translate-x-1/2 rounded-full
          bg-violet/10 blur-3xl
        "
      />

      
      {/* ========================================================== */}
      {/* NORMAL SEARCH & FILTER SECTION                              */}
      {/* ========================================================== */}

      <Reveal delay={100}>

        <div className="space-y-5">

          <div className="
            flex flex-col gap-3
            lg:flex-row lg:items-center lg:justify-between
          ">

            <div>

              <p className="
                text-[10px] font-bold
                tracking-[0.18em] text-violet
              ">
                EXPLORE MY JOURNEY
              </p>

              <h2 className="
                mt-2 font-display text-2xl
                font-bold tracking-tight sm:text-3xl
              ">
                Learning & Achievements
                <span className="text-violet">.</span>
              </h2>

            </div>

            <p className="text-sm text-muted">
              Explore my verified learning experiences.
            </p>

          </div>

          {/* Search + Sort */}

          <div className="
            grid gap-3
            md:grid-cols-[minmax(0,1fr)_200px_auto]
          ">

            {/* Search */}

            <label className="relative block min-w-0">

              <span className="sr-only">
                Search certificates
              </span>

              <Search
                size={17}
                className="
                  pointer-events-none absolute
                  left-4 top-1/2 -translate-y-1/2
                  text-muted
                "
              />

              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setQuery("");
                    e.currentTarget.blur();
                  }
                }}
                placeholder="Search certificates, skills, topics..."
                className="
                  h-12 w-full rounded-xl
                  border border-line bg-panel
                  pl-11 pr-11 text-sm
                  text-foreground outline-none
                  transition-all
                  placeholder:text-muted/70
                  focus:border-violet
                  focus:ring-2 focus:ring-violet/20
                "
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="
                    absolute right-3 top-1/2
                    flex h-8 w-8 -translate-y-1/2
                    items-center justify-center
                    rounded-lg text-muted
                    hover:bg-violet/10 hover:text-violet
                  "
                >
                  <X size={15} />
                </button>
              )}

            </label>

            {/* Sort */}

            <label className="relative">

              <span className="sr-only">
                Sort certificates
              </span>

              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as SortKey)
                }
                className="
                  h-12 w-full appearance-none
                  rounded-xl border border-line
                  bg-panel px-4 pr-10
                  text-sm font-medium
                  text-foreground outline-none
                  focus:border-violet
                  focus:ring-2 focus:ring-violet/20
                "
              >
                {sortOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="
                  pointer-events-none absolute
                  right-4 top-1/2 -translate-y-1/2
                  text-muted
                "
              />

            </label>

            {/* View toggle */}

            <div
              role="group"
              aria-label="Certificate layout"
              className="
                flex items-center gap-1
                rounded-xl border border-line
                bg-panel p-1
              "
            >

              <button
                type="button"
                aria-label="List view"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={`
                  flex h-10 flex-1 items-center
                  justify-center gap-2 rounded-lg
                  px-3 text-xs font-semibold transition-all

                  ${
                    view === "list"
                      ? "bg-violet text-white"
                      : "text-muted hover:text-violet"
                  }
                `}
              >
                <List size={16} />
                List
              </button>

              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={`
                  flex h-10 flex-1 items-center
                  justify-center gap-2 rounded-lg
                  px-3 text-xs font-semibold transition-all

                  ${
                    view === "grid"
                      ? "bg-violet text-white"
                      : "text-muted hover:text-violet"
                  }
                `}
              >
                <LayoutGrid size={16} />
                Grid
              </button>

            </div>

          </div>

          {/* Categories */}

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >

            {categories.map((category) => {

              const active = filter === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`
                    inline-flex items-center gap-2
                    rounded-full border px-4 py-2.5
                    text-xs font-semibold
                    transition-all duration-200

                    ${
                      active
                        ? "border-violet bg-violet text-white shadow-lg shadow-violet/20"
                        : "border-line bg-panel text-muted hover:border-violet/40 hover:text-violet"
                    }
                  `}
                >

                  {category}

                  <span className={`
                    rounded-full px-1.5 py-0.5
                    text-[10px] tabular-nums

                    ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-background text-muted"
                    }
                  `}>
                    {counts[category] ?? 0}
                  </span>

                </button>
              );

            })}

          </div>

        </div>

      </Reveal>

      {/* ========================================================== */}
      {/* RESULTS BAR                                                 */}
      {/* ========================================================== */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-3
        border-b border-line pb-4
      ">

        <p className="text-sm text-muted" aria-live="polite">

          Showing{" "}

          <span className="font-bold text-foreground">
            {results.length}
          </span>

          {" "}of{" "}

          <span className="font-semibold text-foreground">
            {certifications.length}
          </span>

          {" "}

          {certifications.length === 1
            ? "certificate"
            : "certificates"}

          {filter !== "All" && (
            <>
              {" "}in{" "}
              <span className="font-semibold text-foreground">
                {filter}
              </span>
            </>
          )}

          {query.trim() && (
            <>
              {" "}for{" "}
              <span className="font-semibold text-foreground">
                "{query.trim()}"
              </span>
            </>
          )}

        </p>

        {(isFiltered || sort !== "listed") && (

          <button
            type="button"
            onClick={resetAll}
            className="
              inline-flex items-center gap-2
              text-xs font-semibold text-violet
              transition-colors hover:text-foreground
            "
          >
            <RotateCcw size={13} />
            Reset filters
          </button>

        )}

      </div>

      {/* ========================================================== */}
      {/* CONSISTENT CERTIFICATION PRESENTATION                       */}
      {/* ========================================================== */}

      {results.length > 0 ? (

        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
              : "grid grid-cols-1 gap-6 lg:gap-7"
          }
        >
          {results.map((certificate, index) => (
            <Reveal key={certificate.id} delay={(index % 3) * 60} className={view === "grid" ? "min-w-0 h-full" : "min-w-0"}>
              <CertCard certificate={certificate} index={index} view={view} />
            </Reveal>
          ))}
        </div>
      ) : (

        /* Empty state */

        <div className="
          rounded-3xl border border-dashed
          border-line bg-panel px-5 py-20
          text-center
        ">

          <div className="
            mx-auto mb-5 flex h-16 w-16
            items-center justify-center
            rounded-2xl border border-line
            bg-background text-violet
          ">
            <FileText size={28} />
          </div>

          <h3 className="
            font-display text-xl font-bold
          ">
            No certificates found
          </h3>

          <p className="
            mx-auto mt-3 max-w-sm
            text-sm leading-6 text-muted
          ">
            Nothing matches your current search or category.
            Try different keywords or clear your filters.
          </p>

          <button
            type="button"
            onClick={resetAll}
            className="
              mt-6 inline-flex items-center
              gap-2 rounded-xl bg-violet
              px-5 py-3 text-sm font-semibold
              text-white transition-all
              hover:-translate-y-0.5
            "
          >
            <RotateCcw size={15} />
            View all certificates
          </button>

        </div>

      )}

      {/* ========================================================== */}
      {/* FOOTER                                                      */}
      {/* ========================================================== */}

      {certifications.length > 0 && (

        <Reveal>

          <footer className="
            rounded-2xl border border-line
            bg-panel/60 px-5 py-5 text-center
          ">

            <div className="
              mb-3 flex items-center
              justify-center gap-2 text-violet
            ">
              <Sparkles size={16} />
              <span className="
                text-[10px] font-bold
                tracking-[0.18em]
              ">
                ALWAYS LEARNING
              </span>
            </div>

            <p className="
              mx-auto max-w-2xl
              text-sm leading-7 text-muted
            ">
              Each certificate represents a step in my learning
              journey, combining structured learning with
              practical knowledge and continuous improvement.
            </p>

          </footer>

        </Reveal>

      )}

    </section>

  );
}
