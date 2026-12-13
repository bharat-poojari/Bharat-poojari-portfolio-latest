
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";
import {
  categories,
  skills,
  softSkills,
  type SkillCategory,
  type Skill,
} from "@/content/skills";
import { getProject } from "@/content/projects";
import {
  ArrowDownUp,
  ArrowRight,
  Code2,
  GitBranch,
  Layers3,
  Search,
  X,
} from "lucide-react";

const DEFAULT_SKILL_ID = "react";

const byId = (id: string): Skill | undefined =>
  skills.find((skill) => skill.id === id);

const getProjectName = (slug: string): string =>
  getProject(slug)?.name ?? slug;

const normalizeText = (value: unknown): string =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getSearchableText = (skill: Skill): string => {
  const evidence = Array.isArray(skill.evidence)
    ? skill.evidence
        .map((item) =>
          [
            item.projectName,
            item.projectId,
            item.description,
            getProjectName(item.projectId),
          ].join(" ")
        )
        .join(" ")
    : "";

  const applications = Array.isArray(skill.applications)
    ? skill.applications.join(" ")
    : "";

  const learningDetails = Array.isArray(skill.learning?.details)
    ? skill.learning.details.join(" ")
    : "";

  const related = Array.isArray(skill.related)
    ? skill.related
        .map((id) => byId(id)?.name ?? id)
        .join(" ")
    : "";

  return normalizeText(
    [
      skill.name,
      skill.id,
      skill.category,
      skill.overview,
      skill.purpose,
      skill.practicalUse,
      applications,
      learningDetails,
      evidence,
      related,
    ].join(" ")
  );
};

const matchesSearch = (skill: Skill, query: string): boolean => {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) return false;

  const searchableText = getSearchableText(skill);
  const terms = normalizedQuery.split(" ").filter(Boolean);

  return (
    searchableText.includes(normalizedQuery) ||
    terms.every((term) => searchableText.includes(term))
  );
};

type GraphNode = {
  key: string;
  label: string;
  kind: "skill" | "project";
};

/* -------------------------------------------------------------------------- */
/* Relationship map                                                           */
/* -------------------------------------------------------------------------- */

