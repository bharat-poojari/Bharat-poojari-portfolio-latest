"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { categories, skills, softSkills, type Category, type Skill } from "@/content/skills";
import { getProject } from "@/content/projects";

const byId = (id: string) => skills.find((s) => s.id === id);

/** Selected skill in the middle; related skills and projects that use it around it. */
function Graph({ skill, onPick }: { skill: Skill; onPick: (id: string) => void }) {
  const router = useRouter();
  const nodes = [
    ...skill.related.flatMap((id) => { const s = byId(id); return s ? [{ key: id, label: s.name, kind: "skill" as const }] : []; }),
    ...Object.keys(skill.evidence).map((slug) => ({ key: slug, label: getProject(slug)?.name ?? slug, kind: "project" as const })),
  ];
  const placed = nodes.map((n, i) => {
    const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2 + 0.35;
    return { ...n, x: 300 + Math.cos(a) * 205, y: 190 + Math.sin(a) * 140 };
  });
  const act = (n: (typeof placed)[number]) => (n.kind === "skill" ? onPick(n.key) : router.push(`/projects/${n.key}`));
  return (
    <svg viewBox="0 0 600 380" className="w-full" role="group" aria-label={`Relationship graph for ${skill.name}`}>
      {placed.map((n) => <line key={n.key} x1="300" y1="190" x2={n.x} y2={n.y} stroke={n.kind === "project" ? "var(--violet)" : "var(--blue)"} strokeWidth="1.5" className="pulse-line" opacity=".7" />)}
      <circle cx="300" cy="190" r="58" fill="var(--surface-2)" stroke="var(--blue)" strokeWidth="2" />
      <text x="300" y="195" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="700">{skill.name}</text>
      {placed.map((n) => (
        <g key={n.key} role="link" tabIndex={0} aria-label={`${n.kind === "skill" ? "Skill" : "Project"}: ${n.label}`} className="cursor-pointer"
          onClick={() => act(n)} onKeyDown={(e) => e.key === "Enter" && act(n)}>
          <rect x={n.x - 78} y={n.y - 20} width="156" height="40" rx={n.kind === "skill" ? 20 : 6} fill="var(--surface)" stroke={n.kind === "skill" ? "var(--blue)" : "var(--violet)"} />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fill="var(--text)" fontSize={n.label.length > 18 ? 11 : 14}>{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function Compare() {
  const [ids, setIds] = useState(["react", "tailwind"]);
  const pair = ids.map((id) => byId(id)!);
  const rows: [string, (s: Skill) => string][] = [
    ["Category", (s) => s.category], ["Purpose", (s) => s.purpose], ["Why it is used", (s) => s.why],
    ["Projects", (s) => Object.keys(s.evidence).map((p) => getProject(p)?.name).join(", ") || "No public project evidence"],
    ["Practical applications", (s) => s.applications],
  ];
  return (
    <section className="shell mt-16" aria-labelledby="compare-h">
      <h2 id="compare-h" className="h2">Compare two technologies</h2>
      <div className="panel mt-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1].map((n) => (
            <label key={n} className="text-sm text-muted">{n ? "Second" : "First"} technology
              <select className="field mt-1" value={ids[n]} onChange={(e) => setIds((c) => c.map((v, i) => (i === n ? e.target.value : v)))}>
                {skills.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
          ))}
        </div>
        <dl className="mt-5">
          {rows.map(([label, get]) => (
            <div key={label} className="border-t border-line py-3">
              <dt className="text-sm font-semibold text-violet">{label}</dt>
              <dd className="mt-1 grid gap-3 sm:grid-cols-2">{pair.map((s, i) => <p key={i}><span className="font-semibold sm:sr-only">{s.name}: </span>{get(s)}</p>)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function SkillsExplorer() {
  const router = useRouter();
  const selected = byId(useSearchParams().get("skill") ?? "") ?? byId("react")!;
  const [category, setCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const visible = skills.filter((s) => (category === "All" || s.category === category) && s.name.toLowerCase().includes(query.trim().toLowerCase()));
  const pick = (id: string) => router.replace(`/skills?skill=${id}`, { scroll: false });
  const evidence = Object.entries(selected.evidence);

  return (
    <>
      <div className="shell mt-10">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {(["All", ...categories] as const).map((c) => <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
          <input type="search" aria-label="Filter skills" placeholder="Filter skills…" className="field sm:ml-auto sm:!w-60" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
          {visible.map((s) => <li key={s.id}><button type="button" className="chip !text-base" aria-pressed={s.id === selected.id} onClick={() => pick(s.id)}>{s.name}</button></li>)}
        </ul>
        {!visible.length && <p className="mt-4 text-muted">No skill matches that filter.</p>}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="panel">
            <h2 className="h3">Relationship map</h2>
            <p className="text-sm text-muted">Rounded nodes are related skills. Square nodes are projects.</p>
            <Graph skill={selected} onPick={pick} />
          </div>
          <article className="panel" aria-live="polite" data-testid="skill-detail">
            <p className="text-sm font-semibold text-blue">{selected.category}</p>
            <h2 className="h2 mt-1">{selected.name}</h2>
            <p className="mt-3">{selected.overview}</p>
            <dl className="mt-5 grid gap-3 text-sm">
              {([["Main purpose", selected.purpose], ["Why it is used", selected.why], ["Where it was learned", selected.learned || "No formal source is documented."], ["Practical applications", selected.applications]] as const).map(([k, v]) => (
                <div key={k}><dt className="font-semibold text-muted">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <h3 className="h3 mt-6">Implementation evidence</h3>
            {evidence.length ? (
              <ul className="mt-2 grid gap-3">{evidence.map(([slug, text]) => <li key={slug}><Link className="link" href={`/projects/${slug}`}>{getProject(slug)?.name}</Link><p className="text-sm">{text}</p></li>)}</ul>
            ) : <p className="mt-2 text-sm text-muted">Listed on my résumé. The public repositories reviewed for this site do not yet show it.</p>}
          </article>
        </div>
      </div>
      <Compare />
      <section className="shell mt-16" aria-labelledby="soft-h">
        <h2 id="soft-h" className="h2">Working skills</h2>
        <ul className="mt-5 flex flex-wrap gap-2">{softSkills.map((s) => <li key={s} className="chip !text-base">{s}</li>)}</ul>
      </section>
    </>
  );
}
