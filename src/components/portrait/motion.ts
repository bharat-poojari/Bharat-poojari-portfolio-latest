/** Small, dependency-free motion maths used by the avatar animator. */

export const DEG = Math.PI / 180;

export const clamp = (v: number, min: number, max: number): number => (v < min ? min : v > max ? max : v);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

export const easeInOut = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

/** A value with velocity, for critically-damped smoothing. */
export interface Damped {
  value: number;
  velocity: number;
}

export const damped = (value = 0): Damped => ({ value, velocity: 0 });

/**
 * Critically damped spring (Unity-style SmoothDamp). Unlike exponential
 * lerp, motion eases in *and* out and carries momentum, which is what
 * separates "alive" from "robotic". Lower `smoothTime` = snappier.
 */
export function smoothDamp(state: Damped, target: number, smoothTime: number, dt: number): number {
  const st = Math.max(0.0001, smoothTime);
  const omega = 2 / st;
  const x = omega * dt;
  const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = state.value - target;
  const temp = (state.velocity + omega * change) * dt;
  state.velocity = (state.velocity - omega * temp) * decay;
  let out = target + (change + temp) * decay;
  // Prevent overshooting the target.
  if (target - state.value > 0 === out > target) {
    out = target;
    state.velocity = 0;
  }
  state.value = out;
  return out;
}

/**
 * Smooth pseudo-random signal in roughly [-1, 1]: three incommensurate
 * sine waves. Never repeats audibly, needs no state, deterministic per seed.
 */
export function wobble(t: number, seed: number): number {
  return (
    Math.sin(t * 0.71 + seed * 1.7) * 0.5 +
    Math.sin(t * 1.13 + seed * 3.1) * 0.3 +
    Math.sin(t * 1.93 + seed * 5.3) * 0.2
  );
}

export const rand = (min: number, max: number): number => min + Math.random() * (max - min);
