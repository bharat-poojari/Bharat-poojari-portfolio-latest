"use client";

import { useEffect, useImperativeHandle, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";

import { AvatarController } from "./AvatarController";
import { clamp } from "./motion";
import type { PointerState } from "./hooks";

export interface AvatarHandle {
  /** Make the character wave hello. */
  wave(): void;
}

export interface LookSignal {
  /** What the head is currently doing, -1…1, for camera parallax. */
  x: number;
  y: number;
}

export interface AvatarCharacterProps {
  url: string;
  tracker: RefObject<PointerState>;
  look: RefObject<LookSignal>;
  handleRef?: RefObject<AvatarHandle | null>;
  reducedMotion: boolean;
  /** Wave once shortly after the model appears. */
  greetOnLoad: boolean;
  maxYawDeg: number;
  maxPitchDeg: number;
  onReady?: () => void;
}

const GREETED_KEY = "portrait:greeted";

const _v = new THREE.Vector3();

export function AvatarCharacter({
  url,
  tracker,
  look,
  handleRef,
  reducedMotion,
  greetOnLoad,
  maxYawDeg,
  maxPitchDeg,
  onReady,
}: AvatarCharacterProps) {
  const gltf = useGLTF(url);
  // Clone so React strict-mode remounts and multiple instances never share a skeleton.
  const root = useMemo(() => cloneSkeleton(gltf.scene), [gltf.scene]);
  const controller = useMemo(
    () => new AvatarController(root, { maxYawDeg, maxPitchDeg, reducedMotion }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [root, maxYawDeg, maxPitchDeg],
  );

  useEffect(() => {
    controller.reducedMotion = reducedMotion;
  }, [controller, reducedMotion]);

  useImperativeHandle(handleRef, () => ({ wave: () => controller.wave() }), [controller]);

  const { camera, gl } = useThree();
  const readyFired = useRef(false);
  const greetAt = useRef<number | null>(null);

  useEffect(() => {
    if (!greetOnLoad || reducedMotion) return;
    let greeted = false;
    try {
      greeted = sessionStorage.getItem(GREETED_KEY) === "1";
    } catch {
      /* storage unavailable: just greet */
    }
    if (!greeted) {
      greetAt.current = 1.1; // seconds after first frame
      try {
        sessionStorage.setItem(GREETED_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }, [greetOnLoad, reducedMotion]);

  const attentionLost = useRef(true);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const st = tracker.current;
    const head = controller.rig.bones.Head?.bone;

    // Where is the head on screen? Cursor offsets are measured from there,
    // so the eyes aim at the pointer wherever the character sits in the layout.
    let nx = 0;
    let ny = 0;
    let hovering = false;
    const now = performance.now();
    const rect = gl.domElement.getBoundingClientRect();
    if (head && st) {
      head.getWorldPosition(_v).project(camera);
      const hx = rect.left + (_v.x * 0.5 + 0.5) * rect.width;
      const hy = rect.top + (-_v.y * 0.5 + 0.5) * rect.height;
      nx = clamp((st.x - hx) / (window.innerWidth * 0.45), -1, 1);
      ny = clamp((hy - st.y) / (window.innerHeight * 0.38), -1, 1);
      hovering = st.x >= rect.left && st.x <= rect.right && st.y >= rect.top && st.y <= rect.bottom;
    }
    // Attention relaxes after ~9 s of stillness, or when the cursor leaves the page.
    const active = Boolean(st?.inside) && now - (st?.lastMove ?? 0) < 9000;
    if (st) st.speed *= Math.exp(-delta * 3.5);

    controller.setInput({ x: nx, y: ny, active, speed: st?.speed ?? 0, hovering: hovering && active });
    controller.update(delta, t);

    if (look.current) {
      look.current.x = controller.lookX;
      look.current.y = controller.lookY;
    }

    if (greetAt.current !== null && t > greetAt.current) {
      greetAt.current = null;
      controller.wave();
    }

    if (!readyFired.current) {
      readyFired.current = true;
      if (greetAt.current !== null) greetAt.current += t;
      onReady?.();
    }
    attentionLost.current = !active;
  });

  return <primitive object={root} />;
}
