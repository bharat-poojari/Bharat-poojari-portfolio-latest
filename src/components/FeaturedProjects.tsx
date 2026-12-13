
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  Layers3,
  X,
  Image as ImageIcon,
} from "lucide-react";

import ProjectPreview from "@/components/ProjectPreview";
import { projects } from "@/content/projects";

type Project = (typeof projects)[number];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const image = project.shots[0];

  return (
    <article
      className="group h-full"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Explore ${project.name} project`}
        className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-blue/60 hover:shadow-2xl hover:shadow-blue/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-4 focus-visible:ring-offset-bg motion-reduce:transform-none motion-reduce:transition-none"
      >
        {/* Project preview */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
          {image ? (
            <ProjectPreview
              image={image}
              projectSlug={project.slug}
              alt={`${project.name} project preview`}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageIcon
                size={36}
                strokeWidth={1.3}
                className="text-muted"
              />
            </div>
          )}

          {/* Image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Category */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md">
              {project.category}
            </span>
          </div>

          {/* Project number */}
          <span className="absolute bottom-3 left-4 font-display text-5xl font-bold tracking-tight text-white/60 transition-all duration-500 group-hover:text-white/90">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Image count */}
          {project.shots.length > 1 && (
            <span className="absolute bottom-4 right-16 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-xs text-white backdrop-blur-md">
              {project.shots.length} previews
            </span>
          )}

          {/* Open icon */}
          <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowUpRight size={19} />
          </span>
        </div>

        {/* Project details */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet">
              Selected work
            </span>

            <span className="text-xs text-muted">
              Project {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-blue sm:text-2xl">
            {project.name}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-7 text-muted">
            {project.tagline}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="text-sm font-semibold transition-colors group-hover:text-blue">
              Explore project
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-muted transition-all duration-300 group-hover:gap-2 group-hover:text-text">
              View details
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function FeaturedProjects() {
  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured),
    []
  );

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(featuredProjects.map((project) => project.category))
      ),
    ],
    [featuredProjects]
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return featuredProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ||
        project.category === activeCategory;

      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [featuredProjects, activeCategory, search]);

  return (
    <div>
      {/* Search and filters */}
      <div className="mb-7 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <label htmlFor="project-search" className="sr-only">
              Search featured projects
            </label>

            <input
              id="project-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              className="h-12 w-full rounded-xl border border-line bg-surface py-3 pl-11 pr-11 text-sm text-text outline-none transition-all placeholder:text-muted hover:border-blue/40 focus:border-blue focus:ring-2 focus:ring-blue/15"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear project search"
                className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-text"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Project count */}
          <p
            className="text-sm text-muted"
            aria-live="polite"
            aria-atomic="true"
          >
            Showing{" "}
            <span className="font-semibold text-text">
              {filteredProjects.length}
            </span>{" "}
            of {featuredProjects.length} featured projects
          </p>
        </div>

        {/* Category filters */}
        <div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-none"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                  isActive
                    ? "border-violet bg-violet text-white shadow-lg shadow-violet/20"
                    : "border-line bg-surface text-muted hover:border-violet/50 hover:text-text"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center sm:p-14">
          <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl border border-line bg-surface-2 text-muted">
            <Layers3 size={25} />
          </div>

          <h3 className="font-display text-lg font-bold">
            No matching projects
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Try another search term or select a different category to
            explore the featured work.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-blue hover:text-blue"
          >
            <X size={15} />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
