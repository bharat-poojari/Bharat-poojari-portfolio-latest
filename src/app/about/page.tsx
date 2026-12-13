
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Layers3,
  Sparkles,
  Target,
  Terminal,
  Workflow,
} from "lucide-react";

import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover Bharat Chandru Poojari's journey, engineering mindset, projects and ambitions.",
  alternates: {
    canonical: "/about",
  },
};

const professionalSummary =
  "BCA graduate with a foundation in programming, web development and software engineering. Experienced in building and deploying web applications using JavaScript, React.js and Node.js, with practical exposure to AI-assisted development, testing, debugging and application improvement.";

const arcs = [
  {
    number: "01",
    tag: "THE FOUNDATION",
    title: "What I've built",
    description:
      "The experience and work shaping my engineering journey.",
    icon: Layers3,
    items: [
      "Completed a BCA at JMJ BCA College, Sirsi, with a 9.02/10 CGPA.",
      "Worked as a Prompt Engineering Intern at ProEdge Learning.",
      "Built and deployed OffyAI, Furniqo, PrimeNews and CodePolish.",
    ],
  },
  {
    number: "02",
    tag: "THE CURIOSITY",
    title: "What drives me",
    description:
      "The technologies and ideas I keep exploring.",
    icon: Cpu,
    items: [
      "Local AI and running models on everyday hardware.",
      "Interfaces that feel intuitive, polished and responsive.",
      "Developer tools that eliminate repetitive work.",
    ],
  },
  {
    number: "03",
    tag: "THE DIRECTION",
    title: "What's next",
    description:
      "The kind of engineer and builder I'm working towards.",
    icon: Target,
    items: [
      "An entry-level role in software development, web development or QA/testing.",
      "Deeper full-stack engineering and automated testing.",
      "Products that combine practical AI with thoughtful frontend engineering.",
    ],
  },
];

const habits = [
  {
    number: "01",
    title: "Reproduce before fixing",
    description:
      "A bug I can reproduce is a bug I can investigate. I isolate the smallest failing case before changing anything.",
    icon: Terminal,
    keyword: "DEBUGGING",
  },
  {
    number: "02",
    title: "Understand the system",
    description:
      "Documentation explains intent. The running application reveals behaviour. I use both to understand what is actually happening.",
    icon: Braces,
    keyword: "ENGINEERING",
  },
  {
    number: "03",
    title: "Learn by shipping",
    description:
      "I believe projects should leave the development environment. Building, deploying and refining them teaches lessons tutorials cannot.",
    icon: Workflow,
    keyword: "EXECUTION",
  },
  {
    number: "04",
    title: "Verify what AI creates",
    description:
      "AI accelerates experimentation, but it doesn't replace engineering judgement. I review, test and refine its output.",
    icon: Sparkles,
    keyword: "AI + HUMAN",
  },
];

