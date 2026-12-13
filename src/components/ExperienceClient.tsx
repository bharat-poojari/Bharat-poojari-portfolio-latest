 "use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { experience } from "@/content/experience";

type ChapterId = (typeof experience.chapters)[number]["id"];

const milestoneLabels = ["Starting point", "In progress", "Final milestone"];

export default function ExperienceClient() {
  const chapters = experience.chapters;

  const [activeChapter, setActiveChapter] = useState<ChapterId>(
    chapters[0]?.id
  );
  const [openChapters, setOpenChapters] = useState<ChapterId[]>(
    chapters[0] ? [chapters[0].id] : []
  );

  const allExpanded = openChapters.length === chapters.length;

  const toggleChapter = useCallback((chapterId: ChapterId) => {
    setOpenChapters((current) =>
      current.includes(chapterId)
        ? current.filter((id) => id !== chapterId)
        : [...current, chapterId]
    );
  }, []);

  const toggleAllChapters = useCallback(() => {
    setOpenChapters((current) =>
      current.length === chapters.length
        ? []
        : chapters.map((chapter) => chapter.id)
    );
  }, [chapters]);

  const navigateToChapter = useCallback((chapterId: ChapterId) => {
    setActiveChapter(chapterId);
    setOpenChapters((current) =>
      current.includes(chapterId) ? current : [...current, chapterId]
    );

    document.getElementById(`chapter-${chapterId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateActiveChapter = () => {
      frame = 0;
      const activationPoint = Math.min(window.innerHeight * 0.34, 260);
      let currentChapter = chapters[0]?.id;

      for (const chapter of chapters) {
        const element = document.getElementById(`chapter-${chapter.id}`);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= activationPoint) {
          currentChapter = chapter.id;
        } else {
          break;
        }
      }

      if (currentChapter) {
        setActiveChapter((current) =>
          current === currentChapter ? current : currentChapter
        );
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveChapter);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [chapters]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((chapter) => chapter.id === activeChapter)
  );

  return (
    <div className="experience-page overflow-x-clip">
      <style jsx global>{`
        @keyframes experience-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes experience-orbit {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(12px, -10px, 0); }
        }
        .experience-page .rise-in {
          animation: experience-rise 700ms cubic-bezier(.2,.75,.25,1) both;
        }
        .experience-page .ambient-orbit {
          animation: experience-orbit 9s ease-in-out infinite;
        }
        .experience-page .chapter-panel {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 420ms cubic-bezier(.2,.75,.25,1);
        }
        .experience-page .chapter-panel[data-open="true"] {
          grid-template-rows: 1fr;
        }
        .experience-page .chapter-panel-inner {
          min-height: 0;
          overflow: hidden;
        }
        .experience-page .chapter-card {
          transition:
            border-color 260ms ease,
            background-color 260ms ease,
            transform 260ms ease,
            box-shadow 260ms ease;
        }
        .experience-page .chapter-card:hover {
          transform: translateY(-2px);
        }
        .experience-page .nav-progress {
          transition: height 450ms cubic-bezier(.2,.75,.25,1);
        }
        @media (prefers-reduced-motion: reduce) {
          .experience-page *,
          .experience-page *::before,
          .experience-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Page introduction */}
      <header className="shell relative pb-8 pt-[calc(var(--header-h)+1vh)] sm:pb-10">
        <div className="pointer-events-none absolute right-[-7rem] top-24 -z-10 h-72 w-72 rounded-full bg-primary/[0.09] blur-3xl ambient-orbit" />
        <Reveal>
          <div className="rise-in">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true" className="opacity-40">/</span>
              <span aria-current="page" className="font-medium text-foreground">
                Experience
              </span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="w-full">
                <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
                  <span className="h-px w-8 bg-primary" />
                  Professional journey
                </p>
                <h1 className="h1 font-semibold">
                  Experience<span className="text-primary">.</span>
                </h1>
                <p className="mt-4 w-full text-sm leading-7 text-muted-foreground sm:text-base">
                  A look at my internship, hands-on exposure, technical
                  exploration and the work that shaped my development journey.
                </p>
              </div>

              <div className="flex items-center gap-4 border-l border-border pl-5 lg:mb-1">
                <span className="text-3xl font-semibold tracking-tight text-primary">
                  {String(chapters.length).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-semibold">Journey chapters</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {experience.duration}
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline strip */}
            <div className="relative mt-12 border-y border-border/80 py-6 sm:mt-16 sm:py-7">
              <div className="absolute left-0 right-0 top-1/2 hidden h-px bg-border sm:block" />
              <div className="relative grid gap-5 sm:grid-cols-3 sm:gap-8">
                {experience.months.map((month, index) => (
                  <div
                    key={month}
                    className="group flex items-center gap-4 sm:items-start"
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-all duration-300 group-hover:scale-110 ${
                        index === experience.months.length - 1
                          ? "border-primary bg-primary text-primary-foreground shadow-[0_0_0_6px_var(--background),0_0_0_8px_hsl(var(--primary)/.25)]"
                          : "border-primary/40 bg-background text-primary shadow-[0_0_0_6px_var(--background)]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1">
                      <p className="text-sm font-semibold">{month}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {milestoneLabels[index] ?? "Milestone"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </header>

      <main className="shell">
        {/* Internship overview — editorial split layout */}
        <Reveal>
          <section className="relative grid gap-8 border-b border-border py-9 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
                At a glance
              </p>
              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
                {experience.role}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {experience.organization}, part of {experience.parent}.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-7 lg:pt-1">
              <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                My internship focused on prompt engineering and AI-assisted web
                development. I explored how AI tools can support research,
                planning, interface development, debugging and iterative
                improvement.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-border pt-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Organization
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {experience.organization}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Duration
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {experience.duration}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Journey chapters */}
        <section className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          {/* Fixed-position-on-scroll chapter index */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                On this page
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">
                The journey
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Select a chapter to jump directly to that part.
              </p>

              <nav aria-label="Internship chapters" className="relative mt-7">
                <div className="absolute bottom-3 left-[15px] top-3 w-px bg-border" />
                <div
                  className="nav-progress absolute left-[14px] top-3 z-[1] w-[3px] rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary)/.45)]"
                  style={{
                    height: `${chapters.length > 1 ? (activeIndex / (chapters.length - 1)) * 100 : 0}%`,
                  }}
                />

                <div className="relative space-y-1">
                  {chapters.map((chapter, index) => {
                    const isActive = activeChapter === chapter.id;
                    const isPast = index < activeIndex;

                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => navigateToChapter(chapter.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`group relative flex w-full items-center gap-3 rounded-r-xl py-3 pl-1 pr-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? "translate-x-1 text-foreground"
                            : "text-muted-foreground hover:translate-x-1 hover:text-foreground"
                        }`}
                      >
                        <span
                          className={`relative z-[2] flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold tabular-nums transition-all duration-300 ${
                            isActive
                              ? "scale-110 border-primary bg-primary text-primary-foreground shadow-[0_0_0_5px_hsl(var(--primary)/.12),0_0_18px_hsl(var(--primary)/.25)]"
                              : isPast
                                ? "border-primary/50 bg-primary/10 text-primary"
                                : "border-border bg-background text-muted-foreground group-hover:border-primary/50"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[13px] leading-5 transition-all duration-300 ${
                              isActive ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {chapter.title}
                          </span>
                          {isActive && (
                            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">
                              Currently viewing
                            </span>
                          )}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`text-sm transition-all duration-300 ${
                            isActive
                              ? "translate-x-0 opacity-100 text-primary"
                              : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                          }`}
                        >
                          →
                        </span>
                      </button>
                    );
                  })}
                </div>
              </nav>

              <div className="mt-7 border-t border-border pt-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Progress
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-500"
                      style={{
                        width: `${chapters.length ? ((activeIndex + 1) / chapters.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] tabular-nums text-muted-foreground">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(chapters.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main chapter content */}
          <div className="min-w-0">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                    Inside the experience
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                    Chapters<span className="text-primary">.</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                    A closer look at the different stages, activities and
                    learnings from the internship.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleAllChapters}
                  className="group inline-flex items-center gap-2 border-b border-border pb-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {allExpanded ? "Collapse all" : "Expand all"}
                  <span
                    aria-hidden="true"
                    className={`inline-block transition-transform duration-300 ${
                      allExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
                    }`}
                  >
                    ↓
                  </span>
                </button>
              </div>
            </Reveal>

            <div className="space-y-0">
              {chapters.map((chapter, index) => {
                const isOpen = openChapters.includes(chapter.id);
                const hasItems = chapter.items.length > 0;

                return (
                  <Reveal key={chapter.id}>
                    <article
                      id={`chapter-${chapter.id}`}
                      className={`chapter-card group scroll-mt-28 border-b border-border ${
                        activeChapter === chapter.id
                          ? "border-l-2 border-l-primary bg-primary/[0.025] pl-4 sm:pl-6"
                          : "border-l-2 border-l-transparent pl-4 sm:pl-6"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleChapter(chapter.id)}
                        aria-expanded={isOpen}
                        aria-controls={`chapter-content-${chapter.id}`}
                        className="flex w-full items-center gap-4 py-6 text-left sm:py-7"
                      >
                        <span
                          className={`text-xs font-semibold tabular-nums transition-colors duration-300 ${
                            activeChapter === chapter.id
                              ? "text-primary"
                              : "text-muted-foreground/60"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-primary sm:text-xl">
                            {chapter.title}
                          </span>
                          {hasItems && (
                            <span className="mt-1.5 block text-[11px] text-muted-foreground">
                              {chapter.items.length}{" "}
                              {chapter.items.length === 1 ? "detail" : "details"}
                            </span>
                          )}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground group-hover:border-primary group-hover:text-primary"
                          }`}
                        >
                          +
                        </span>
                      </button>

                      <div
                        id={`chapter-content-${chapter.id}`}
                        className="chapter-panel"
                        data-open={isOpen}
                        aria-hidden={!isOpen}
                      >
                        <div className="chapter-panel-inner">
                          {hasItems && (
                            <div className="max-w-3xl pb-7 pl-8 sm:pb-9 sm:pl-10">
                              <div className="space-y-4 border-l border-primary/20 pl-5 sm:pl-6">
                                {chapter.items.map((item, itemIndex) => (
                                  <div
                                    key={`${chapter.id}-${itemIndex}`}
                                    className="group/item relative flex gap-3 text-sm leading-7 text-muted-foreground transition-colors duration-200 hover:text-foreground"
                                  >
                                    <span className="absolute -left-[25px] top-[11px] h-2 w-2 rounded-full border-2 border-primary/60 bg-background transition-all duration-200 group-hover/item:scale-125 group-hover/item:bg-primary sm:-left-[31px]" />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured project */}
        <section id="project-showcase" className="mt-20 scroll-mt-24 sm:mt-28">
          <Reveal>
            <div className="mb-9 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                  Applied learning
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  Project showcase<span className="text-primary">.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  A closer look at Furniqo, a furniture e-commerce project
                  featuring interactive 3D product visualization.
                </p>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                Featured work / 01
              </span>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative overflow-hidden border-y border-border py-8 sm:py-10">
              <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-primary/[0.08] blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                    E-commerce · 3D · Frontend
                  </p>
                  <h3 className="mt-4 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                    Furniqo<span className="text-primary">.</span>
                  </h3>
                  <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                    Furniture e-commerce with interactive 3D product
                    visualization. The project brings product presentation,
                    interface design and web technologies together.
                  </p>
                  <Link
                    href="https://github.com/bharat-poojari/furniqo"
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-8 inline-flex items-center gap-3 border-b border-primary/50 pb-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Explore Furniqo on GitHub
                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </Link>
                </div>

                <div>
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold">Key highlights</h4>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Selected features and capabilities
                      </p>
                    </div>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {String(experience.highlights.length).padStart(2, "0")}{" "}
                      items
                    </span>
                  </div>

                  <div className="grid gap-x-8 sm:grid-cols-2">
                    {experience.highlights.map((highlight, index) => (
                      <div
                        key={highlight.title}
                        className="group/highlight border-t border-border py-5 transition-colors duration-300 hover:border-primary"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[10px] font-semibold tabular-nums text-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                            {highlight.category}
                          </span>
                        </div>
                        <h5 className="mt-3 text-sm font-semibold transition-colors group-hover/highlight:text-primary">
                          {highlight.title}
                        </h5>
                        <p className="mt-2 text-xs leading-6 text-muted-foreground">
                          {highlight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative mt-8 border-t border-border pt-7">
                <div className="mb-5">
                  <h4 className="text-lg font-semibold">
                    Technology ecosystem
                  </h4>
                  <p className="mt-1 max-w-2xl text-xs leading-6 text-muted-foreground">
                    Technologies and integrations associated with the Furniqo
                    project.
                  </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  {Object.entries(experience.toolsAndTechnologies).map(
                    ([group, technologies]) => (
                      <div key={group}>
                        <h5 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          {group.replace(/([A-Z])/g, " $1").replace(/And/g, "&")}
                        </h5>
                        <div className="flex flex-wrap gap-x-2 gap-y-2">
                          {technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full border border-border/80 px-3 py-1.5 text-[11px] text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-primary/[0.06] hover:text-primary"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Closing reflection */}
        <Reveal>
          <section className="relative mt-20 overflow-hidden border-y border-border py-10 sm:mt-28 sm:py-14">
            <div className="pointer-events-none absolute right-0 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-3xl" />
            <div className="relative grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                  Looking ahead
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                  Beyond the internship<span className="text-primary">.</span>
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
                  This experience helped me explore the practical role of prompt
                  engineering and AI-assisted development. I look forward to
                  building on these learnings through new projects, continued
                  experimentation and deeper technical exploration.
                </p>
                <Link
                  href="/projects/offyai"
                  className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Continue to OffyAI
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </main>
    </div>
  );
}
