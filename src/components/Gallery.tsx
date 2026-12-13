
"use client";

import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";

type Shot = {
  src: string;
  fallbackSrcs?: string[];
  alt: string;
};

type GalleryProps = {
  name: string;
  slug: string;
  shots: Shot[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isShot(value: unknown): value is Shot {
  return (
    isRecord(value) &&
    typeof value.src === "string" &&
    typeof value.alt === "string"
  );
}

export default function Gallery({ name, slug, shots }: GalleryProps) {
  const [displayShots, setDisplayShots] = useState(shots);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadRepositoryImages = async () => {
      try {
        const response = await fetch(
          `/api/projects/${encodeURIComponent(slug)}/images`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Image discovery returned ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (!isRecord(payload) || !Array.isArray(payload.images)) {
          throw new Error("Image discovery returned an invalid response");
        }

        const repositoryImages = payload.images.filter(isShot);
        if (repositoryImages.length > 0) {
          const mergedImages = new Map(
            [...shots, ...repositoryImages].map((shot) => [shot.src, shot])
          );
          setDisplayShots(Array.from(mergedImages.values()));
          setActiveIndex(0);
          setImageFailed(false);
        }

        if (
          Array.isArray(payload.warnings) &&
          payload.warnings.some((warning) => typeof warning === "string")
        ) {
          console.warn(
            `Some repository images could not be loaded for ${slug}:`,
            payload.warnings
          );
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        console.error(`Could not load repository images for ${slug}:`, error);
      }
    };

    void loadRepositoryImages();
    return () => controller.abort();
  }, [slug]);

  const total = displayShots?.length ?? 0;
  const hasShots = total > 0;
  const hasMultipleShots = total > 1;

  const currentIndex = hasShots
    ? ((activeIndex % total) + total) % total
    : 0;

  const currentShot = hasShots ? displayShots[currentIndex] : undefined;

  const goTo = useCallback(
    (index: number) => {
      if (!total) return;

      const nextIndex = ((index % total) + total) % total;

      setImageFailed(false);
      setActiveIndex(nextIndex);
    },
    [total]
  );

  const previous = useCallback(() => {
    goTo(currentIndex - 1);
  }, [currentIndex, goTo]);

  const next = useCallback(() => {
    goTo(currentIndex + 1);
  }, [currentIndex, goTo]);

  const handleImageError = (
    event: SyntheticEvent<HTMLImageElement>
  ) => {
    const image = event.currentTarget;
    const fallbackSources = currentShot?.fallbackSrcs ?? [];
    const fallbackIndex = Number(image.dataset.fallbackIndex ?? "0");
    const fallback = fallbackSources[fallbackIndex];

    if (fallback) {
      image.dataset.fallbackIndex = String(fallbackIndex + 1);
      image.src = fallback;
      return;
    }

    setImageFailed(true);
  };

  const handleKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }

    if (event.key === "Escape") {
      setIsExpanded(false);
    }
  };

  if (!hasShots || !currentShot) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-surface-2/40 px-5 text-center">
        <ImageIcon
          size={30}
          className="text-muted"
          aria-hidden="true"
        />

        <div>
          <p className="text-sm font-semibold text-foreground">
            No screenshots available
          </p>

          <p className="mt-1 text-xs text-muted">
            There are currently no images to display for {name}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      className="w-full"
      aria-label={`${name} screenshot gallery`}
    >
      {/* Gallery heading */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
            Visual preview
          </p>

          <h2 className="mt-1 text-sm font-semibold tracking-tight sm:text-base">
            Project screenshots
          </h2>
        </div>

        <span
          className="font-mono text-xs tabular-nums text-muted"
          aria-live="polite"
          aria-atomic="true"
        >
          {String(currentIndex + 1).padStart(2, "0")}
          <span className="mx-1 text-subtle">/</span>
          {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Main image stage */}
      <div
        className="group/gallery relative mx-auto w-fit max-w-full overflow-hidden rounded-2xl border border-line/80 bg-surface-2/50 shadow-sm"
        onKeyDown={handleKeyboard}
        tabIndex={0}
        aria-label="Screenshot viewer. Use left and right arrow keys to change images."
      >
        {/* Top image toolbar */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-b from-black/60 to-transparent px-4 py-3">
          <span className="max-w-[75%] truncate text-xs font-medium text-white/90">
            {currentShot.alt || `${name} screenshot ${currentIndex + 1}`}
          </span>

          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-white/20 bg-black/35 text-white/90 backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Expand screenshot"
            title="Expand screenshot"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {/* Main screenshot */}
        <div className="relative flex min-h-40 w-fit max-w-full items-center justify-center overflow-hidden sm:min-h-48">
          {/* Subtle background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-blue/[0.06] via-transparent to-blue/[0.03]"
          />

          {!imageFailed ? (
            <img
              key={`${currentShot.src}-${currentIndex}`}
              src={currentShot.src}
              alt={currentShot.alt || `${name} screenshot ${currentIndex + 1}`}
              onError={handleImageError}
              draggable={false}
              fetchPriority="high"
              className="relative z-[1] block h-auto w-auto max-h-[min(68vh,46rem)] max-w-full select-none object-contain object-center transition-opacity duration-300"
            />
          ) : (
            <div className="relative z-[1] flex flex-col items-center gap-3 px-5 text-center">
              <ImageIcon
                size={32}
                className="text-muted"
                aria-hidden="true"
              />

              <div>
                <p className="text-sm font-semibold text-foreground">
                  Image could not be loaded
                </p>

                <p className="mt-1 text-xs text-muted">
                  Check the screenshot URL or its fallback image.
                </p>
              </div>
            </div>
          )}

          {/* Previous button */}
          {hasMultipleShots && (
            <button
              type="button"
              onClick={previous}
              aria-label="Previous screenshot"
              title="Previous screenshot"
              className="absolute left-3 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4 sm:size-11"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          )}

          {/* Next button */}
          {hasMultipleShots && (
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              title="Next screenshot"
              className="absolute right-3 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4 sm:size-11"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Progress indicator */}
        {hasMultipleShots && (
          <div className="flex h-1 w-full overflow-hidden bg-line/60">
            <span
              className="h-full bg-blue transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / total) * 100}%`,
              }}
            />
          </div>
        )}
      </div>

      {/* Thumbnail navigation */}
      {hasMultipleShots && (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Browse screenshots
            </p>

            <p className="text-[10px] text-subtle">
              Select an image to preview
            </p>
          </div>

          <div
            className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-thin"
            role="group"
            aria-label={`${name} screenshot selection`}
          >
            {displayShots.map((shot, index) => {
              const isActive = index === currentIndex;

              return (
                <button
                  key={`${shot.src}-${index}`}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-pressed={isActive}
                  aria-label={`Show screenshot ${index + 1}: ${shot.alt}`}
                  title={shot.alt}
                  className={`group/thumb relative shrink-0 overflow-hidden rounded-xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                    isActive
                      ? "border-blue shadow-md shadow-blue/10"
                      : "border-line opacity-65 hover:border-blue/50 hover:opacity-100"
                  }`}
                >
                  <span className="relative block h-[4.5rem] w-28 overflow-hidden bg-surface-2 sm:h-20 sm:w-36">
                    <img
                      src={shot.src}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      onError={(event) => {
                        const image = event.currentTarget;
                        const fallbackSources = shot.fallbackSrcs ?? [];
                        const fallbackIndex = Number(
                          image.dataset.fallbackIndex ?? "0"
                        );
                        const fallback = fallbackSources[fallbackIndex];

                        if (fallback) {
                          image.dataset.fallbackIndex = String(
                            fallbackIndex + 1
                          );
                          image.src = fallback;
                        } else {
                          image.style.visibility = "hidden";
                        }
                      }}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
                    />

                    <span
                      className={`absolute inset-0 transition-colors ${
                        isActive
                          ? "bg-blue/5"
                          : "bg-black/10 group-hover/thumb:bg-transparent"
                      }`}
                    />

                    {isActive && (
                      <span
                        className="absolute inset-x-0 bottom-0 h-1 bg-blue"
                        aria-hidden="true"
                      />
                    )}
                  </span>

                  <span className="sr-only">
                    {isActive ? "Currently selected" : "Select"} screenshot{" "}
                    {index + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Expanded screenshot overlay */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} expanded screenshot`}
          onClick={() => setIsExpanded(false)}
          onKeyDown={handleKeyboard}
        >
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="absolute right-5 top-5 z-10 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Close
          </button>

          {hasMultipleShots && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previous();
                }}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6 sm:size-12"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  next();
                }}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:size-12"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          {!imageFailed ? (
            <img
              key={`expanded-${currentShot.src}-${currentIndex}`}
              src={currentShot.src}
              alt={currentShot.alt || `${name} screenshot`}
              onError={handleImageError}
              onClick={(event) => event.stopPropagation()}
              draggable={false}
              className="max-h-full max-w-full select-none object-contain"
            />
          ) : (
            <p className="text-sm text-white/70">
              Screenshot could not be loaded.
            </p>
          )}

          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-white/70">
            {currentIndex + 1} / {total}
          </span>
        </div>
      )}
    </section>
  );
}
