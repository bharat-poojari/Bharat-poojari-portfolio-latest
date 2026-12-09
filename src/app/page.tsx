import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { categories, skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { evolution } from "@/content/site";

function Head({ title, href, action }: { title: string; href: string; action: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h2 className="h2">{title}</h2>
      <Link href={href} className="link">{action} <ArrowUpRight size={16} /></Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="shell mt-20">
        <Head title="Featured projects" href="/projects" action="View all projects" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 90}>
              <Link href={`/projects/${p.slug}`} className="panel group block h-full overflow-hidden !p-0 hover:border-blue">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.shots[0].src} alt="" loading="lazy" className="h-56 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="relative bg-surface p-5">
                  <p className="text-sm text-violet">{p.category}</p>
                  <h3 className="h3 mt-1 !text-2xl">{p.name}</h3>
                  <p className="mt-2 text-muted">{p.tagline}</p>
                  <p className="link mt-3 text-sm">View Details</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-24">
        <Reveal>
          <Head title="Education" href="/education" action="View academic journey" />
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {education.map((e) => (
              <li key={e.id} className="bg-surface p-6">
                <Link href={`/education?level=${e.id}`} className="block">
                  <p className="font-display text-4xl font-bold text-blue">{e.score}</p>
                  <h3 className="h3 mt-3">{e.degree}</h3>
                  <p className="mt-1 text-sm text-muted">{e.institution} · {e.duration}</p>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="shell mt-24 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <Head title="Internship" href="/experience" action="View Details" />
          <div className="panel">
            <h3 className="h3">{experience.role}</h3>
            <p className="text-muted">{experience.organization} · {experience.duration}</p>
            <p className="mt-4">Built responsive sites with Claude and other AI tools, debugged with AI-assisted workflows and independently developed OffyAI.</p>
          </div>
        </Reveal>
        <Reveal delay={90}>
          <Head title="Certifications" href="/certifications" action="View Details" />
          <ul className="panel divide-y divide-line !py-2">
            {certifications.map((c) => <li key={c.id} className="py-3"><Link href={`/certifications#${c.id}`} className="font-semibold hover:text-blue">{c.title}</Link><p className="text-sm text-muted">{c.issuer} · {c.date}</p></li>)}
          </ul>
        </Reveal>
      </section>

      <section className="shell mt-24">
        <Reveal>
          <Head title="Technology" href="/skills" action="View Details" />
          <dl className="border-t border-line">
            {categories.map((c) => (
              <div key={c} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="font-display font-semibold">{c}</dt>
                <dd className="flex flex-wrap gap-2">{skills.filter((s) => s.category === c).map((s) => <Link key={s.id} href={`/skills?skill=${s.id}`} className="chip hover:text-text">{s.name}</Link>)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="shell mt-24" aria-labelledby="evolution-h">
        <h2 id="evolution-h" className="h2">My Portfolio Evolution</h2>
        <p className="lede mt-3">Three earlier experiments that led to this one.</p>
        <ol className="mt-8 border-l border-line">
          {evolution.map((e, i) => (
            <li key={e.url} className="relative pb-8 pl-8">
              <span aria-hidden="true" className="absolute -left-1.5 top-2 size-3 rounded-full bg-violet" />
              <Reveal delay={i * 80}>
                <h3 className="h3">{e.name}</h3>
                <p className="mt-1 max-w-2xl text-muted">{e.note}</p>
                <a className="link mt-2 break-all text-sm" href={e.url} target="_blank" rel="noopener noreferrer">{e.host} <ArrowUpRight size={14} /></a>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
