import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "Engineering case studies: OffyAI, Furniqo, PrimeNews, CodePolish and more.", alternates: { canonical: "/projects" } };

export default function Page() {
  return (
    <>
      <PageHead chapter="Campaigns" title="Projects" tone="violet" lede="Each case study is written from the source code: what it does, how it is put together and what is still missing." />
      <div className="shell mt-14 grid gap-16">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <article className="grid items-center gap-6 md:grid-cols-2">
              <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`block overflow-hidden rounded-2xl border border-line ${i % 2 ? "md:order-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.shots[0].src} alt="" loading="lazy" className="aspect-video w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]" />
              </Link>
              <div>
                <p className="text-sm text-violet">{p.category}</p>
                <h2 className="h2 mt-1">{p.name}</h2>
                <p className="mt-3 text-muted">{p.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                <Link href={`/projects/${p.slug}`} className="btn mt-5">Read case study<span className="sr-only">: {p.name}</span></Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
