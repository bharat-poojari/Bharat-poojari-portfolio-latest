
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Code2,
  ExternalLink,
} from "lucide-react";

import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import FeaturedProjects from "@/components/FeaturedProjects";

import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { categories, skills } from "@/content/skills";
import { certifications } from "@/content/certifications";
import { evolution } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Frontend Developer & QA Portfolio",
  description:
    "Explore Bharat Poojari's frontend projects, React and Node.js skills, QA experience, education, and certifications.",
  path: "/",
});

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  description,
  href,
  action,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet">
          <span className="h-px w-6 bg-violet" />
          {number} / {eyebrow}
        </p>

        <h2 id={id} className="h2 tracking-tight">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>

      {href && action && (
        <Link
          href={href}
          className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
        >
          {action}

          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}

// --------------------------------------------------
// SECTION DIVIDER
// --------------------------------------------------

function SectionDivider() {
  return (
    <div className="shell" aria-hidden="true">
      <div className="relative my-16 h-px bg-line sm:my-20">
        <span className="absolute left-0 top-1/2 h-1 w-12 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet to-blue" />
      </div>
    </div>
  );
}

// --------------------------------------------------
// HOME PAGE
// --------------------------------------------------

export default function Home() {
  return (
    <>
      {/* ==========================================
          HERO
      ========================================== */}

      <Hero />

      {/* ==========================================
          01. FEATURED PROJECTS
      ========================================== */}

      <section
        className="shell mt-20 scroll-mt-24"
        aria-labelledby="projects-heading"
      >
        <SectionHeading
          id="projects-heading"
          number="01"
          eyebrow="Selected work"
          title="Featured Projects"
          description="A collection of projects that showcase my practical experience, technical skills, and approach to solving problems."
          href="/projects"
          action="Explore all projects"
        />

        <Reveal>
          <FeaturedProjects />
        </Reveal>
      </section>

      <SectionDivider />

      {/* ==========================================
          02. EDUCATION
      ========================================== */}

      <section
        className="shell scroll-mt-24"
        aria-labelledby="education-heading"
      >
        <Reveal>
          <SectionHeading
            id="education-heading"
            number="02"
            eyebrow="Academic background"
            title="Education"
            description="My academic journey and educational milestones."
            href="/education"
            action="View academic journey"
          />

          <ol className="grid gap-4 md:grid-cols-3">
            {education.map((item, index) => (
              <li key={item.id}>
                <Link
                  href={`/education?level=${item.id}`}
                  className="group block h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <GraduationCap
                      size={23}
                      className="text-violet transition-transform group-hover:-rotate-6"
                    />

                    <span className="text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="font-display text-4xl font-bold tracking-tight text-blue">
                    {item.result.value}
                  </p>

                  <h3 className="mt-4 text-lg font-semibold">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.institution}
                  </p>

                  <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
                    {item.duration}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <SectionDivider />

      {/* ==========================================
          03. EXPERIENCE
      ========================================== */}

      <section
        className="shell scroll-mt-24"
        aria-labelledby="experience-heading"
      >
        <Reveal>
          <SectionHeading
            id="experience-heading"
            number="03"
            eyebrow="Professional experience"
            title="Experience"
            description="Practical experience, responsibilities, and the work I've contributed to."
            href="/experience"
            action="View all experience"
          />

          <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-blue sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-violet/5 blur-3xl transition-colors group-hover:bg-violet/10" />

            <div className="relative">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-muted">
                  <BriefcaseBusiness size={14} />
                  Internship
                </span>

                <span className="text-sm text-muted">
                  {experience.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {experience.role}
              </h3>

              <p className="mt-2 font-medium text-violet">
                {experience.organization}
              </p>

              <div className="my-6 h-px bg-line" />

              <p className="max-w-3xl leading-relaxed text-muted">
                Worked on Furniqo using AI-assisted research, planning,
                interface development, debugging and iterative refinement
                during the internship. Separately, developed OffyAI as an
                independent project.
              </p>

              <Link
                href="/experience"
                className="group/link mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                Explore experience

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </Link>
            </div>
          </article>
        </Reveal>
      </section>

      <SectionDivider />

      {/* ==========================================
          04. CERTIFICATIONS
      ========================================== */}

      <section
        className="shell scroll-mt-24"
        aria-labelledby="certifications-heading"
      >
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            number="04"
            eyebrow="Learning and development"
            title="Certifications"
            description="Courses and certifications that support my continuous learning and technical development."
            href="/certifications"
            action="View all certifications"
          />

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            {certifications.length > 0 ? (
              <ul className="divide-y divide-line">
                {certifications.map((certification) => (
                  <li key={certification.id}>
                    <Link
                      href={`/certifications#${certification.id}`}
                      className="group flex flex-col gap-4 p-5 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-violet transition-colors group-hover:border-violet/40">
                          <Award size={20} />
                        </span>

                        <div>
                          <h3 className="font-semibold transition-colors group-hover:text-blue">
                            {certification.title}
                          </h3>

                          <p className="mt-1 text-sm text-muted">
                            {certification.issuer}
                          </p>

                          <span className="mt-2 inline-flex rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                            {certification.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 pl-[3.75rem] sm:pl-0">
                        <span className="text-xs text-muted">
                          {certification.date}
                        </span>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text"
                        />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-10 text-center">
                <Award
                  className="mx-auto mb-3 text-muted"
                  size={28}
                />

                <p className="font-semibold">
                  Certifications coming soon
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      <SectionDivider />

      {/* ==========================================
          05. TECHNOLOGY & SKILLS
      ========================================== */}

      <section
        className="shell scroll-mt-24"
        aria-labelledby="technology-heading"
      >
        <Reveal>
          <SectionHeading
            id="technology-heading"
            number="05"
            eyebrow="Technical toolkit"
            title="Technology & Skills"
            description="Tools, technologies, and skills I use to build, experiment, and solve problems."
            href="/skills"
            action="Explore all skills"
          />

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            {categories.map((category) => {
              const categorySkills = skills.filter(
                (skill) => skill.category === category
              );

              return (
                <div
                  key={category}
                  className="grid gap-4 border-b border-line p-5 last:border-b-0 sm:grid-cols-[12rem_1fr] sm:items-start sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <Code2 size={18} className="text-violet" />

                    <h3 className="font-semibold">
                      {category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <Link
                        key={skill.id}
                        href={`/skills?skill=${skill.id}`}
                        className="rounded-full border border-line bg-surface-2 px-3 py-2 text-xs font-medium text-muted transition-all hover:border-blue hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                      >
                        {skill.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <SectionDivider />

      {/* ==========================================
          06. PORTFOLIO EVOLUTION
      ========================================== */}

      <section
        className="shell scroll-mt-24"
        aria-labelledby="evolution-heading"
      >
        <Reveal>
          <SectionHeading
            id="evolution-heading"
            number="06"
            eyebrow="The journey"
            title="Portfolio Evolution"
            description="Three earlier experiments that helped shape the current portfolio."
          />

          <ol className="relative ml-2 border-l border-line">
            {evolution.map((item, index) => (
              <li
                key={item.url}
                className="relative pb-10 pl-8 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[7px] top-2 size-3 rounded-full border-2 border-violet bg-bg shadow-[0_0_12px_rgba(139,92,246,0.35)]"
                />

                <div className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-blue sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-violet">
                      Version 0{index + 1}
                    </span>

                    {index === evolution.length - 1 && (
                      <span className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs text-violet">
                        Latest experiment
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold">
                    {item.name}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.note}
                  </p>

                  <a
                    className="mt-4 inline-flex items-center gap-2 break-all text-sm font-medium text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.host}

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ==========================================
          BOTTOM SPACING
      ========================================== */}

    </>
  );
}
