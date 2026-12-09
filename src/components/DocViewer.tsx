"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Doc } from "@/content/education";

export default function DocViewer({ doc }: { doc: Doc }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const total = doc.images.length;
  const turn = (d: number) => { setPage((p) => (p + d + total) % total); setZoom(1); };

  return (
    <div>
      <button type="button" onClick={() => { setPage(0); setZoom(1); ref.current?.showModal(); }}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-white" aria-label={`View ${doc.label}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={doc.images[0]} alt={`Preview of ${doc.label}`} loading="lazy" className="h-56 w-full object-cover object-top" />
        <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 text-sm text-white"><Maximize2 size={14} /> View</span>
      </button>
      {doc.note && <p className="mt-2 text-sm text-muted">{doc.note}</p>}
      {doc.download && <a className="link mt-2 text-sm" href={doc.download} download><Download size={14} /> Download PDF</a>}
      <dialog ref={ref} aria-label={doc.label} className="h-[92dvh] max-h-none w-[min(70rem,96vw)] max-w-none p-3"
        onKeyDown={(e) => { if (total > 1 && e.key === "ArrowRight") turn(1); if (total > 1 && e.key === "ArrowLeft") turn(-1); }}>
        <div className="flex h-full flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm font-semibold">{doc.label}{total > 1 && ` · page ${page + 1} of ${total}`}</p>
            {total > 1 && <><button type="button" className="btn" onClick={() => turn(-1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
              <button type="button" className="btn" onClick={() => turn(1)} aria-label="Next page"><ChevronRight size={16} /></button></>}
            <button type="button" className="btn" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} aria-label="Zoom out"><ZoomOut size={16} /></button>
            <span className="w-12 text-center text-sm" role="status">{Math.round(zoom * 100)}%</span>
            <button type="button" className="btn" onClick={() => setZoom((z) => Math.min(3, z + 0.5))} aria-label="Zoom in"><ZoomIn size={16} /></button>
            <button type="button" className="btn" onClick={() => ref.current?.close()} aria-label="Close viewer"><X size={16} /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto rounded-lg bg-surface-2" tabIndex={0} aria-label="Document page" role="region" data-lenis-prevent>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={doc.images[page]} alt={`${doc.label}, page ${page + 1}`} loading="lazy" style={{ width: `${zoom * 100}%`, maxWidth: "none" }} className="mx-auto" />
          </div>
        </div>
      </dialog>
    </div>
  );
}
