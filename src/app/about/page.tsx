import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "Who Bharat Chandru Poojari is, how he works and where he is heading.", alternates: { canonical: "/about" } };

const arcs = [
  { tag: "Now", title: "What I have done", items: ["Completed a BCA at JMJ BCA College, Sirsi, with a 9.02/10 CGPA.", "Interned as a Prompt Engineering Intern at ProEdge Learning.", "Built and deployed OffyAI, Furniqo, PrimeNews and CodePolish."] },
  { tag: "Curious about", title: "What pulls me in", items: ["Local AI and running models on everyday hardware.", "Interfaces that feel clear and responsive.", "Developer tools that remove small, repeated chores."] },
  { tag: "Next", title: "Where I am heading", items: ["An entry-level role in software development, web development or QA/testing.", "Deeper full-stack engineering with stronger automated testing.", "Products that combine AI with careful frontend work."] },
];
const habits = [
  ["Reproduce first", "A bug I can repeat is a bug I can fix. I narrow it to the smallest case before changing code."],
  ["Read what the code does", "Documentation states intent. The running program is the evidence."],
  ["Learn by shipping", "Each project is deployed or published, so it has to work outside my own machine."],
  ["Check the AI", "AI tools draft quickly. I review, test and refine what they produce."],
];

export default function About() {
  return (
    <>
      <PageHead chapter="Origin arc" title="About" tone="violet" lede={`${site.summary}`}>
        <p className="mt-4 text-muted">Based in {site.location}. I speak {site.languages.join(", ")}.</p>
      </PageHead>
      <section className="shell mt-14 grid gap-5 md:grid-cols-3" aria-label="Present, interests and goals">
        {arcs.map((a, i) => (
          <Reveal key={a.tag} delay={i * 90}>
            <div className="panel h-full">
              <p className="text-sm font-semibold text-violet">{a.tag}</p>
              <h2 className="h3 mt-1">{a.title}</h2>
              <ul className="mt-4 grid list-disc gap-2 pl-5">{a.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="shell mt-20">
        <h2 className="h2">How I solve problems</h2>
        <ol className="mt-6 border-t border-line">
          {habits.map(([t, d], i) => (
            <li key={t}><Reveal><div className="grid gap-2 border-b border-line py-6 md:grid-cols-[5rem_18rem_1fr]">
              <span className="font-display text-2xl text-blue" aria-hidden="true">{i + 1}</span>
              <h3 className="h3">{t}</h3><p className="text-muted">{d}</p>
            </div></Reveal></li>
          ))}
        </ol>
      </section>
      <section className="shell mt-20">
        <blockquote className="panel font-display text-2xl leading-snug md:text-4xl">“Every arc starts the same way: something does not work yet. Then you train until it does.”</blockquote>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/projects" className="btn btn-primary">See the work</Link><Link href="/contact" className="btn">Get in touch</Link></div>
      </section>
    </>
  );
}
