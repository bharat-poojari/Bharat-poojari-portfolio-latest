
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

type Doc = {
  label: string;
  images: string[];
  note?: string;
  download?: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export default function DocViewer({
  doc,
  fallbackImages = [],
}: {
  doc: Doc;
  fallbackImages?: string[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  const total = doc.images?.length ?? 0;
  const hasMultiplePages = total > 1;
  const hasImages = total > 0;

  // Keep the selected page valid if the document changes.
  useEffect(() => {
    setPage(0);
    setZoom(1);
  }, [doc]);

  const openViewer = () => {
    setPage(0);
    setZoom(1);
    dialogRef.current?.showModal();
  };

  const closeViewer = () => {
    dialogRef.current?.close();
  };

  const turnPage = (direction: number) => {
    if (total <= 1) return;

    setPage((current) => (current + direction + total) % total);
    setZoom(1);
  };

  const zoomIn = () => {
    setZoom((current) =>
      Math.min(MAX_ZOOM, current + ZOOM_STEP)
    );
  };

  const zoomOut = () => {
    setZoom((current) =>
      Math.max(MIN_ZOOM, current - ZOOM_STEP)
    );
  };

  const resetZoom = () => {
    setZoom(1);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDialogElement>
  ) => {
    if (event.key === "ArrowRight" && hasMultiplePages) {
      event.preventDefault();
      turnPage(1);
    }

    if (event.key === "ArrowLeft" && hasMultiplePages) {
      event.preventDefault();
      turnPage(-1);
    }
  };

  return (
    <div className="w-full">
      {/* Document preview */}
      {hasImages ? (
        <button
          type="button"
          onClick={openViewer}
          aria-label={`Open document viewer for ${doc.label}`}
          className="
            group relative block w-full cursor-pointer overflow-hidden
            rounded-xl border border-line bg-surface
            text-left transition-all duration-200
            hover:border-blue/60 hover:shadow-md
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-blue focus-visible:ring-offset-2
            focus-visible:ring-offset-surface
          "
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={doc.images[0]}
            onError={(event) => {
              const fallback = fallbackImages[0];
              if (fallback && event.currentTarget.src !== fallback) {
                event.currentTarget.src = fallback;
              }
            }}
            alt={`Preview of ${doc.label}`}
            loading="lazy"
            className="
              h-56 w-full object-cover object-top
              transition-transform duration-300
              group-hover:scale-[1.02]
            "
          />

          <span
            className="
              absolute inset-0 flex items-end justify-end
              bg-gradient-to-t from-black/40 via-transparent to-transparent
              p-3
            "
          >
            <span
              className="
                flex items-center gap-2 rounded-full
                bg-black/80 px-3 py-2 text-sm font-medium text-white
                transition-colors group-hover:bg-black
              "
            >
              <Maximize2 size={15} aria-hidden="true" />
              View document
            </span>
          </span>

          {hasMultiplePages && (
            <span
              className="
                absolute left-3 top-3 rounded-full
                bg-black/75 px-3 py-1 text-xs font-medium text-white
              "
            >
              {total} pages
            </span>
          )}
        </button>
      ) : (
        <div
          className="
            flex h-56 items-center justify-center rounded-xl
            border border-dashed border-line bg-surface-2
            text-sm text-muted
          "
        >
          No document preview available
        </div>
      )}

      {/* Optional note */}
      {doc.note && (
        <p className="mt-3 text-sm leading-6 text-muted">
          {doc.note}
        </p>
      )}

      {/* Optional download */}
      {doc.download && (
        <a
          href={doc.download}
          download
          className="
            link mt-3 inline-flex items-center gap-2 text-sm
            font-medium transition-colors
          "
        >
          <Download size={15} aria-hidden="true" />
          Download PDF
        </a>
      )}

      {/* Fullscreen document viewer */}
      {hasImages && (
        <dialog
          ref={dialogRef}
          aria-label={`${doc.label} document viewer`}
          onKeyDown={handleKeyDown}
          onClose={() => {
            setPage(0);
            setZoom(1);
          }}
          className="
            m-auto h-[92dvh] max-h-none w-[min(70rem,96vw)]
            max-w-none overflow-hidden rounded-2xl
            border border-line bg-surface p-0 text-text
            shadow-2xl backdrop:bg-black/75
            backdrop:backdrop-blur-sm
          "
        >
          <div className="flex h-full min-h-0 flex-col gap-3 p-3 sm:p-4">
            {/* Toolbar */}
            <div
              className="
                flex shrink-0 flex-wrap items-center gap-2
                border-b border-line pb-3
              "
            >
              <div className="mr-auto min-w-0">
                <p className="truncate text-sm font-semibold text-text">
                  {doc.label}
                </p>

                {hasMultiplePages && (
                  <p className="mt-0.5 text-xs text-muted">
                    Page {page + 1} of {total}
                  </p>
                )}
              </div>

              {/* Page navigation */}
              {hasMultiplePages && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => turnPage(-1)}
                    className="btn"
                    aria-label="Previous page"
                    title="Previous page"
                  >
                    <ChevronLeft size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => turnPage(1)}
                    className="btn"
                    aria-label="Next page"
                    title="Next page"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              )}

              {/* Zoom controls */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  className="btn disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <ZoomOut size={16} />
                </button>

                <button
                  type="button"
                  onClick={resetZoom}
                  className="
                    min-w-12 rounded-lg px-2 py-2 text-center
                    text-xs font-medium text-muted
                    transition-colors hover:bg-surface-2 hover:text-text
                  "
                  aria-label="Reset zoom"
                  title="Reset zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>

                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  className="btn disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <ZoomIn size={16} />
                </button>

                <button
                  type="button"
                  onClick={resetZoom}
                  className="btn"
                  aria-label="Fit document to normal size"
                  title="Reset zoom"
                >
                  <RotateCcw size={15} />
                </button>
              </div>

              {/* Close */}
              <button
                type="button"
                onClick={closeViewer}
                className="btn"
                aria-label="Close document viewer"
                title="Close"
              >
                <X size={17} />
              </button>
            </div>

            {/* Document image */}
            <div
              className="
                min-h-0 flex-1 overflow-auto rounded-xl
                border border-line bg-surface-2
              "
              tabIndex={0}
              role="region"
              aria-label="Document page. Use the arrow keys to navigate pages."
              data-lenis-prevent
            >
              <div className="flex min-h-full min-w-full items-start justify-center p-3 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={`${page}-${doc.images[page]}`}
                  src={doc.images[page]}
                  onError={(event) => {
                    const fallback = fallbackImages[page];
                    if (fallback && event.currentTarget.src !== fallback) {
                      event.currentTarget.src = fallback;
                    }
                  }}
                  alt={`${doc.label}, page ${page + 1}`}
                  loading="eager"
                  draggable={false}
                  style={{
                    width: `${zoom * 100}%`,
                    maxWidth: "none",
                    height: "auto",
                  }}
                  className="
                    h-auto shrink-0 rounded-sm bg-white
                    shadow-lg
                  "
                />
              </div>
            </div>

            {/* Bottom status */}
            <div
              className="
                flex shrink-0 items-center justify-between
                gap-3 px-1 text-xs text-muted
              "
            >
              <span>
                {hasMultiplePages
                  ? `Page ${page + 1} / ${total}`
                  : "Document preview"}
              </span>

              <span>
                Use ← → keys to navigate
              </span>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}