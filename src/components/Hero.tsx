"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Download, Mail, MessageCircle, Phone } from "lucide-react";
import { site, socials } from "@/content/site";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-word]", { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.12 });
      gsap.from("[data-portrait]", { clipPath: "inset(100% 0 0 0)", duration: 1.3, ease: "power3.inOut" });
    }, el);
    const move = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      gsap.utils.toArray<HTMLElement>("[data-depth]", el).forEach((layer) => {
        const d = Number(layer.dataset.depth);
        gsap.to(layer, { x: x * d, y: y * d * 0.5, duration: 0.8, overwrite: "auto" });
      });
    };
    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); ctx.revert(); };
  }, []);

  return (
    <div ref={root} className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-50" />
      <div className="shell grid items-end gap-8 pt-10 md:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10 self-center pb-6 md:pb-12">
          <p className="chip"><span className="size-2 rounded-full bg-good" aria-hidden="true" /> Open to entry-level roles</p>
          <h1 className="mt-5 text-[clamp(2.6rem,5.4vw,4.5rem)] font-bold leading-[0.95]">
            {site.name.split(" ").map((w, i) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-top">
                <span data-word className={`inline-block ${i === 2 ? "text-blue" : ""}`}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="mt-4 font-display text-lg text-violet md:text-xl">{site.title}</p>
          <p className="lede mt-4">{site.summary}</p>
          <p className="mt-3 max-w-xl text-sm text-muted">{site.direction}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">Explore Portfolio <ArrowRight size={18} /></Link>
            <a href={site.resume} download className="btn"><Download size={18} /> Download Resume</a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Contact shortcuts">
            <li><a className="link" href={`mailto:${site.email}`}><Mail size={15} /> Email</a></li>
            <li><a className="link" href={`tel:${site.phoneIntl}`}><Phone size={15} /> Call</a></li>
            {socials.map((s) => <li key={s.id}><a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.id === "whatsapp" && <MessageCircle size={15} />}{s.label}</a></li>)}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-md self-end">
          <div aria-hidden="true" data-depth="-36" className="absolute inset-x-6 bottom-0 top-10 -z-10 rounded-t-full border border-line bg-gradient-to-b from-violet/30 via-blue/15 to-transparent" />
          <div aria-hidden="true" data-depth="-60" className="drift absolute -right-6 top-4 -z-10 size-48 rounded-full bg-blue/30 blur-3xl" />
          <div data-depth="14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-portrait src={site.photo} alt={`Portrait of ${site.name}`} width={900} height={935} fetchPriority="high"
              className="w-full [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]" />
          </div>
          <p aria-hidden="true" data-depth="40" className="absolute bottom-6 left-0 rounded-xl border border-line bg-surface/80 px-4 py-2 text-sm backdrop-blur-md">Sirsi, Karnataka</p>
        </div>
      </div>
    </div>
  );
}