function Graph({
  skill,
  onPick,
}: {
  skill: Skill;
  onPick: (id: string) => void;
}) {
  const router = useRouter();
  const generatedId = useId();
  const filterId = `skill-shadow-${generatedId.replace(/:/g, "")}`;

  const nodes = useMemo(() => {
    const relatedSkills: GraphNode[] = (skill.related ?? [])
      .filter((id) => id !== skill.id)
      .flatMap((id) => {
        const related = byId(id);

        return related
          ? [{
              key: id,
              label: related.name,
              kind: "skill" as const,
            }]
          : [];
      });

    const projects: GraphNode[] = (skill.evidence ?? []).flatMap((item) => {
      const project = getProject(item.projectId);
      return project
        ? [{ key: project.slug, label: project.name, kind: "project" as const }]
        : [];
    });

    const uniqueNodes = new Map<string, GraphNode>();

    [...relatedSkills, ...projects].forEach((node) => {
      uniqueNodes.set(`${node.kind}-${node.key}`, node);
    });

    return Array.from(uniqueNodes.values());
  }, [skill]);

  const placed = useMemo(() => {
    return nodes.map((node, index) => {
      const angle =
        (index / Math.max(nodes.length, 1)) * Math.PI * 2 -
        Math.PI / 2;

      return {
        ...node,
        x: 320 + Math.cos(angle) * 220,
        y: 210 + Math.sin(angle) * 145,
      };
    });
  }, [nodes]);

  const activateNode = (node: GraphNode) => {
    if (node.kind === "skill") {
      onPick(node.key);
    } else {
      router.push(`/projects/${node.key}`);
    }
  };

  if (!placed.length) {
    return (
      <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-line px-5 text-center">
        <GitBranch className="mb-3 h-8 w-8 text-muted" />
        <p className="font-semibold">
          No relationships available yet
        </p>
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
          Related technologies and project evidence will appear here
          when they are documented.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-5 min-w-0">
      <div className="overflow-x-auto overscroll-x-contain">
        <svg
          viewBox="0 0 640 420"
          className="mx-auto block h-auto w-full min-w-[390px] max-w-[680px]"
          role="group"
          aria-label={`Relationship map for ${skill.name}`}
        >
          <defs>
            <filter
              id={filterId}
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="4"
                floodColor="var(--text)"
                floodOpacity=".12"
              />
            </filter>
          </defs>

          {placed.map((node) => (
            <line
              key={`line-${node.kind}-${node.key}`}
              x1="320"
              y1="210"
              x2={node.x}
              y2={node.y}
              stroke={
                node.kind === "project"
                  ? "var(--violet)"
                  : "var(--blue)"
              }
              strokeWidth="1.5"
              strokeDasharray={
                node.kind === "project" ? "5 5" : undefined
              }
              opacity=".55"
            />
          ))}

          <circle
            cx="320"
            cy="210"
            r="66"
            fill="var(--surface-2)"
            stroke="var(--blue)"
            strokeWidth="2.5"
            filter={`url(#${filterId})`}
          />

          <circle
            cx="320"
            cy="210"
            r="58"
            fill="none"
            stroke="var(--blue)"
            strokeWidth=".7"
            opacity=".25"
          />

          <text
            x="320"
            y="215"
            textAnchor="middle"
            fill="var(--text)"
            fontSize={skill.name.length > 15 ? "11" : "15"}
            fontWeight="700"
            textLength={skill.name.length > 15 ? 96 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {skill.name}
          </text>

          {placed.map((node) => {
            const isSkill = node.kind === "skill";
            const displayLabel =
              node.label.length > 19
                ? `${node.label.slice(0, 17)}…`
                : node.label;

            return (
              <g
                key={`${node.kind}-${node.key}`}
                role="button"
                tabIndex={0}
                aria-label={`Open ${isSkill ? "skill" : "project"}: ${node.label}`}
                className="cursor-pointer outline-none"
                onClick={() => activateNode(node)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    activateNode(node);
                  }
                }}
              >
                <rect
                  x={node.x - 75}
                  y={node.y - 21}
                  width="150"
                  height="42"
                  rx={isSkill ? 21 : 8}
                  fill="var(--surface)"
                  stroke={
                    isSkill ? "var(--blue)" : "var(--violet)"
                  }
                  strokeWidth="1.5"
                  className="transition-all duration-200 hover:brightness-110"
                />

                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill="var(--text)"
                  fontSize={displayLabel.length > 15 ? "10" : "12"}
                  fontWeight="500"
                  pointerEvents="none"
                >
                  {displayLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-blue" />
          Related skills
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-violet" />
          Projects
        </span>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        Select a connected technology or project to explore it.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Technology comparison                                                      */
/* -------------------------------------------------------------------------- */

function Compare() {
  const initialFirst = byId("react")
    ? "react"
    : skills[0]?.id ?? "";

  const initialSecond = byId("tailwind")
    ? "tailwind"
    : skills.find((skill) => skill.id !== initialFirst)?.id ??
      initialFirst;

  const [ids, setIds] = useState([
    initialFirst,
    initialSecond,
  ]);

  const first = byId(ids[0]);
  const second = byId(ids[1]);

  const sameSelection = Boolean(
    first && second && first.id === second.id
  );

  const rows: [string, (skill: Skill) => string][] = [
    ["Category", (skill) => skill.category],
    ["Purpose", (skill) => skill.purpose],
    ["Practical use", (skill) => skill.practicalUse],
    [
      "Projects",
      (skill) =>
        skill.evidence
          .map(
            (item) =>
              item.projectName ||
              getProjectName(item.projectId)
          )
          .join(", ") || "No public project evidence",
    ],
    [
      "Practical applications",
      (skill) => skill.applications.join(", "),
    ],
  ];

  const updateSelection = (index: number, value: string) => {
    setIds((current) =>
      current.map((id, position) =>
        position === index ? value : id
      )
    );
  };

  if (skills.length < 2) return null;

  return (
    <section
      className="shell mt-16 sm:mt-20"
      aria-labelledby="compare-heading"
    >
      <div className="mb-6 max-w-2xl">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet">
          <ArrowDownUp className="h-4 w-4" />
          Technology comparison
        </div>

        <h2 id="compare-heading" className="h2">
          Compare technologies
        </h2>

        <p className="mt-2 leading-relaxed text-muted">
          Compare their purposes, practical applications, and
          documented project usage.
        </p>
      </div>

      <div className="panel">
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1].map((index) => (
            <label
              key={index}
              className="block text-sm font-medium text-muted"
            >
              {index === 0
                ? "First technology"
                : "Second technology"}

              <select
                className="field mt-2"
                value={ids[index]}
                onChange={(event) =>
                  updateSelection(index, event.target.value)
                }
              >
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        {sameSelection && (
          <p className="mt-3 text-sm text-muted" role="status">
            Select two different technologies to compare them.
          </p>
        )}

        {first && second && (
          <div className="mt-6 overflow-x-auto">
            <dl className="min-w-0">
              {rows.map(([label, getValue]) => (
                <div
                  key={label}
                  className="grid gap-3 border-t border-line py-4 sm:grid-cols-[160px_minmax(0,1fr)]"
                >
                  <dt className="text-sm font-semibold text-violet">
                    {label}
                  </dt>

                  <dd className="grid min-w-0 gap-4 sm:grid-cols-2">
                    {[first, second].map((skill, index) => (
                      <div
                        key={`${skill.id}-${index}`}
                        className="min-w-0 break-words text-sm"
                      >
                        <p className="mb-1 font-semibold text-foreground">
                          {skill.name}
                        </p>
                        <p className="leading-relaxed text-muted">
                          {getValue(skill) || "Not documented"}
                        </p>
                      </div>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Main skills explorer                                                       */
/* -------------------------------------------------------------------------- */

export default function SkillsExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedSkill = searchParams.get("skill");

  const selected =
    (requestedSkill ? byId(requestedSkill) : undefined) ??
    byId(DEFAULT_SKILL_ID) ??
    skills[0];

  const [category, setCategory] = useState<
    SkillCategory | "All"
  >("All");

  const [query, setQuery] = useState("");

  /* Keep the URL synchronized with the selected skill. */
  useEffect(() => {
    if (!selected) return;

    if (requestedSkill !== selected.id) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("skill", selected.id);

      router.replace(`/skills?${params.toString()}`, {
        scroll: false,
      });
    }
  }, [selected, requestedSkill, router, searchParams]);

  /*
   * Search results are independent from the technology dropdown.
   * The dropdown always uses the complete skills array.
   */
  const searchResults = useMemo(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) return [];

    return skills.filter((skill) => {
      const matchesQuery = matchesSearch(skill, trimmedQuery);
      const matchesCategory =
        category === "All" || skill.category === category;

      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const pick = (id: string) => {
    if (!byId(id) || id === selected?.id) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("skill", id);

    router.replace(`/skills?${params.toString()}`, {
      scroll: false,
    });
  };

  const clearSearch = () => setQuery("");

  const clearFilters = () => {
    setCategory("All");
    setQuery("");
  };

  if (!selected) {
    return (
      <section className="shell py-0">
        <div className="panel text-center">
          <Code2 className="mx-auto mb-3 h-8 w-8 text-muted" />
          <h2 className="h3">No skills available</h2>
          <p className="mt-2 text-sm text-muted">
            Add skills to the skills content file to display them here.
          </p>
        </div>
      </section>
    );
  }

  const evidence = selected.evidence ?? [];
  const hasQuery = query.trim().length > 0;
  const hasFilters = hasQuery || category !== "All";

  return (
    <>
      <section className="shell mt-1 sm:mt-2">
        {/* Introduction */}
        <div className="mb-5 max-w-3xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue">
            <Layers3 className="h-4 w-4" />
            Interactive skill directory
          </div>

          <h2 className="h2">Explore my technical skills</h2>

          <p className="mt-2 leading-relaxed text-muted">
            Browse the technologies I use, understand their practical
            applications, and explore the projects where they are
            documented.
          </p>
        </div>

        {/* Search and selection controls */}
        <div className="panel !p-4 sm:!p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(140px,0.75fr)_minmax(180px,1fr)_minmax(190px,1.2fr)] lg:items-end">
            {/* Category filter */}
            <label className="block min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                Category
              </span>

              <select
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value === "All"
                      ? "All"
                      : (event.target.value as SkillCategory)
                  )
                }
                className="field !h-10 !py-2 text-sm"
                aria-label="Filter search results by category"
              >
                <option value="All">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {/* Technology dropdown: always shows every skill */}
            <label className="block min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                Choose technology
              </span>

              <select
                value={selected.id}
                onChange={(event) => pick(event.target.value)}
                className="field !h-10 !py-2 text-sm"
                aria-label="Choose a technology"
              >
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Search input */}
            <label className="block min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                Search skills
              </span>

              <span className="relative block">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                />

                <input
                  type="search"
                  aria-label="Search technologies"
                  placeholder="Search technologies..."
                  className="field !h-10 !py-2 !pl-9 !pr-9 text-sm"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />

                {query && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded text-muted transition-colors hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </span>
            </label>
          </div>

          {/* Search results: displayed directly below the search bar */}
          {hasQuery && (
            <div
              className="mt-4 border-t border-line pt-4"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Search results
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {searchResults.length} matching{" "}
                    {searchResults.length === 1
                      ? "technology"
                      : "technologies"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={clearSearch}
                  className="text-xs font-semibold text-blue transition-colors hover:text-violet"
                >
                  Clear search
                </button>
              </div>

              {searchResults.length > 0 ? (
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map((skill) => {
                    const isSelected = skill.id === selected.id;

                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
                          onClick={() => pick(skill.id)}
                          aria-current={isSelected ? "true" : undefined}
                          className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all ${
                            isSelected
                              ? "border-blue/50 bg-blue/10"
                              : "border-line bg-surface-2 hover:border-blue/40 hover:bg-panel"
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-foreground">
                              {skill.name}
                            </span>
                            <span className="mt-1 block truncate text-xs text-muted">
                              {skill.category}
                            </span>
                          </span>

                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted">
                            {isSelected ? (
                              <Code2 className="h-4 w-4 text-blue" />
                            ) : (
                              <ArrowRight className="h-4 w-4" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="rounded-xl border border-dashed border-line px-4 py-6 text-center">
                  <Search className="mx-auto mb-2 h-6 w-6 text-muted" />
                  <p className="text-sm font-semibold">
                    No matching technologies found
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Try another keyword or choose a different category.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Filter status */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <p className="text-xs text-muted">
              Available technologies{" "}
              <span className="font-semibold text-foreground">
                {skills.length}
              </span>
            </p>

            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">
                {categories.length} categories
              </span>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue transition-colors hover:text-violet"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Relationship map and technology information */}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Relationship map */}
          <section
            className="panel min-w-0"
            aria-labelledby="graph-heading"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue">
                  <GitBranch className="h-4 w-4" />
                  Technology connections
                </div>

                <h2 id="graph-heading" className="h3">
                  Relationship map
                </h2>

                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Explore the connections around {selected.name}.
                </p>
              </div>

              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-blue/20 bg-blue/10 text-blue">
                <GitBranch className="h-4 w-4" />
              </span>
            </div>

            <Graph skill={selected} onPick={pick} />
          </section>

          {/* Technology details */}
          <article
            className="panel min-w-0"
            aria-labelledby="technology-heading"
            aria-live="polite"
            aria-atomic="true"
            data-testid="skill-detail"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip !border-blue/30 !bg-blue/10 !text-blue">
                {selected.category}
              </span>

              <span className="text-xs text-muted">
                {evidence.length} documented project
                {evidence.length === 1 ? "" : "s"}
              </span>
            </div>

            <h2
              id="technology-heading"
              className="h2 mt-3 break-words"
            >
              {selected.name}
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              {selected.overview}
            </p>

            <dl className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="text-sm font-semibold text-violet">
                  Main purpose
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {selected.purpose || "Not documented"}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="text-sm font-semibold text-violet">
                  Practical use
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {selected.practicalUse || "Not documented"}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="text-sm font-semibold text-violet">
                  Learning focus
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {selected.learning?.details?.join(" ") ||
                    "No learning details are documented."}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="text-sm font-semibold text-violet">
                  Practical applications
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {selected.applications?.join(", ") ||
                    "Not documented"}
                </dd>
              </div>
            </dl>

            {/* Related technologies */}
            {selected.related?.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-sm font-semibold">
                  Related technologies
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.related.map((id) => {
                    const related = byId(id);

                    if (!related) return null;

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => pick(id)}
                        className="chip !text-xs transition-colors hover:!border-blue/50 hover:!text-blue"
                      >
                        {related.name}
                        <ArrowRight className="ml-1 inline h-3 w-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        </div>

        {/* Implementation evidence */}
        <section
          className="panel mt-5 min-w-0"
          aria-labelledby="evidence-heading"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue">
                <Code2 className="h-4 w-4" />
                Practical project experience
              </div>

              <h2 id="evidence-heading" className="h3">
                Implementation evidence
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-muted">
                Projects that demonstrate the practical use of{" "}
                {selected.name}.
              </p>
            </div>

            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue/20 bg-blue/10 text-blue">
              <Code2 className="h-5 w-5" />
            </span>
          </div>

          {evidence.length ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {evidence.map((item) => {
                const projectName =
                  item.projectName ||
                  getProjectName(item.projectId);

                return (
                  <li
                    key={item.projectId}
                    className="group flex min-w-0 flex-col rounded-xl border border-line bg-surface-2 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-blue/20 bg-blue/10 text-blue">
                          <Code2 className="h-4 w-4" />
                        </span>

                        <h3 className="min-w-0 break-words text-sm font-semibold">
                          {projectName}
                        </h3>
                      </div>

                      <span className="shrink-0 text-xs text-muted">
                        Project
                      </span>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {item.description ||
                        "Project implementation evidence is documented."}
                    </p>

                    {getProject(item.projectId) ? (
                      <Link
                        href={`/projects/${item.projectId}`}
                        className="group/link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue transition-colors hover:text-violet"
                      >
                        Explore project
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    ) : (
                      <span className="mt-4 text-xs text-muted">
                        Project details are not available
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-line bg-surface-2 p-5">
              <p className="text-sm leading-relaxed text-muted">
                Listed on my résumé. The public repositories reviewed
                for this site do not yet show documented project
                evidence for this skill.
              </p>
            </div>
          )}
        </section>
      </section>

      {/* Technology comparison */}
      <Compare />

      {/* Soft skills */}
      <section
        className="shell mt-16 sm:mt-20"
        aria-labelledby="soft-skills-heading"
      >
        <div className="mb-5 max-w-2xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet">
            <Layers3 className="h-4 w-4" />
            Beyond technical knowledge
          </div>

          <h2 id="soft-skills-heading" className="h2">
            Working skills
          </h2>

          <p className="mt-2 leading-relaxed text-muted">
            Professional and collaborative skills that support
            effective development and teamwork.
          </p>
        </div>

        <ul
          className="flex flex-wrap gap-2"
          aria-label="Working skills"
        >
          {softSkills.map((skill) => (
            <li key={skill.id}>
              <span
                className="chip !text-sm sm:!text-base"
                title={skill.description}
              >
                {skill.name}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
