"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { Hand } from "lucide-react";

import type { AvatarHandle } from "./AvatarCharacter";
import { FloatingChips, type ChipSpec } from "./FloatingChips";
import { PortraitErrorBoundary } from "./PortraitErrorBoundary";
import { useHasFinePointer, useInView, usePrefersReducedMotion, useWebGLSupport } from "./hooks";

// three.js + the GLB only load in the browser, in their own chunk.
const AvatarScene = dynamic(() => import("./AvatarScene"), { ssr: false });

export interface InteractivePortraitProps {
  /** Public URL of the GLB. Default: "/models/model.glb". */
  modelUrl?: string;
  /** Optional static image shown if WebGL or the model fails (e.g. "/images/bharat.jpg"). */
  posterSrc?: string;
  /** Wave once per browser session shortly after the model appears. */
  greetOnLoad?: boolean;
  /** Max look angles in degrees. */
  maxYawDeg?: number;
  maxPitchDeg?: number;
  /** Floating tech chips around the model. Pass [] to hide. */
  chips?: ChipSpec[];
  className?: string;
}

type Status = "loading" | "ready" | "error";

const DEFAULT_CHIPS: ChipSpec[] = [
  { label: "Node.js", className: "left-[1%] top-[24%]", depth: 1, dot: "bg-good" },
  { label: "React.js", className: "right-[0%] top-[38%]", depth: 1.5, dot: "bg-blue" },
  { label: "AI Integration", className: "bottom-[20%] left-[3%]", depth: 0.8, dot: "bg-violet" },
];

function Fallback({ children, posterSrc }: { children: ReactNode; posterSrc?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
      {posterSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={posterSrc} alt="Bharat Poojari" className="h-[78%] max-h-[420px] w-auto rounded-3xl object-cover opacity-95" />
      ) : (
        <div
          aria-hidden="true"
          className="flex size-32 items-center justify-center rounded-full border border-line bg-gradient-to-br from-blue/25 to-violet/25 text-3xl font-bold tracking-tight text-text"
        >
          BP
        </div>
      )}
      {children}
    </div>
  );
}

export default function InteractivePortrait({
  modelUrl = "/models/model.glb",
  posterSrc,
  greetOnLoad = true,
  maxYawDeg = 25,
  maxPitchDeg = 12,
  chips = DEFAULT_CHIPS,
  className = "",
}: InteractivePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<AvatarHandle | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [progress, setProgress] = useState(0);

  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useHasFinePointer();
  const webgl = useWebGLSupport();
  const inView = useInView(containerRef);

  const onReady = useCallback(() => setStatus((s) => (s === "error" ? s : "ready")), []);
  const onError = useCallback(() => setStatus("error"), []);
  const wave = useCallback(() => handleRef.current?.wave(), []);

  const failed = status === "error" || webgl === false;

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Interactive 3D portrait of Bharat Poojari"
      className={`relative h-[350px] w-full sm:h-[430px] md:h-[min(76svh,650px)] md:min-h-[480px] ${className}`}
    >
      {/* Ambient lighting behind the model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[45%] size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[20%] size-[40%] rounded-full bg-blue/15 blur-[100px]"
      />

      <p className="sr-only">
        A 3D portrait of Bharat Poojari. The figure follows your cursor with its eyes and head, blinks, breathes, and waves when
        activated.
      </p>

      {failed ? (
        <Fallback posterSrc={posterSrc}>
          <span className="text-xs text-muted">3D portrait unavailable on this device</span>
        </Fallback>
      ) : (
        <>
          {/* Loading state with real download progress (the GLB is large). */}
          {status === "loading" && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
            >
              <div className="h-1 w-40 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue to-violet transition-[width] duration-300"
                  style={{ width: `${Math.max(6, Math.round(progress))}%` }}
                />
              </div>
              <span className="text-xs text-muted">Loading 3D portrait… {Math.round(progress)}%</span>
            </div>
          )}

          <PortraitErrorBoundary
            onError={onError}
            fallback={
              <Fallback posterSrc={posterSrc}>
                <span className="text-xs text-muted">3D portrait unavailable</span>
              </Fallback>
            }
          >
            <div
              // Clicking/tapping the character waves at the visitor.
              onClick={wave}
              className={`absolute inset-0 cursor-pointer transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none ${
                status === "ready" ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {webgl && (
                <AvatarScene
                  url={modelUrl}
                  reducedMotion={reducedMotion}
                  paused={!inView}
                  handleRef={handleRef}
                  greetOnLoad={greetOnLoad}
                  maxYawDeg={maxYawDeg}
                  maxPitchDeg={maxPitchDeg}
                  onReady={onReady}
                  onProgress={setProgress}
                  onContextLost={onError}
                />
              )}
            </div>
          </PortraitErrorBoundary>

          {status === "ready" && chips.length > 0 && <FloatingChips chips={chips} reducedMotion={reducedMotion} />}

          {/* Discoverability + keyboard/AT access to the wave. */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap">
            <button
              type="button"
              onClick={wave}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-surface/50 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted backdrop-blur-md transition-colors hover:border-blue/50 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Hand size={12} aria-hidden="true" />
              </button>
          </div>
        </>
      )}
    </div>
  );
}