export default function About() {
  return (
    <>
      {/* ABOUT HERO */}
      <section
        className="shell relative isolate overflow-hidden pb-8 pt-[calc(var(--header-h)+1vh)] sm:pb-10"
        aria-label="About me"
      >
        {/* Subtle background decoration */}
        <div
          className="pointer-events-none absolute -right-20 top-0 -z-10 h-64 w-64 rounded-full bg-violet/10 blur-3xl sm:h-80 sm:w-80"
          aria-hidden="true"
        />

<nav
  aria-label="Breadcrumb"
  className="mb-5 flex items-center gap-2 text-sm text-muted"
>
  <Link
    href="/"
    className="transition-colors hover:text-violet"
  >
    Home
  </Link>

  <span aria-hidden="true" className="text-muted/50">
    /
  </span>

  <span aria-current="page" className="font-medium text-foreground">
    About
  </span>
</nav>

        <Reveal>
          <div className="w-full min-w-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.22em] text-violet sm:text-xs">
              THE PERSON BEHIND THE CODE
            </p>

            <h1 className="h1 font-display font-bold tracking-tight">
              About
              <span className="text-violet">.</span>
            </h1>

            {/* FULL-WIDTH DESCRIPTION */}
            <div className="mt-6 w-full min-w-0 sm:mt-8">
              <p className="w-full max-w-none text-sm leading-7 text-muted sm:text-base">
                {professionalSummary}
              </p>
            </div>

            {/* LOCATION AND LANGUAGES */}
            <div className="mt-6 flex w-full flex-col gap-3 border-t border-line pt-5 text-sm text-muted sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <span className="inline-flex min-w-0 items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                <span className="break-words">
                  Based in {site.location.display}
                </span>
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />

              <span className="min-w-0 break-words">
                Languages:{" "}
                {site.languages.map((language) => language.name).join(", ")}
              </span>
            </div>

            {/* NAVIGATION BUTTONS */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href="/projects"
                className="btn btn-primary group inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Explore Projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/contact"
                className="btn group inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Get in Touch
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* THE JOURNEY */}
      <section
        className="shell mt-8 sm:mt-12 lg:mt-16"
        aria-label="My journey"
      >
        <Reveal>
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-violet sm:text-xs">
                01 / THE JOURNEY
              </p>

              <h2 className="h2">
                Where I am. What I explore.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:mt-3">
                Every experience adds another layer to how I think,
                build and approach problems.
              </p>
            </div>

            <span className="hidden shrink-0 items-center gap-2 text-[10px] font-medium tracking-wider text-muted lg:inline-flex">
              THREE CHAPTERS
              <span className="h-px w-8 bg-line" />
            </span>
          </div>
        </Reveal>

        <div className="grid min-w-0 grid-cols-1 items-stretch gap-3 sm:gap-4 md:grid-cols-3">
          {arcs.map((arc, index) => {
            const Icon = arc.icon;

            return (
              <Reveal key={arc.number} delay={index * 80}>
                <div className="h-full">
                  <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/5 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-display text-sm font-semibold tracking-widest text-muted">
                        {arc.number}
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-background text-violet transition-all duration-300 group-hover:border-violet/30 group-hover:bg-violet/10">
                        <Icon size={19} />
                      </div>
                    </div>

                    <p className="text-[10px] font-bold tracking-[0.18em] text-violet">
                      {arc.tag}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      {arc.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {arc.description}
                    </p>

                    <div className="my-5 h-px w-full bg-line sm:my-6" />

                    <ul className="grid content-start gap-3.5">
                      {arc.items.map((item) => (
                        <li
                          key={item}
                          className="flex min-w-0 items-start gap-3 text-sm leading-6 text-muted"
                        >
                          <span
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                            aria-hidden="true"
                          />

                          <span className="min-w-0 break-words">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-violet/5 blur-3xl transition-colors duration-500 group-hover:bg-violet/15"
                      aria-hidden="true"
                    />
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ENGINEERING MINDSET */}
      <section
        className="shell mt-16 sm:mt-20 lg:mt-24"
        aria-label="Engineering mindset"
      >
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-blue sm:text-xs">
              02 / THE MINDSET
            </p>

            <h2 className="h2">
              How I approach problems.
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:mt-3">
              My process is simple: understand the problem, investigate
              the details, build a solution and verify the result.
            </p>
          </div>
        </Reveal>

        <div className="overflow-hidden rounded-2xl border border-line bg-panel sm:rounded-3xl">
          {habits.map((habit, index) => {
            const Icon = habit.icon;

            return (
              <Reveal key={habit.number} delay={index * 60}>
                <article className="group grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-3 border-b border-line p-4 transition-colors duration-300 last:border-b-0 hover:bg-violet/[0.035] sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:p-5 md:grid-cols-[3.5rem_3rem_minmax(0,1fr)_auto] md:gap-x-6 md:px-7 md:py-6">
                  <span className="row-span-2 font-display text-xl font-semibold text-muted/60 transition-colors group-hover:text-violet sm:row-span-1 sm:text-2xl">
                    {habit.number}
                  </span>

                  <div className="row-span-2 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-background text-violet transition-all duration-300 group-hover:border-violet/30 group-hover:bg-violet/10 sm:row-span-1 md:h-11 md:w-11">
                    <Icon size={19} />
                  </div>

                  <div className="col-span-2 min-w-0 sm:col-span-1">
                    <h3 className="font-display text-base font-semibold tracking-tight sm:text-lg md:text-xl">
                      {habit.title}
                    </h3>

                    <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted">
                      {habit.description}
                    </p>
                  </div>

                  <span className="col-span-2 w-fit rounded-full border border-line px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-muted sm:col-span-1">
                    {habit.keyword}
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PERSONAL PHILOSOPHY */}
      <section className="shell mt-16 sm:mt-20 lg:mt-24">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-2xl border border-violet/20 bg-panel px-5 py-10 text-center sm:rounded-3xl sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-16 lg:py-20">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-3xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            <div className="mx-auto max-w-3xl">
              <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-violet/20 bg-violet/10 text-violet sm:mb-6 sm:h-12 sm:w-12 sm:rounded-2xl">
                <Code2 size={22} />
              </div>

              <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-violet sm:mb-5 sm:text-xs">
                THE WAY I SEE IT
              </p>

              <blockquote className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl md:text-3xl lg:text-4xl">
                "Every meaningful project begins with a problem worth solving.
                The real progress comes from experimenting, learning and
                improving until the solution works."
              </blockquote>

              <p className="mt-5 text-xs text-muted sm:mt-6 sm:text-sm">
                Stay curious. Build thoughtfully. Keep improving.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="shell mt-16 sm:mt-20 lg:mt-24">
        <Reveal>
          <div className="flex min-w-0 flex-col gap-6 border-t border-line pt-7 sm:pt-9 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="min-w-0">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-violet sm:text-xs">
                03 / WHAT'S NEXT?
              </p>

              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                Let's build something meaningful.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:mt-3">
                Explore the projects I've worked on or get in touch
                to discuss opportunities and ideas.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href="/projects"
                className="btn btn-primary group inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                View projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/contact"
                className="btn inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Contact me
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
