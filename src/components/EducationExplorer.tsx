
"use client";

import type { KeyboardEvent } from "react";

import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

import { education } from "@/content/education";
import DocViewer from "./DocViewer";

export default function EducationExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const level = searchParams.get("level");
  const found = education.findIndex((item) => item.id === level);

  const active = found < 0 ? education.length - 1 : found;
  const selected = education[active];

  const select = (index: number) => {
    const item = education[index];

    if (!item) return;

    router.replace(
      `/education?level=${encodeURIComponent(item.id)}`,
      { scroll: false }
    );
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction =
      event.key === "ArrowRight"
        ? 1
        : event.key === "ArrowLeft"
          ? -1
          : 0;

    if (!direction || education.length === 0) return;

    event.preventDefault();

    const next =
      (active + direction + education.length) % education.length;

    select(next);

    document.getElementById(`tab-${education[next].id}`)?.focus();
  };

  if (!selected) {
    return (
      <section className="shell mt-5">
        <div className="panel text-center !p-6">
          <h2 className="h3">Education records unavailable</h2>
          <p className="mt-2 text-sm text-muted">
            Academic milestones will appear here once education records are
            added.
          </p>
        </div>
      </section>
    );
  }

  const marks = selected.performance.marks;
  const semesters = selected.performance.semesters;

  return (
    <MotionConfig reducedMotion="user">
      <section className="shell mt-5">
        {/* Academic milestone navigation */}
        <div className="panel overflow-hidden !p-0">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue">
                Academic journey
              </p>

              <h2 className="mt-0.5 text-base font-bold sm:text-lg">
                Education milestones
              </h2>

              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                Select a stage to explore its academic record.
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted sm:text-xs">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(education.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Academic milestones"
            className="grid grid-cols-3 border-t border-line"
            onKeyDown={onKey}
          >
            {education.map((item, index) => {
              const isActive = index === active;

              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="academic-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(index)}
                  className={`relative cursor-pointer border-line px-2 py-3 text-center transition-colors duration-200 [&:not(:last-child)]:border-r ${
                    isActive
                      ? "bg-surface-2"
                      : "hover:bg-surface-2/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="education-active-indicator"
                      className="absolute inset-x-0 top-0 h-0.5 bg-blue"
                      transition={{
                        duration: 0.25,
                        ease: "easeOut",
                      }}
                    />
                  )}

                  <span
                    className={`block font-display text-sm font-bold sm:text-base ${
                      isActive ? "text-blue" : ""
                    }`}
                  >
                    {item.short}
                  </span>

                  <span className="mt-0.5 block text-[10px] text-muted sm:text-xs">
                    {item.duration}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected academic record */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.id}
            id="academic-panel"
            role="tabpanel"
            aria-labelledby={`tab-${selected.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
          >
            {/* Academic information */}
            <article className="panel min-w-0 !p-4 sm:!p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip !border-blue/30 !bg-blue/10 !text-blue">
                  {selected.short}
                </span>

                <span className="text-xs text-muted">
                  {selected.duration}
                </span>
              </div>

              <h2 className="h2 mt-3 whitespace-nowrap text-base sm:text-xl lg:text-2xl">
  {selected.degree}
</h2>

              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {selected.institution}
                <br />
                {selected.board} · {selected.duration}
              </p>

              {/* Academic result */}
              <div className="mt-4 rounded-xl border border-line bg-surface-2 p-3 sm:p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Academic result
                </p>

                <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-blue sm:text-4xl">
                    {selected.result.value}
                  </span>

                  <span className="text-sm text-muted">
                    {selected.result.label}
                  </span>
                </div>

                
                {selected.result.classification && (
                  <p className="mt-1.5 text-xs text-muted">
                    Classification: {selected.result.classification}
                  </p>
                )}
              </div>

              {/* Achievements */}
              <section className="mt-5">
                <h3 className="h3">Achievements</h3>

                <ul className="mt-2 grid gap-1.5">
                  {selected.performance.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Learning outcomes */}
              <section className="mt-5">
                <h3 className="h3">Learning outcomes</h3>

                <ul className="mt-2 grid gap-1.5">
                  {selected.learningOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Subjects */}
              <section className="mt-5">
                <h3 className="h3">Subjects</h3>

                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {selected.academicProfile.subjects.map((subject) => (
                    <li key={subject} className="chip">
                      {subject}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Marks and semester results */}
              {(marks || semesters) && (
                <section className="mt-5">
                  <h3 className="h3 mb-3">
                    Academic performance
                  </h3>

                  <div
                    className="overflow-x-auto rounded-xl border border-line"
                    tabIndex={0}
                    role="region"
                    aria-label="Academic marks and semester results"
                  >
                    <table className="w-full min-w-[420px] text-left text-sm">
                      <caption className="sr-only">
                        Academic results for {selected.degree}
                      </caption>

                      <thead className="bg-surface-2 text-muted">
                        <tr className="border-b border-line">
                          {(marks
                            ? ["Subject", "Marks"]
                            : [
                                "Semester",
                                "Exam",
                                "Percentage",
                                "SGPA",
                                "CGPA",
                              ]
                          ).map((heading) => (
                            <th
                              key={heading}
                              scope="col"
                              className="whitespace-nowrap px-3 py-2.5 font-semibold"
                            >
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody>
                        {marks?.map((mark) => (
                          <tr
                            key={mark.subject}
                            className="border-b border-line last:border-0"
                          >
                            <th
                              scope="row"
                              className="px-3 py-2.5 font-normal"
                            >
                              {mark.subject}
                            </th>

                            <td className="whitespace-nowrap px-3 py-2.5 font-semibold">
                              {mark.obtained} / {mark.maximum}
                            </td>
                          </tr>
                        ))}

                        {semesters?.map((semester) => (
                          <tr
                            key={semester.name}
                            className="border-b border-line last:border-0"
                          >
                            <th
                              scope="row"
                              className="whitespace-nowrap px-3 py-2.5 font-normal"
                            >
                              {semester.name}
                            </th>

                            <td className="whitespace-nowrap px-3 py-2.5">
                              {semester.exam}
                            </td>

                            <td className="whitespace-nowrap px-3 py-2.5">
                              {semester.percentage}
                            </td>

                            <td className="px-3 py-2.5">
                              {semester.sgpa}
                            </td>

                            <td className="px-3 py-2.5">
                              {semester.cgpa}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </article>

            {/* Academic document */}
            <aside className="panel h-fit min-w-0 !p-4 sm:!p-5">
              <h3 className="h3 mb-3">
                {selected.document.label}
              </h3>

              <DocViewer doc={selected.document} />
            </aside>
          </motion.div>
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
