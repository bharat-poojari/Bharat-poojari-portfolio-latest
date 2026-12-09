"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Node } from "@/content/projects";

export default function Architecture({ nodes }: { nodes: Node[] }) {
  const [id, setId] = useState(nodes[0].id);
  const node = nodes.find((n) => n.id === id) ?? nodes[0];
  return (
    <div className="panel">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center">
        {nodes.map((n, i) => (
          <li key={n.id} className="flex flex-col items-center gap-2 md:flex-row">
            <button type="button" aria-pressed={n.id === id} onClick={() => setId(n.id)}
              className={`w-full cursor-pointer rounded-xl border px-4 py-3 font-semibold md:w-auto ${n.id === id ? "border-blue bg-surface-2" : "border-line"}`}>{n.label}</button>
            {i < nodes.length - 1 && <ArrowRight aria-hidden="true" size={18} className="rotate-90 text-violet md:rotate-0" />}
          </li>
        ))}
      </ol>
      <p className="mt-4 border-t border-line pt-4" aria-live="polite"><strong>{node.label}.</strong> {node.detail}</p>
    </div>
  );
}
