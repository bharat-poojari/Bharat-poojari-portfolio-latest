import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import PageHead from "@/components/PageHead";
import Architecture from "@/components/Architecture";
import Gallery from "@/components/Gallery";
import { getProject, projects, relatedProjects } from "@/content/projects";
import { skills } from "@/content/skills";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.tagline, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

function Chapter({ id, title, children, open = false }: { id: string; title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details id={id} open={open} className="panel scroll-mt-24 !py-4">
      <summary className="cursor-pointer"><h2 className="h3 inline">{title}</h2></summary>
      <div className="mt-3 grid gap-3">{children}</div>
    </details>
  );
}
const List = ({ items }: { items: string[] }) => <ul className="grid list-disc gap-1 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const index = projects.indexOf(p);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHead chapter={p.category} title={p.name} lede={p.tagline} crumbs={[{ href: "/projects", label: "Projects" }]}>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">Live demonstration <ArrowUpRight size={16} /></a>}
          <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub repository <ArrowUpRight size={16} /></a>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
          {p.stack.map((name) => {
            const skill = skills.find((s) => s.name === name || s.name.startsWith(`${name} (`));
            return <li key={name}>{skill ? <Link className="chip hover:text-text" href={`/skills?skill=${skill.id}`}>{name}</Link> : <span className="chip">{name}</span>}</li>;
          })}
        </ul>
        {p.note && <p className="mt-4 text-sm text-muted">{p.note}</p>}
      </PageHead>

      <div className="shell mt-10"><Gallery name={p.name} shots={p.shots} /></div>

      <div className="shell mt-10 grid gap-3">
        <Chapter id="overview" title="Overview" open><p>{p.overview}</p></Chapter>
        <Chapter id="why" title="Why I built it" open><p>{p.why}</p></Chapter>
        <Chapter id="problem" title="The problem" open><p>{p.problem}</p><p className="text-muted"><strong>Target users:</strong> {p.users}</p></Chapter>
        <Chapter id="objectives" title="Objectives and solution"><List items={p.objectives} /><p><strong>Solution:</strong> {p.solution}</p></Chapter>
        <section aria-labelledby="arch-h" className="my-4">
          <h2 id="arch-h" className="h2 mb-4">Architecture</h2>
          <Architecture nodes={p.architecture} />
        </section>
        <Chapter id="workflow" title="System workflow" open>
          <ol className="grid gap-2">{p.workflow.map((w, i) => <li key={w} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-sm text-blue" aria-hidden="true">{i + 1}</span>{w}</li>)}</ol>
        </Chapter>
        <Chapter id="features" title="Core features" open>
          <dl className="grid gap-3 sm:grid-cols-2">{p.features.map((f) => <div key={f.name} className="rounded-xl border border-line p-4"><dt className="font-semibold">{f.name}</dt><dd className="text-sm text-muted">{f.detail}</dd></div>)}</dl>
        </Chapter>
        <Chapter id="implementation" title="Implementation details"><List items={p.implementation} /></Chapter>
        <Chapter id="decisions" title="Technical decisions"><List items={p.decisions} /></Chapter>
        {p.database && <Chapter id="database" title="Data storage"><p>{p.database}</p></Chapter>}
        {p.handled.length > 0 && (
          <Chapter id="challenges" title="Challenges and solutions">
            {p.handled.map((h) => <div key={h.challenge}><p className="font-semibold">{h.challenge}</p><p className="text-muted">{h.solution}</p></div>)}
          </Chapter>
        )}
        <Chapter id="testing" title="Testing and results" open={Boolean(p.results)}>
          <p>{p.testing}</p>
          {p.results && <ul className="grid gap-2">{p.results.map((r) => (
            <li key={r.check} className="flex gap-3 border-t border-line pt-2">
              <span className={`flex w-16 shrink-0 items-center gap-1 font-semibold ${r.outcome === "Pass" ? "text-good" : "text-bad"}`}>{r.outcome === "Pass" ? <Check size={16} /> : <X size={16} />}{r.outcome}</span>
              <span>{r.check}. <span className="text-muted">{r.note}</span></span>
            </li>))}</ul>}
        </Chapter>
        <Chapter id="performance" title="Performance"><p>{p.performance}</p></Chapter>
        {p.learned.length > 0 && <Chapter id="learned" title="What I learned"><List items={p.learned} /></Chapter>}
        <Chapter id="future" title="Future improvements"><List items={p.future} /></Chapter>
      </div>

      <section className="shell mt-16" aria-labelledby="related-h">
        <h2 id="related-h" className="h2">Related projects</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {relatedProjects(p).map((r) => <li key={r.slug}><Link className="panel block h-full hover:border-blue" href={`/projects/${r.slug}`}><h3 className="h3">{r.name}</h3><p className="text-sm text-muted">{r.category}</p></Link></li>)}
        </ul>
        <nav aria-label="Project navigation" className="mt-8 flex flex-wrap justify-between gap-3">
          <Link className="btn" href={`/projects/${prev.slug}`}>← {prev.name}</Link>
          <Link className="btn" href={`/projects/${next.slug}`}>{next.name} →</Link>
        </nav>
      </section>
    </>
  );
}
