"use client";
import { useState } from "react";
import DocViewer from "./DocViewer";

export default function Gallery({ name, shots }: { name: string; shots: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <DocViewer key={i} doc={{ label: shots[i].alt, images: [shots[i].src, ...shots.filter((_, n) => n !== i).map((s) => s.src)] }} />
      {shots.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={`${name} screenshots`}>
          {shots.map((s, n) => (
            <button key={s.src} type="button" onClick={() => setI(n)} aria-pressed={n === i} aria-label={s.alt}
              className={`shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 ${n === i ? "border-blue" : "border-line"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" loading="lazy" className="h-16 w-28 object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
