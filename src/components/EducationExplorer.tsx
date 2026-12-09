"use client";
import dynamic from "next/dynamic";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { education } from "@/content/education";
import DocViewer from "./DocViewer";
import { useHasWebGL, useReducedMotion } from "./hooks";

const Scene = dynamic(() => import("./EducationScene"), { ssr: false });

export default function EducationExplorer() {
  const router = useRouter();
  const level = useSearchParams().get("level");
  const found = education.findIndex((e) => e.id === level);
  const active = found < 0 ? education.length - 1 : found;
  const select = (i: number) => router.replace(`/education?level=${education[i].id}`, { scroll: false });
  const still = useReducedMotion();
  const webgl = useHasWebGL();
  const e = education[active];

  const onKey = (ev: React.KeyboardEvent) => {
    const d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const next = (active + d + education.length) % education.length;
    select(next);
    document.getElementById(`tab-${education[next].id}`)?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell mt-10">
        <div className="panel overflow-hidden !p-0">
          <div className="h-64 md:h-80" aria-hidden="true">
            {webgl && <Scene active={active} still={still} onSelect={select} />}
          </div>
          <div role="tablist" aria-label="Academic milestones" className="grid grid-cols-3 border-t border-line" onKeyDown={onKey}>
            {education.map((m, i) => (
              <button key={m.id} id={`tab-${m.id}`} role="tab" type="button" aria-selected={i === active} aria-controls="academic-panel" tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)} className={`cursor-pointer border-line px-2 py-4 text-center [&:not(:last-child)]:border-r ${i === active ? "bg-surface-2" : ""}`}>
                <span className="block font-display text-lg font-bold">{m.short}</span>
                <span className="block text-xs text-muted">{m.duration}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={e.id} id="academic-panel" role="tabpanel" aria-labelledby={`tab-${e.id}`} tabIndex={0}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
            className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="panel min-w-0">
              <h2 className="h2">{e.degree}</h2>
              <p className="mt-2 text-muted">{e.institution}<br />{e.board} · {e.duration}</p>
              <p className="mt-5"><span className="font-display text-4xl font-bold text-blue">{e.score}</span> <span className="text-muted">{e.scoreLabel}</span></p>
              {e.verifiedNote && <p className="text-sm text-muted">{e.verifiedNote}</p>}
              <h3 className="h3 mt-8">Achievements</h3>
              <ul className="mt-2 list-disc pl-5">{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              <h3 className="h3 mt-6">Learning outcomes</h3>
              <ul className="mt-2 list-disc pl-5">{e.outcomes.map((a) => <li key={a}>{a}</li>)}</ul>
              <h3 className="h3 mt-6">Subjects</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{e.subjects.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              {(e.marks || e.semesters) && (
                <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Marks table">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">Results for {e.degree}</caption>
                    <thead className="text-muted">
                      <tr className="border-b border-line">{(e.marks ? ["Subject", "Marks"] : ["Semester", "Exam", "Percentage", "SGPA", "CGPA"]).map((h) => <th key={h} scope="col" className="py-2 pr-3">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {e.marks?.map((m) => <tr key={m.subject} className="border-b border-line"><th scope="row" className="py-2 pr-3 font-normal">{m.subject}</th><td>{m.obtained} / {m.max}</td></tr>)}
                      {e.semesters?.map((s) => <tr key={s.name} className="border-b border-line"><th scope="row" className="py-2 pr-3 font-normal">{s.name}</th><td className="pr-3">{s.exam}</td><td className="pr-3">{s.percentage}</td><td className="pr-3">{s.sgpa}</td><td>{s.cgpa}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="panel h-fit min-w-0">
              <h3 className="h3 mb-4">{e.document.label}</h3>
              <DocViewer doc={e.document} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
