
"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Node } from "@/content/projects";

export default function Architecture({ nodes }: { nodes: Node[] }) {
  const [activeId, setActiveId] = useState<string | null>(
    nodes[0]?.id ?? null
  );

  if (nodes.length === 0) {
    return null;
  }

  // Keep the selected node valid if the nodes prop changes.
  const activeNode =
    nodes.find((node) => node.id === activeId) ?? nodes[0];

  return (
    <section
      className="panel overflow-hidden"
      aria-label="Project architecture"
    >
      <div className="flex flex-col gap-5">
        {/* Architecture flow */}
        <ol className="flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center md:gap-3">
          {nodes.map((node, index) => {
            const isActive = node.id === activeNode.id;

            return (
              <li
                key={node.id}
                className="flex flex-col items-center gap-2 md:flex-row md:gap-3"
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Show details for ${node.label}`}
                  onClick={() => setActiveId(node.id)}
                  className={`
                    group relative w-full rounded-xl border px-4 py-3
                    text-left text-sm font-semibold
                    transition-all duration-200 ease-out
                    focus-visible:outline-none
                    focus-visible:ring-2 focus-visible:ring-blue
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-surface
                    md:w-auto md:min-w-32 md:text-center
                    ${
                      isActive
                        ? "border-blue bg-surface-2 text-text shadow-sm"
                        : "border-line bg-surface text-muted hover:border-blue/60 hover:bg-surface-2 hover:text-text"
                    }
                  `}
                >
                  <span className="flex items-center justify-between gap-3 md:justify-center">
                    {node.label}

                    <span
                      className={`
                        h-2 w-2 shrink-0 rounded-full transition-colors
                        ${
                          isActive
                            ? "bg-blue"
                            : "bg-line group-hover:bg-blue/60"
                        }
                      `}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {/* Connector */}
                {index < nodes.length - 1 && (
                  <ArrowRight
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="rotate-90 text-subtle md:rotate-0"
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Selected node details */}
        <div
          key={activeNode.id}
          className="rounded-xl border border-line bg-surface-2/60 p-4 md:p-5"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue" aria-hidden="true" />

            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Architecture detail
            </span>
          </div>

          <h3 className="text-base font-semibold text-text">
            {activeNode.label}
          </h3>

          <p className="mt-2 text-sm leading-7 text-muted">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </section>
  );
}
