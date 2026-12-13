"use client";

import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, useGLTF, useProgress } from "@react-three/drei";

import { AvatarCharacter, type AvatarHandle, type LookSignal } from "./AvatarCharacter";
import { usePointerTracker } from "./hooks";

export interface AvatarSceneProps {
  /** Public URL of the GLB, e.g. "/models/model.glb". */
  url: string;
  reducedMotion: boolean;
  /** Pause rendering (e.g. scrolled off-screen). */
  paused: boolean;
  handleRef?: RefObject<AvatarHandle | null>;
  greetOnLoad?: boolean;
  maxYawDeg?: number;
  maxPitchDeg?: number;
  /** World-space height (metres) of the vertical slice to frame. */
  frameHeight?: number;
  /** World-space width (metres) that must always fit horizontally. */
  frameWidth?: number;
  /** World-space Y the camera looks at. */
  frameCenterY?: number;
  onReady?: () => void;
  /** Download progress, 0–100. */
  onProgress?: (percent: number) => void;
  onContextLost?: () => void;
}

const FOV = 28;

/**
 * Keeps the character framed at any aspect ratio and adds a small parallax
 * orbit driven by where the head is looking, so depth reads as real 3D.
 */
function CameraRig({
  look,
  frameHeight,
  frameWidth,
  centerY,
  parallax,
}: {
  look: RefObject<LookSignal>;
  frameHeight: number;
  frameWidth: number;
  centerY: number;
  parallax: number;
}) {
  const { camera, size } = useThree();
  const pos = useRef(new THREE.Vector3(0, centerY, 3));
  const target = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(1, size.height);
    const visibleH = Math.max(frameHeight, frameWidth / aspect);
    const dist = visibleH / 2 / Math.tan((FOV * Math.PI) / 360);

    const lx = look.current?.x ?? 0;
    const ly = look.current?.y ?? 0;
    // Orbit slightly *toward* the gaze so the face stays readable while perspective shifts.
    const orbitX = Math.sin(lx * 0.09 * parallax) * dist;
    target.current.set(orbitX, centerY + ly * 0.03 * parallax, Math.cos(lx * 0.09 * parallax) * dist);

    const k = 1 - Math.exp(-delta * 3);
    pos.current.lerp(target.current, k);
    cam.position.copy(pos.current);
    cam.lookAt(0, centerY, 0);
  });
  return null;
}

export default function AvatarScene({
  url,
  reducedMotion,
  paused,
  handleRef,
  greetOnLoad = true,
  maxYawDeg = 25,
  maxPitchDeg = 12,
  frameHeight = 1.52,
  frameWidth = 1.3,
  frameCenterY = 1.33,
  onReady,
  onProgress,
  onContextLost,
}: AvatarSceneProps) {
  const canvasEl = useRef<HTMLCanvasElement | null>(null);
  const tracker = usePointerTracker(() => canvasEl.current);
  const look = useRef<LookSignal>({ x: 0, y: 0 });
  const maxDpr = Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, 1.75);
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      className="!h-full !w-full"
      aria-hidden="true"
      frameloop={paused ? "never" : "always"}
      dpr={dpr}
      camera={{ fov: FOV, near: 0.1, far: 50, position: [0, frameCenterY, 3] }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent", touchAction: "pan-y" }}
      onCreated={({ gl }) => {
        canvasEl.current = gl.domElement;
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.95;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
    >
      {/* Drop resolution automatically on slow GPUs, restore when it recovers. */}
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />

      {/* Procedural studio lighting: no HDR download, matches the site's blue/violet palette. */}
      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        <Lightformer form="rect" intensity={3.2} position={[0.5, 2.4, 4]} scale={[7, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-4.5, 1, 2]} scale={[3, 6, 1]} color="#a5b4fc" />
        <Lightformer form="rect" intensity={1.8} position={[4.5, 1.5, -2.5]} scale={[3, 6, 1]} color="#c4b5fd" />
        <Lightformer form="rect" intensity={0.9} position={[0, -2, 3]} scale={[8, 2, 1]} color="#dbeafe" />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 3.5, 4]} intensity={1.7} color="#fff7ed" />
      <directionalLight position={[-3, 2, -2]} intensity={1.1} color="#8b5cf6" />

      {onProgress && <ProgressReporter onProgress={onProgress} />}

      <CameraRig look={look} frameHeight={frameHeight} frameWidth={frameWidth} centerY={frameCenterY} parallax={reducedMotion ? 0 : 1} />

      <Suspense fallback={null}>
        <AvatarCharacter
          url={url}
          tracker={tracker}
          look={look}
          handleRef={handleRef}
          reducedMotion={reducedMotion}
          greetOnLoad={greetOnLoad}
          maxYawDeg={maxYawDeg}
          maxPitchDeg={maxPitchDeg}
          onReady={onReady}
        />
      </Suspense>
    </Canvas>
  );
}

/** Bridges drei's loading manager to the DOM so the page can show a real progress bar. */
function ProgressReporter({ onProgress }: { onProgress: (percent: number) => void }) {
  const progress = useProgress((s) => s.progress);
  useEffect(() => onProgress(progress), [progress, onProgress]);
  return null;
}

// Start downloading the model as soon as this chunk loads.
export function preloadAvatar(url: string): void {
  useGLTF.preload(url);
}
