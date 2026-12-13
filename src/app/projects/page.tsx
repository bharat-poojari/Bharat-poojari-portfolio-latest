
"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Home,
  Sparkles,
  Star,
} from "lucide-react";

import ProjectPreview from "@/components/ProjectPreview";
import { projects, type ProjectImage } from "@/content/projects";

/* ============================================================
   TYPES & CONSTANTS
============================================================ */

type ProjectWithPreview = (typeof projects)[number] & {
  previewImage?: ProjectImage;
};

/**
 * Set --header-h in your global CSS to match your actual header height.
 * The page begins below the header with an additional 1vh gap.
 */
const HEADER_OFFSET = "calc(var(--header-h, 68px) + 1vh)";

const featuredProjects: ProjectWithPreview[] = projects
  .filter((project) => project.featured)
  .map((project) => ({
    ...project,
    previewImage: project.shots?.[0],
  }));

const pad = (value: number) => String(value).padStart(2, "0");

const hostOf = (url?: string) => {
  if (!url) return "";

  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/* ============================================================
   BUTTON STYLES
============================================================ */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const buttonPrimary = `group/btn inline-flex h-11 items-center justify-center gap-3 rounded-full bg-violet pl-5 pr-1.5 text-sm font-semibold text-white shadow-lg shadow-violet/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet/35 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`;

const buttonSecondary = `group/btn inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-panel px-5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/50 hover:bg-violet/5 hover:text-violet motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`;

/* ============================================================
   ANIMATIONS
============================================================ */

const styles = `
@keyframes project-preview-enter {
  from {
    opacity: 0;
    transform: translateY(12px) scale(.985);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@keyframes project-float {
  0%, 100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(18px, -20px, 0);
  }
}

.pj-preview-enter {
  animation: project-preview-enter .55s ease both;
}

.pj-float {
  animation: project-float 14s ease-in-out infinite;
}

.pj-tilt {
  transition: transform .2s ease-out;
  will-change: transform;
}

/* Keep the project selector pinned on the left while the showcase scrolls. */
.pj-project-selector {
  position: relative;
  min-width: 0;
}

@media (min-width: 1024px) {
  .pj-project-selector {
    position: sticky;
    top: var(--projects-sticky-top, 5rem);
    align-self: start;
    z-index: 20;
    max-height: calc(100vh - var(--projects-sticky-top, 5rem) - 1rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  }

  .pj-project-selector > div[role="tablist"] {
    padding-right: 0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pj-preview-enter,
  .pj-float {
    animation: none !important;
  }

  .pj-tilt {
    transition: none !important;
  }
}

`;

/* ============================================================
   REDUCED MOTION
============================================================ */

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReduced(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

/* ============================================================
   HERO
============================================================ */

function ProjectsHero() {
  return (
    <section
      className="relative mb-10 sm:mb-14"
      aria-labelledby="projects-heading"
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5"
      >
        <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <li>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md text-muted transition-colors hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              <Home size={14} aria-hidden="true" />
              Home
            </Link>
          </li>

          <li aria-hidden="true" className="text-muted/50">
            /
          </li>

          <li
            aria-current="page"
            className="font-semibold text-foreground"
          >
            Projects
          </li>
        </ol>
      </nav>

      <div className="w-full">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-3.5 py-1.5 text-xs font-semibold text-violet">
          <Sparkles size={14} aria-hidden="true" />
          Selected work &amp; creations
        </div>

        <h1
          id="projects-heading"
          className="h1 w-full font-display font-bold leading-tight tracking-tight"
        >
          Projects that{" "}
          <span className="bg-gradient-to-r from-violet via-blue to-violet bg-clip-text text-transparent">
            bring ideas to life.
          </span>
        </h1>

        <p className="mt-3 w-full text-sm leading-7 text-muted sm:text-base">
          A curated collection of my best work, exploring web development,
          modern technologies and practical software solutions. Each project
          is an idea turned into something functional.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   PREVIEW IMAGE
============================================================ */

function ProjectImagePreview({
  image,
  projectSlug,
  className = "",
}: {
  image?: ProjectImage;
  projectSlug: string;
  className?: string;
}) {
  if (!image) {
    return (
      <div
        role="img"
        aria-label="Project preview unavailable"
        className={`grid place-items-center bg-surface-2 text-muted ${className}`}
      >
        <FolderGit2 size={40} aria-hidden="true" />
      </div>
    );
  }

  return (
    <ProjectPreview
      image={image}
      projectSlug={projectSlug}
      className={className}
    />
  );
}

/* ============================================================
   TECHNOLOGY TAGS
============================================================ */

function TechnologyTags({
  items,
}: {
  items: string[];
}) {
  if (!items?.length) return null;

  return (
    <ul
      className="flex flex-wrap gap-2"
      aria-label="Technologies used"
    >
      {items.map((technology) => (
        <li
          key={technology}
          className="rounded-full border border-line bg-surface-2/60 px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-violet/40 hover:text-violet sm:text-xs"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   FEATURED SHOWCASE
============================================================ */

function FeaturedShowcase({
  items,
}: {
  items: ProjectWithPreview[];
}) {
  const [active, setActive] = useState(0);

  const previewRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reducedMotion = useReducedMotion();

  const project = items[active];

  const selectProject = useCallback(
    (index: number, moveFocus = false) => {
      if (!items.length) return;

      const nextIndex =
        ((index % items.length) + items.length) % items.length;

      setActive(nextIndex);

      if (moveFocus) {
        requestAnimationFrame(() => {
          tabRefs.current[nextIndex]?.focus();
        });
      }
    },
    [items.length]
  );

  /* Accessible keyboard navigation for project tabs. */
  const handleKeyboard = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    const keys = [
      "ArrowDown",
      "ArrowRight",
      "ArrowUp",
      "ArrowLeft",
      "Home",
      "End",
    ];

    if (!items.length || !keys.includes(event.key)) return;

    event.preventDefault();

    if (event.key === "Home") {
      selectProject(0, true);
      return;
    }

    if (event.key === "End") {
      selectProject(items.length - 1, true);
      return;
    }

    const step =
      event.key === "ArrowDown" ||
      event.key === "ArrowRight"
        ? 1
        : -1;

    selectProject(active + step, true);
  };

  /* Subtle preview tilt. */
  const handleMouseMove = (
    event: MouseEvent<HTMLDivElement>
  ) => {
    const element = previewRef.current;

    if (reducedMotion || !element) return;

    const rect = element.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform = `
      perspective(1400px)
      rotateY(${x * 3}deg)
      rotateX(${-y * 3}deg)
    `;
  };

  const resetTilt = () => {
    if (previewRef.current) {
      previewRef.current.style.transform = "";
    }
  };

  if (!project) return null;

  return (
    <section
      id="featured"
      className="mb-[1vh]"
      style={{ scrollMarginTop: HEADER_OFFSET }}
      aria-labelledby="featured-heading"
    >
      {/* Section heading */}
      <div className="mb-8 sm:mb-10">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet">
          <Star
            size={14}
            className="fill-current"
            aria-hidden="true"
          />
          Curated collection
        </div>

        <h2
          id="featured-heading"
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Featured work
          <span className="text-violet">.</span>
        </h2>
      </div>

      <div
        className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[280px_minmax(0,1fr)]"
        style={
          {
            "--projects-sticky-top": HEADER_OFFSET,
          } as React.CSSProperties
        }
      >
        {/* ---------- PROJECT SELECTOR ---------- */}

        <aside className="pj-project-selector min-w-0">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Select a project
            </p>

            <span className="text-xs tabular-nums text-muted">
              {pad(active + 1)} / {pad(items.length)}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Featured projects"
            aria-orientation="vertical"
            onKeyDown={handleKeyboard}
            className="flex gap-3 overflow-x-auto px-1 pb-3 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => {
              const selected = active === index;

              return (
                <button
                  key={item.slug}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`project-tab-${item.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="featured-project-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectProject(index)}
                  className={`group relative min-w-[200px] shrink-0 overflow-hidden rounded-xl border py-3.5 pl-5 pr-4 text-left transition-all duration-300 lg:min-w-0 ${focusRing} ${
                    selected
                      ? "border-violet/40 bg-violet/10 shadow-md shadow-violet/5"
                      : "border-line bg-panel hover:border-violet/30 hover:bg-violet/5"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-1 rounded-r-full bg-violet transition-opacity duration-300 ${
                      selected ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-display text-xs font-bold tabular-nums ${
                        selected
                          ? "text-violet"
                          : "text-muted/60"
                      }`}
                    >
                      {pad(index + 1)}
                    </span>

                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className={`transition-all duration-300 ${
                        selected
                          ? "text-violet"
                          : "text-muted opacity-40 group-hover:text-violet group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <p className="mt-2 truncate text-sm font-semibold">
                    {item.name}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-muted">
                    {item.category}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ---------- PROJECT PRESENTATION ---------- */}

        <div
          key={project.slug}
          id="featured-project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${project.slug}`}
          className="pj-preview-enter min-w-0"
          tabIndex={0}
        >
          {/* Preview stage */}
          <div
            className="relative"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[2rem] bg-violet/10 blur-3xl"
            />

            <div
              ref={previewRef}
              className="pj-tilt overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/10"
            >
              {/* Browser bar */}
              <div className="flex h-11 items-center gap-3 border-b border-line bg-background/80 px-4 sm:h-12">
                <div
                  className="flex shrink-0 gap-1.5"
                  aria-hidden="true"
                >
                  <span className="size-2.5 rounded-full bg-red-400/80" />
                  <span className="size-2.5 rounded-full bg-amber-400/80" />
                  <span className="size-2.5 rounded-full bg-emerald-400/80" />
                </div>

                <div className="mx-auto max-w-[65%] truncate rounded-md border border-line bg-panel px-3 py-1 text-[10px] text-muted sm:text-xs">
                  {hostOf(project.live) ||
                    `github.com / ${project.slug}`}
                </div>

                <span
                  className="w-12 shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Screenshot */}
              <Link
                href={`/projects/${project.slug}`}
                className="group relative block overflow-hidden bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet"
                aria-label={`View ${project.name} project case study`}
                draggable={false}
              >
                <ProjectImagePreview
                  key={project.slug}
                  image={project.previewImage}
                  projectSlug={project.slug}
                  className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                />

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md sm:left-5 sm:top-5">
                  <Star
                    size={12}
                    className="fill-current"
                    aria-hidden="true"
                  />
                  Featured
                </span>

                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-5 sm:right-5">
                  View case study
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* Project details */}
          <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end xl:gap-10">
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-violet/20 bg-violet/10 px-3 py-1 text-[11px] font-semibold text-violet">
                  {project.category}
                </span>

                <span className="text-xs tabular-nums text-muted">
                  Project {pad(active + 1)}
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {project.name}
                <span className="text-violet">.</span>
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {project.tagline}
              </p>

              <div className="mt-6">
                <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                  <Code2
                    size={13}
                    className="text-violet"
                    aria-hidden="true"
                  />
                  Built with
                </p>

                <TechnologyTags items={project.stack} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 xl:flex-col xl:items-stretch">
              <Link
                href={`/projects/${project.slug}`}
                className={buttonPrimary}
              >
                Explore case study

                <span className="grid size-8 place-items-center rounded-full bg-white/20 transition-all duration-300 group-hover/btn:bg-white group-hover/btn:text-violet">
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/btn:-translate-y-px group-hover/btn:translate-x-px"
                  />
                </span>
              </Link>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonSecondary}
                  aria-label={`View ${project.name} source code on GitHub`}
                >
                  <Code2 size={16} aria-hidden="true" />
                  Source code
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonSecondary}
                  aria-label={`Open ${project.name} live website`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Live website
                </a>
              )}
            </div>
          </div>

          {/* Previous / next */}
          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
              <button
                type="button"
                onClick={() => selectProject(active - 1)}
                aria-label="Previous project"
                className={`inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-panel pl-3 pr-4 text-xs font-semibold text-muted transition-all duration-300 hover:border-violet/50 hover:text-violet ${focusRing}`}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                Previous
              </button>

              <div
                className="flex items-center gap-2"
                aria-label="Choose project"
              >
                {items.map((item, index) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => selectProject(index)}
                    aria-label={`Show ${item.name}`}
                    aria-current={
                      active === index ? "step" : undefined
                    }
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      active === index
                        ? "w-8 bg-violet"
                        : "w-2 bg-line hover:bg-violet/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => selectProject(active + 1)}
                aria-label="Next project"
                className={`inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-panel pl-4 pr-3 text-xs font-semibold text-muted transition-all duration-300 hover:border-violet/50 hover:text-violet ${focusRing}`}
              >
                Next
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyFeaturedProjects() {
  return (
    <section className="rounded-2xl border border-dashed border-line bg-panel px-5 py-16 text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface-2 text-muted">
        <FolderGit2 size={25} aria-hidden="true" />
      </div>

      <h2 className="mt-5 font-display text-xl font-bold">
        No featured projects yet
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        Mark your selected projects as featured in the project data to
        display them in this showcase.
      </p>
    </section>
  );
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function ProjectsShowcase() {
  return (
    <main
      id="projects-page"
      className="shell relative overflow-x-clip"
      style={{
        paddingTop: HEADER_OFFSET,
      }}
    >
      <style>{styles}</style>

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[50rem] overflow-hidden"
      >
        <div className="pj-float absolute -left-32 top-20 size-80 rounded-full bg-violet/10 blur-[110px]" />

        <div
          className="pj-float absolute -right-20 top-72 size-80 rounded-full bg-blue/10 blur-[110px]"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      <ProjectsHero />

      {featuredProjects.length > 0 ? (
        <FeaturedShowcase items={featuredProjects} />
      ) : (
        <EmptyFeaturedProjects />
      )}

    </main>
  );
}
