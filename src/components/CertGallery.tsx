"use client";
import { useState } from "react";
import { certifications } from "@/content/certifications";
import DocViewer from "./DocViewer";

const filters = ["All", ...new Set(certifications.map((c) => c.category))];

export default function CertGallery() {
  const [filter, setFilter] = useState("All");
  return (
    <div className="shell mt-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
        {filters.map((f) => <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="mt-6 grid gap-6">
        {certifications.filter((c) => filter === "All" || c.category === filter).map((c) => (
          <article key={c.id} id={c.id} className="panel grid scroll-mt-24 gap-6 md:grid-cols-[1fr_1.3fr]">
            <div>
              {c.document ? <DocViewer doc={c.document} /> : (
                <div className="grid h-56 place-items-center rounded-xl border border-dashed border-line p-4 text-center text-muted">Certificate file not yet added.</div>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-violet">{c.category}</p>
              <h2 className="h3 mt-1 !text-2xl">{c.title}</h2>
              <p className="mt-1 text-muted">{c.issuer} · {c.date}</p>
              {c.credentialId && <p className="mt-1 text-sm">Credential ID: <code>{c.credentialId}</code></p>}
              <details className="mt-4 border-t border-line pt-3">
                <summary className="cursor-pointer font-semibold">What it covers</summary>
                <dl className="mt-3 grid gap-3 text-sm">
                  {([["Learning objective", c.objectives], ["Topics covered", c.topics.join(", ")], ["Skills developed", c.skills.join(", ")], ["Practical applications", c.applications], ["Why it is relevant", c.relevance]] as const).map(([k, v]) => (
                    <div key={k}><dt className="font-semibold text-muted">{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
