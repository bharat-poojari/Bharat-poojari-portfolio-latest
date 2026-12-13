"use client";

import { useEffect, useState } from "react";

type TocItem = {
  id: string;
  label: string;
};

type OnThisPageProps = {
  items: TocItem[];
  topOffset: string;
};

export default function OnThisPage({ items, topOffset }: OnThisPageProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;

    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target instanceof HTMLElement) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-18% 0px -72% 0px",
        threshold: [0, 0.1, 0.5, 1],
      }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside
      aria-label="Case study navigation"
      style={{ top: topOffset }}
      className="hidden h-fit max-h-[calc(100vh-var(--header-h,4rem)-2rem)] self-start overflow-y-auto overscroll-contain lg:sticky lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:block"
    >
      <div className="border-l border-line pl-3">
        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
          On this page
        </p>

        <nav aria-label="Page sections">
          <ul className="grid gap-1">
            {items.map((item, index) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex items-center gap-2 rounded-md border-l-2 py-2 pl-2 pr-2 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue ${
                      isActive
                        ? "-ml-px border-blue bg-blue/10 font-semibold text-blue"
                        : "-ml-px border-transparent text-muted hover:border-blue/40 hover:bg-blue/5 hover:text-blue"
                    }`}
                  >
                    <span
                      className={`w-5 shrink-0 font-mono text-[9px] transition-colors ${
                        isActive
                          ? "text-blue"
                          : "text-subtle group-hover:text-blue"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-5 border-t border-line pt-3">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-xs font-semibold text-muted transition-colors hover:bg-blue/5 hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            <span aria-hidden="true">←</span>
            All projects
          </a>
        </div>
      </div>
    </aside>
  );
}
