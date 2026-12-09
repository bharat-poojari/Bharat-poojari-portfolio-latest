"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { search } from "@/lib/search";

export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = search(query);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (href: string) => { onClose(); setQuery(""); router.push(href); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) go(results[active].href);
  };

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Search" className="w-[min(36rem,calc(100vw-2rem))] p-4">
      <div className="flex gap-2">
        <input type="search" className="field" placeholder="Search projects, skills, education…" aria-label="Search query"
          value={query} autoFocus onKeyDown={onKey} onChange={(e) => { setQuery(e.target.value); setActive(0); }} />
        <button type="button" className="btn" onClick={onClose} aria-label="Close search"><X size={18} /></button>
      </div>
      <p className="sr-only" role="status">{query ? `${results.length} results` : ""}</p>
      <ul className="mt-3 max-h-[55vh] overflow-auto" data-lenis-prevent>
        {results.map((r, i) => (
          <li key={r.href + r.title}>
            <button type="button" onClick={() => go(r.href)} onMouseEnter={() => setActive(i)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left ${i === active ? "bg-surface-2" : ""}`}>
              <span>{r.title}</span><span className="text-sm text-muted">{r.type}</span>
            </button>
          </li>
        ))}
      </ul>
      {query && !results.length && <p className="px-3 py-4 text-muted">Nothing matches “{query}”. Try a technology such as React.</p>}
    </dialog>
  );
}
