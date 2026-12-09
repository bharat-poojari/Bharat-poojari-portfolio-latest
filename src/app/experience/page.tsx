import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { experience } from "@/content/experience";

export const metadata: Metadata = { title: "Experience", description: "Prompt Engineering internship at ProEdge Learning.", alternates: { canonical: "/experience" } };

const badge = { documented: "Documented", derived: "Summarised from résumé", pending: "Awaiting details" };

export default function Page() {
  return (
    <>
      <PageHead chapter="Field arc" title="Experience" tone="violet" lede={`${experience.role} at ${experience.organization}, ${experience.parent}`}>
        <ol className="mt-8 grid max-w-2xl grid-cols-3" aria-label="Internship timeline">
          {experience.months.map((m) => <li key={m} className="border-t-2 border-violet pt-3 text-sm">{m}</li>)}
        </ol>
      </PageHead>
      <div className="shell mt-12 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Internship chapters" className="hidden lg:block">
          <ul className="sticky top-24 grid gap-1 text-sm">{experience.chapters.map((c) => <li key={c.id}><a href={`#${c.id}`} className="text-muted hover:text-text">{c.title}</a></li>)}</ul>
        </nav>
        <div className="grid gap-3">
          {experience.chapters.map((c, i) => (
            <Reveal key={c.id}>
              <details id={c.id} className="panel scroll-mt-24 !py-4" open={i < 3}>
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                  <h2 className="h3">{c.title}</h2><span className="chip">{badge[c.status]}</span>
                </summary>
                {c.items.length ? <ul className="mt-3 grid list-disc gap-1 pl-5">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  : <p className="mt-3 text-muted">Specific challenges and how they were solved have not been written up yet.</p>}
              </details>
            </Reveal>
          ))}
          <p className="mt-4"><Link className="link" href="/projects/offyai">Read the OffyAI case study</Link></p>
        </div>
      </div>
    </>
  );
}
