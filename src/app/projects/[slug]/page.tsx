
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Layers3,
  X,
} from "lucide-react";

import Architecture from "@/components/Architecture";
import Gallery from "@/components/Gallery";
import OnThisPage from "@/components/OnThisPage";

import { getProject, projects, relatedProjects } from "@/content/projects";
import { skills } from "@/content/skills";
import { createPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const HEADER_OFFSET = "calc(var(--header-h, 4rem) + 1rem)";

const listingHref = (params?: {
  category?: string;
  tech?: string;
}) => {
  const query = new URLSearchParams();

  if (params?.category) query.set("category", params.category);
  if (params?.tech) query.set("tech", params.tech);

  const search = query.toString();

  return `/projects${search ? `?${search}` : ""}#all-projects`;
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map((project) => ({
    slug: project.slug,
  }));

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createPageMetadata({
    title: project.name,
    description: project.tagline,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

/* --------------------------------------------------
   DOCUMENTATION CHAPTER
-------------------------------------------------- */

type ChapterProps = {
  id: string;
  title: string;
  children: ReactNode;
  open?: boolean;
  number?: string;
};

function Chapter({
  id,
  title,
  children,
  open = false,
  number,
}: ChapterProps) {
  return (
    <details
      id={id}
      open={open}
      style={{ scrollMarginTop: HEADER_OFFSET }}
      className="group border-b border-line py-5 first:border-t"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue [&::-webkit-details-marker]:hidden">
        {number && (
          <span className="w-7 shrink-0 font-mono text-xs text-blue/80">
            {number}
          </span>
        )}

        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold tracking-tight transition-colors group-hover:text-blue sm:text-lg">
            {title}
          </span>
        </span>

        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-blue/50 group-hover:text-blue group-open:rotate-180 group-open:border-blue/40 group-open:bg-blue/10 group-open:text-blue">
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </summary>

      <div className="mt-4 grid gap-4 pl-0 text-sm leading-6 text-muted sm:pl-11">
        {children}
      </div>
    </details>
  );
}

/* --------------------------------------------------
   REUSABLE LIST
-------------------------------------------------- */

function List({ items }: { items?: string[] }) {
  if (!items?.length) return null;

  return (
    <ul className="grid gap-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex items-start gap-3"
        >
          <span
            className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------
   HASH NAVIGATION
-------------------------------------------------- */

const openOnHash = `
(function () {
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;

    var element = document.getElementById(id);

    if (element && element.tagName === "DETAILS") {
      element.open = true;
    }
  }

  window.addEventListener("hashchange", openTarget);
  window.addEventListener("load", openTarget);
  openTarget();
})();
`;

/* --------------------------------------------------
   CASE STUDY PAGE
-------------------------------------------------- */

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex(
    (item) => item.slug === project.slug
  );

  const hasMultipleProjects = projects.length > 1;

  const previousProject = hasMultipleProjects
    ? projects[(index - 1 + projects.length) % projects.length]
    : null;

  const nextProject = hasMultipleProjects
    ? projects[(index + 1) % projects.length]
    : null;

  const related = relatedProjects(project);
  const hasResults = Boolean(project.results?.length);

  const toc = [
    { id: "overview", label: "Overview" },
    { id: "why", label: "Why I built it" },
    { id: "problem", label: "The problem" },
    { id: "objectives", label: "Objectives & solution" },
    { id: "architecture", label: "Architecture" },
    { id: "workflow", label: "System workflow" },
    { id: "features", label: "Core features" },
    { id: "implementation", label: "Implementation" },
    { id: "decisions", label: "Technical decisions" },
    ...(project.database
      ? [{ id: "database", label: "Data storage" }]
      : []),
    ...(project.handled?.length
      ? [{ id: "challenges", label: "Challenges" }]
      : []),
    { id: "testing", label: "Testing & results" },
    { id: "performance", label: "Performance" },
    ...(project.learned?.length
      ? [{ id: "learned", label: "What I learned" }]
      : []),
    { id: "future", label: "Future improvements" },
  ];

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: openOnHash }} />

      {/* ==================================================
          COMPACT PROJECT HERO
      ================================================== */}

      <header className="shell pt-[calc(var(--header-h,68px)_+_1vh)]">
        <div className="relative overflow-hidden border-b border-line pb-7 pt-4 sm:pb-9 sm:pt-6">
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-blue/[0.07] blur-3xl"
          />

          <nav
            aria-label="Breadcrumb"
            className="relative mb-5 flex flex-wrap items-center gap-2 text-xs text-muted"
          >
            <Link
              href="/"
              className="transition-colors hover:text-blue"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <Link
              href="/projects"
              className="transition-colors hover:text-blue"
            >
              Projects
            </Link>

            <span aria-hidden="true">/</span>

            <span className="font-medium text-foreground">
              {project.name}
            </span>
          </nav>

          <div className="relative grid min-w-0 gap-4">
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue/25 bg-blue/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue">
                  {project.category}
                </span>

                <span className="text-xs text-muted">
                  Project case study
                </span>
              </div>

              <h1 className="h1 max-w-4xl font-display font-bold leading-[1.08] tracking-tight">
                {project.name}
                <span className="text-blue">.</span>
              </h1>

              <p className="lede mt-3 block w-full max-w-none text-sm leading-7 sm:text-base">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                  aria-label={`Open live demonstration of ${project.name}`}
                >
                  Live demo
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-4 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/50 hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                  aria-label={`View ${project.name} GitHub repository`}
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Technology stack */}
          {project.stack?.length > 0 && (
            <div className="relative mt-4 border-t border-line/70 pt-3">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                <Layers3 size={13} className="text-blue" />
                Built with
              </div>

              <ul
                className="flex max-w-full flex-nowrap gap-2 overflow-x-auto pb-1 scrollbar-thin"
                aria-label="Technology stack"
              >
                {project.stack.map((name) => {
                  const skill = skills.find(
                    (item) =>
                      item.name === name ||
                      item.name.startsWith(`${name} (`)
                  );

                  return (
                    <li
                      key={name}
                      className="flex items-center gap-1"
                    >
                      <Link
                        href={listingHref({ tech: name })}
                        title={`See projects using ${name}`}
                        className="whitespace-nowrap rounded-full border border-line/80 px-3 py-1.5 text-[10px] font-medium text-muted transition-all hover:border-blue/50 hover:bg-blue/5 hover:text-blue"
                      >
                        {name}
                      </Link>

                      {skill && (
                        <Link
                          href={`/skills?skill=${encodeURIComponent(skill.id)}`}
                          title={`About my ${name} skills`}
                          aria-label={`About my ${name} skills`}
                          className="grid size-6 place-items-center rounded-full text-muted transition-colors hover:bg-blue/10 hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                        >
                          <ArrowUpRight size={12} />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {project.note && (
            <p className="relative mt-4 max-w-3xl border-l-2 border-blue/40 pl-3 text-xs leading-6 text-muted">
              {project.note}
            </p>
          )}

        </div>
      </header>

      {/* ==================================================
          SCREENSHOT GALLERY
      ================================================== */}

      {project.shots?.length > 0 && (
        <section
          className="shell mx-auto mt-6 w-full sm:mt-8"
          aria-label={`${project.name} project gallery`}
        >
          <Gallery
            key={project.slug}
            name={project.name}
            slug={project.slug}
            shots={project.shots}
          />
        </section>
      )}

      {/* ==================================================
          DOCUMENTATION
      ================================================== */}

      <section
        className="shell mx-auto mt-12 w-full sm:mt-16"
        aria-label="Project case study content"
      >
        {/* Documentation heading */}
        <div className="relative mb-8 overflow-hidden border-b border-line pb-6 sm:mb-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-10 size-40 rounded-full bg-blue/[0.06] blur-3xl"
          />

          <div className="relative">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue sm:text-xs">
              <span className="h-px w-6 bg-blue" />
              Project documentation
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Behind the build
                  <span className="text-blue">.</span>
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                  Explore the thinking, architecture, development process,
                  technical decisions, and lessons behind this project.
                </p>
              </div>

              <span className="hidden shrink-0 font-mono text-xs text-muted sm:block">
                CASE STUDY / {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
          {/* Main documentation column */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <Chapter
              id="overview"
              title="Overview"
              number="01"
              open
            >
              <p className="max-w-3xl">{project.overview}</p>
            </Chapter>

            <Chapter
              id="why"
              title="Why I built it"
              number="02"
              open
            >
              <p className="max-w-3xl">{project.why}</p>
            </Chapter>

            <Chapter
              id="problem"
              title="The problem"
              number="03"
              open
            >
              <p className="max-w-3xl">{project.problem}</p>

              <div className="relative mt-1 border-l-2 border-blue/40 py-1 pl-4">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue">
                  Target users
                </p>
                <p className="text-sm leading-7 text-foreground/80">
                  {project.users}
                </p>
              </div>
            </Chapter>

            <Chapter
              id="objectives"
              title="Objectives and solution"
              number="04"
            >
              <div>
                <h3 className="mb-3 font-semibold text-foreground">
                  Project objectives
                </h3>
                <List items={project.objectives} />
              </div>

              <div className="border-l-2 border-blue/40 py-1 pl-4">
                <h3 className="mb-2 font-semibold text-foreground">
                  Proposed solution
                </h3>
                <p>{project.solution}</p>
              </div>
            </Chapter>

            {/* Architecture */}
            <section
              id="architecture"
              style={{ scrollMarginTop: HEADER_OFFSET }}
              className="my-8 sm:my-10"
              aria-labelledby="architecture-heading"
            >
              <div className="mb-5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                  System design / 05
                </p>

                <h2
                  id="architecture-heading"
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Architecture
                  <span className="text-blue">.</span>
                </h2>

                <p className="mt-2 max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-xs leading-6 text-muted">
                  A visual representation of the major components and how
                  they connect throughout the system.
                </p>
              </div>

              <div className="relative mx-auto max-w-4xl overflow-x-auto overflow-y-hidden rounded-xl border border-line/70 bg-surface-2/30 p-2 sm:p-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(currentColor 0.7px, transparent 0.7px)",
                    backgroundSize: "18px 18px",
                  }}
                />

                <div className="relative mx-auto w-full origin-top scale-[0.92] text-xs [&_*]:text-xs">
                  <Architecture nodes={project.architecture} />
                </div>
              </div>
            </section>

            <Chapter
              id="workflow"
              title="System workflow"
              number="06"
              open
            >
              <ol className="grid gap-3">
                {project.workflow.map((step, i) => (
                  <li
                    key={`${i}-${step}`}
                    className="group/step flex items-start gap-4"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-blue/25 bg-blue/10 font-mono text-xs font-bold text-blue transition-all group-hover/step:bg-blue group-hover/step:text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 pt-1 text-xs leading-6 sm:text-sm">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </Chapter>

            <Chapter
              id="features"
              title="Core features"
              number="07"
              open
            >
              <div className="grid gap-x-6 sm:grid-cols-2">
                {project.features.map((feature, i) => (
                  <div
                    key={feature.name}
                    className="border-b border-line/70 py-4 first:pt-0 sm:nth-[2]:pt-0"
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <span className="font-mono text-[10px] text-blue">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <h3 className="font-semibold text-foreground">
                        {feature.name}
                      </h3>
                    </div>

                    <p className="text-sm leading-7 text-muted">
                      {feature.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Chapter>

            <Chapter
              id="implementation"
              title="Implementation details"
              number="08"
            >
              <List items={project.implementation} />
            </Chapter>

            <Chapter
              id="decisions"
              title="Technical decisions"
              number="09"
            >
              <List items={project.decisions} />
            </Chapter>

            {project.database && (
              <Chapter
                id="database"
                title="Data storage"
                number="10"
              >
                <p className="max-w-3xl">{project.database}</p>
              </Chapter>
            )}

            {project.handled?.length > 0 && (
              <Chapter
                id="challenges"
                title="Challenges and solutions"
                number="11"
              >
                <div className="grid gap-6">
                  {project.handled.map((item, i) => (
                    <div
                      key={`${i}-${item.challenge}`}
                      className="relative border-l border-line pl-5 transition-colors hover:border-blue"
                    >
                      <span className="absolute -left-[5px] top-1 size-2 rounded-full bg-blue" />

                      <h3 className="font-semibold text-foreground">
                        {item.challenge}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-muted">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </Chapter>
            )}

            <Chapter
              id="testing"
              title="Testing and results"
              number="12"
              open={hasResults}
            >
              <p className="max-w-3xl">{project.testing}</p>

              {hasResults && (
                <div className="mt-2">
                  <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Test results
                    </h3>

                    <span className="font-mono text-xs text-muted">
                      {project.results!.length} checks
                    </span>
                  </div>

                  <ul className="divide-y divide-line/70">
                    {project.results!.map((result, i) => {
                      const passed = result.outcome === "Pass";

                      return (
                        <li
                          key={`${i}-${result.check}`}
                          className="grid gap-2 py-4 sm:grid-cols-[110px_minmax(0,1fr)] sm:items-start"
                        >
                          <span
                            className={`inline-flex w-fit items-center gap-1.5 text-xs font-bold ${
                              passed ? "text-good" : "text-bad"
                            }`}
                          >
                            {passed ? (
                              <Check size={14} />
                            ) : (
                              <X size={14} />
                            )}
                            {result.outcome}
                          </span>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground">
                              {result.check}
                            </p>

                            <p className="mt-1 text-sm leading-7 text-muted">
                              {result.note}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </Chapter>

            <Chapter
              id="performance"
              title="Performance"
              number="13"
            >
              <p className="max-w-3xl">{project.performance}</p>
            </Chapter>

            {project.learned?.length > 0 && (
              <Chapter
                id="learned"
                title="What I learned"
                number="14"
              >
                <List items={project.learned} />
              </Chapter>
            )}

            <Chapter
              id="future"
              title="Future improvements"
              number="15"
            >
              <List items={project.future} />
            </Chapter>

            {/* Closing note */}
            <div className="relative mt-10 overflow-hidden border-y border-line py-7 sm:py-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-full bg-blue/[0.07] blur-3xl"
              />

              <p className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                End of documentation
              </p>

              <h3 className="relative mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
                Thanks for exploring {project.name}.
              </h3>

              <p className="relative mt-2 max-w-xl text-sm leading-7 text-muted">
                Explore the source code or continue browsing other projects
                to see more of my development work.
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition-colors hover:border-blue/50 hover:text-blue"
                  >
                    View source code
                    <ArrowUpRight size={13} />
                  </a>
                )}

                <Link
                  href="/projects"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-blue/10 px-4 py-2 text-xs font-semibold text-blue transition-colors hover:bg-blue/15"
                >
                  Explore projects
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>

          {/* Sticky, scroll-aware documentation index */}
          <OnThisPage items={toc} topOffset={HEADER_OFFSET} />

      {/* ==================================================
          RELATED PROJECTS
      ================================================== */}

      {related.length > 0 && (
        <section
          className="shell mx-auto mt-16 w-full sm:mt-20 lg:col-start-2 lg:row-start-2"
          aria-labelledby="related-heading"
        >
          <div className="mb-7 border-b border-line pb-5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
              Explore more
            </p>

            <h2
              id="related-heading"
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Related projects
              <span className="text-blue">.</span>
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
              More projects with related technologies, ideas, or development
              approaches.
            </p>
          </div>

          <ul className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <li
                key={item.slug}
                className="group border-b border-line"
              >
                <Link
                  href={`/projects/${item.slug}`}
                  className="flex items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="font-mono text-xs text-blue/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold transition-colors group-hover:text-blue">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-muted">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ==================================================
          PREVIOUS / NEXT PROJECTS
      ================================================== */}

      {previousProject && nextProject && (
        <nav
          aria-label="Project navigation"
          className="shell mx-auto mt-14 w-full border-t border-line pt-7 sm:mt-16 lg:col-start-2 lg:row-start-3"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              Keep exploring <span className="ml-2 font-mono font-normal tracking-normal text-subtle">{index + 1} / {projects.length}</span>
            </p>

            <Link
              href="/projects"
              className="text-xs font-semibold text-muted transition-colors hover:text-blue"
            >
              All projects
              <ArrowUpRight
                size={12}
                className="ml-1 inline-block"
              />
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-line px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-x-1 hover:border-blue/50 hover:bg-blue/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              <ArrowLeft
                size={14}
                className="shrink-0 text-muted transition-colors group-hover:text-blue"
              />

              <span className="min-w-0">
                <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                  Previous project
                </span>

                <span className="mt-0.5 block max-w-[min(55vw,15rem)] truncate text-xs font-semibold text-foreground">
                  {previousProject.name}
                </span>
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-line px-3.5 py-2.5 text-right transition-all duration-200 hover:translate-x-1 hover:border-blue/50 hover:bg-blue/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              <span className="min-w-0">
                <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                  Next project
                </span>

                <span className="mt-0.5 block max-w-[min(55vw,15rem)] truncate text-xs font-semibold text-foreground">
                  {nextProject.name}
                </span>
              </span>

              <ArrowRight
                size={14}
                className="shrink-0 text-muted transition-colors group-hover:text-blue"
              />
            </Link>
          </div>
        </nav>
      )}

      </div>
      </section>

    </>
  );
}
