import * as THREE from "three";
import { buildRig, rotateInCharacterSpace, BONE_NAMES, type CoreBoneName, type Rig } from "./rig";
import { DEG, clamp, damped, easeInOut, easeOutCubic, rand, smoothDamp, wobble } from "./motion";

/**
 * Procedural, layered character animation for the portfolio avatar.
 *
 * Layers, all additive and all in character space:
 *   1. Attention   – cursor → eyes (fast) → head/neck (medium) → torso (slow)
 *   2. Idle life   – breathing, weight shift, head micro-motion, gaze wander
 *   3. Arms/hands  – relaxed sway, finger curl, engagement when the cursor moves
 *   4. Gestures    – a friendly, front-facing wave (on load / on click)
 *   5. Face        – irregular blinks, micro-expressions, smile, brows
 *
 * Nothing here is keyframed. Every layer runs through critically damped
 * springs or smooth noise, so movement eases, overlaps and never snaps.
 */

export interface LookInput {
  /** Normalised target, -1…1. +x = viewer's right, +y = up. */
  x: number;
  y: number;
  /** False when the cursor left the page or has been still for a while. */
  active: boolean;
  /** Smoothed cursor speed in px/s. */
  speed: number;
  /** Cursor is directly over the character. */
  hovering: boolean;
}

export interface ControllerOptions {
  /** Maximum horizontal look angle in degrees (default 25). */
  maxYawDeg?: number;
  /** Maximum vertical look angle in degrees (default 12). */
  maxPitchDeg?: number;
  reducedMotion?: boolean;
}

type Euler3 = [number, number, number];

const YAW_WEIGHTS: Partial<Record<CoreBoneName, number>> = {
  Hips: 0.06,
  Spine: 0.06,
  Spine1: 0.07,
  Spine2: 0.07,
  Neck: 0.12,
  Neck1: 0.12,
  Neck2: 0.1,
  Head: 0.4,
};

const PITCH_WEIGHTS: Partial<Record<CoreBoneName, number>> = {
  Spine1: 0.04,
  Spine2: 0.08,
  Neck: 0.2,
  Neck1: 0.18,
  Neck2: 0.15,
  Head: 0.35,
};

const ROLL_WEIGHTS: Partial<Record<CoreBoneName, number>> = { Neck: 0.3, Neck1: 0.3, Head: 0.4 };
const TORSO_BONES: ReadonlySet<CoreBoneName> = new Set(["Hips", "Spine", "Spine1", "Spine2"]);

const sumWeights = (table: Partial<Record<CoreBoneName, number>>, torso: boolean): number =>
  (Object.keys(table) as CoreBoneName[]).reduce((acc, n) => acc + (TORSO_BONES.has(n) === torso ? (table[n] ?? 0) : 0), 0);

const YAW_TORSO_SUM = sumWeights(YAW_WEIGHTS, true);
const YAW_HEAD_SUM = sumWeights(YAW_WEIGHTS, false);
const PITCH_TORSO_SUM = sumWeights(PITCH_WEIGHTS, true);
const PITCH_HEAD_SUM = sumWeights(PITCH_WEIGHTS, false);

/** T-pose → relaxed hang (radians). ~76° leaves a natural gap between arm and torso. */
const ARM_DOWN = 1.33;
const SHOULDER_DROP = 0.1;

/**
 * Front-facing "hi" wave pose (right arm), all values in radians at full weight.
 *
 *  - Upper arm: comes forward and slightly out, ending ~32° below horizontal.
 *  - Forearm: bends up so it points to the ceiling in front of the body.
 *  - Palm: twisted (forearm + wrist) so it faces the viewer.
 *  - Swing: side-to-side rotation about the front/back axis, so the hand
 *    sweeps left/right in the frontal plane and the palm keeps facing the camera.
 *
 * If the palm isn't facing the camera on your rig, tune `palmTwistFore` and
 * `palmTwistHand` (their sum should be about -2.05). If the forearm isn't upright,
 * tune `foreFlex` / `foreIn`.
 */
const WAVE = {
  shoulderLift: 0.1, // cancels the idle shoulder drop
  shoulderFwd: -0.04,
  armForward: -0.55, // swing the upper arm in front of the body
  armHangAngle: 0.58, // final arm angle below horizontal (smaller = higher elbow)
  foreFlex: -2.3, // elbow bend that brings the forearm upright
  foreIn: 1.1, // brings the forearm toward the body centre line
  palmTwistFore: -1.3, // forearm twist → palm toward viewer
  palmTwistHand: -0.75, // wrist twist  → palm toward viewer
  foreSwing: 0.3, // side-to-side swing at the elbow (~17°)
  handSwing: 0.2, // extra wrist flick, slightly lagging the forearm
  lag: 0.7, // wrist phase lag in radians
  freq: 1.65, // wave cycles per second
};

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _zAxis = new THREE.Vector3(0, 0, 1);

export class AvatarController {
  readonly rig: Rig;
  reducedMotion: boolean;
  readonly maxYaw: number;
  readonly maxPitch: number;

  private input: LookInput = { x: 0, y: 0, active: false, speed: 0, hovering: false };
  private pose = new Map<CoreBoneName, Euler3>();
  private hipsOffset = new THREE.Vector3();

  /* Attention springs (radians; pitch is "up positive"). */
  private eyeYaw = damped();
  private eyePitch = damped();
  private headYaw = damped();
  private headPitch = damped();
  private torsoYaw = damped();
  private torsoPitch = damped();

  /* Idle gaze wandering. */
  private wanderX = 0;
  private wanderY = 0;
  private nextWander = 1.2;
  private wasActive = false;

  /* Breathing. */
  private breathPhase = Math.random() * Math.PI * 2;

  /* Engagement (cursor speed → livelier hands). */
  private engage = damped();
  private hoverSmile = damped();
  private notice = damped();
  private noticeTarget = 0;
  private noticeUntil = 0;

  /* Blinking. */
  private blinkState: "idle" | "closing" | "hold" | "opening" = "idle";
  private blinkValue = 0;
  private blinkHold = 0;
  private nextBlink = rand(1.5, 3);
  private doubleBlink = false;
  private lastHeadTarget = 0;

  /* Micro-expressions. */
  private nextMicro = rand(6, 11);
  private microUntil = 0;
  private micro = damped();

  /* Wave gesture. */
  private waveT = -1;
  private static readonly WAVE_IN = 0.75;
  private static readonly WAVE_HOLD = 2.6;
  private static readonly WAVE_OUT = 0.9;

  constructor(root: THREE.Object3D, options: ControllerOptions = {}) {
    this.rig = buildRig(root);
    this.reducedMotion = options.reducedMotion ?? false;
    this.maxYaw = (options.maxYawDeg ?? 25) * DEG;
    this.maxPitch = (options.maxPitchDeg ?? 12) * DEG;
  }

  /** Neutral look-direction (what the head is doing, normalised) — handy for camera parallax. */
  get lookX(): number {
    return this.maxYaw > 0 ? clamp(this.headYaw.value / this.maxYaw, -1, 1) : 0;
  }

  get lookY(): number {
    return this.maxPitch > 0 ? clamp(this.headPitch.value / this.maxPitch, -1, 1) : 0;
  }

  get isWaving(): boolean {
    return this.waveT >= 0;
  }

  setInput(next: LookInput): void {
    this.input = next;
  }

  /** Raise the right hand and wave. No-op if already waving or reduced motion is on. */
  wave(): void {
    if (this.waveT < 0 && !this.reducedMotion) this.waveT = 0;
  }

  /* ---------------------------------------------------------------- */

  private add(name: CoreBoneName, x: number, y: number, z: number): void {
    const p = this.pose.get(name);
    if (p) {
      p[0] += x;
      p[1] += y;
      p[2] += z;
    } else this.pose.set(name, [x, y, z]);
  }

  update(dt: number, t: number): void {
    dt = clamp(dt, 0.001, 0.05);
    const rm = this.reducedMotion;
    const inp = this.input;
    this.pose.clear();
    this.hipsOffset.set(0, 0, 0);

    /* ---------------- Waves & envelopes ---------------- */
    let waveEnv = 0;
    let waveOsc = 0;
    let waveLag = 0;

    if (this.waveT >= 0) {
      this.waveT += dt;
      const { WAVE_IN: I, WAVE_HOLD: H, WAVE_OUT: O } = AvatarController;
      const w = this.waveT;

      if (w < I) waveEnv = easeOutCubic(w / I);
      else if (w < I + H) waveEnv = 1;
      else if (w < I + H + O) waveEnv = 1 - easeInOut((w - I - H) / O);
      else this.waveT = -1;

      const ramp = easeInOut(clamp((w - I * 0.55) / 0.4, 0, 1));
      const fade = w > I + H ? waveEnv : 1;
      const phase = (w - I * 0.55) * Math.PI * 2 * WAVE.freq;

      // Forearm leads, the wrist follows a beat later — that overlap is what makes it feel alive.
      waveOsc = Math.sin(phase) * ramp * fade;
      waveLag = Math.sin(phase - WAVE.lag) * ramp * fade;
    }

    /* ---------------- 1. Attention ---------------- */

    // Cursor "notice" reaction when attention returns.
    if (inp.active && !this.wasActive && !rm) {
      this.noticeTarget = 1;
      this.noticeUntil = t + 0.9;
    }

    this.wasActive = inp.active;

    if (t > this.noticeUntil) this.noticeTarget = 0;

    smoothDamp(this.notice, this.noticeTarget, 0.18, dt);

    let tx: number;
    let ty: number;

    if (inp.active) {
      tx = inp.x;
      ty = inp.y;
    } else {
      if (!rm && t >= this.nextWander) {
        // Idle: let the eyes/head drift; sometimes glance toward the headline text on the left.
        if (Math.random() < 0.3) {
          this.wanderX = -rand(0.55, 0.85);
          this.wanderY = rand(-0.05, 0.2);
          this.nextWander = t + rand(1.4, 2.2);
        } else {
          this.wanderX = rand(-0.25, 0.3);
          this.wanderY = rand(-0.2, 0.2);
          this.nextWander = t + rand(2.6, 6);
        }
      }

      tx = rm ? 0 : this.wanderX;
      ty = rm ? 0 : this.wanderY;
    }

    // While waving, look at the viewer.
    tx *= 1 - waveEnv * 0.85;
    ty *= 1 - waveEnv * 0.85;

    const range = rm ? 0.4 : 1;
    const yawT = tx * this.maxYaw * range;
    const pitchT = ty * this.maxPitch * range;

    // Eyes saccade first, then the head, then the torso. Each group's spring carries its
    // share of the total turn; per-bone weights split that share across the chain.
    const headGain = inp.active ? 0.82 : 0.7;
    const slow = inp.active ? 1 : 1.5;

    smoothDamp(this.headYaw, yawT * headGain * YAW_HEAD_SUM, 0.22 * slow, dt);
    smoothDamp(this.torsoYaw, yawT * headGain * YAW_TORSO_SUM, 0.5 * slow, dt);
    smoothDamp(this.headPitch, pitchT * headGain * PITCH_HEAD_SUM, 0.24 * slow, dt);
    smoothDamp(this.torsoPitch, pitchT * headGain * PITCH_TORSO_SUM, 0.55 * slow, dt);

    const chainYaw = this.headYaw.value + this.torsoYaw.value;
    const chainPitch = this.headPitch.value + this.torsoPitch.value;

    const eyeMax = 20 * DEG;
    const eyeMaxP = 13 * DEG;

    smoothDamp(this.eyeYaw, clamp(yawT - chainYaw, -eyeMax, eyeMax), 0.07, dt);
    smoothDamp(this.eyePitch, clamp(pitchT - chainPitch, -eyeMaxP, eyeMaxP), 0.07, dt);

    // Large gaze jumps trigger a quick, natural blink.
    if (Math.abs(yawT - this.lastHeadTarget) > 14 * DEG && this.blinkState === "idle") this.nextBlink = 0;
    this.lastHeadTarget = yawT;

    // Idle micro-motion on the head, quieter while tracking.
    const idleAmt = rm ? 0 : inp.active ? 0.55 : 1;

    const nYaw = wobble(t * 0.6, 3) * 1.5 * DEG * idleAmt;
    const nPitch = wobble(t * 0.5, 4) * 1.0 * DEG * idleAmt;
    const nRoll = wobble(t * 0.45, 5) * 1.2 * DEG * idleAmt;

    for (const name of Object.keys(YAW_WEIGHTS) as CoreBoneName[]) {
      const w = YAW_WEIGHTS[name] ?? 0;
      const torso = TORSO_BONES.has(name);
      const angle = torso ? (this.torsoYaw.value * w) / YAW_TORSO_SUM : (this.headYaw.value * w) / YAW_HEAD_SUM;

      this.add(name, 0, angle + (name === "Head" ? nYaw * 0.6 : name === "Neck1" ? nYaw * 0.4 : 0), 0);
    }

    for (const name of Object.keys(PITCH_WEIGHTS) as CoreBoneName[]) {
      const w = PITCH_WEIGHTS[name] ?? 0;
      const torso = TORSO_BONES.has(name);
      const up = torso ? (this.torsoPitch.value * w) / PITCH_TORSO_SUM : (this.headPitch.value * w) / PITCH_HEAD_SUM;

      // Looking up = rotation about -X.
      this.add(name, -(up + (name === "Head" ? nPitch : 0)), 0, 0);
    }

    const rollBase = -(this.headYaw.value + this.torsoYaw.value) * 0.12 + nRoll;

    for (const name of Object.keys(ROLL_WEIGHTS) as CoreBoneName[]) {
      this.add(name, 0, 0, rollBase * (ROLL_WEIGHTS[name] ?? 0));
    }

    // Eyes
    this.add("LeftEye", -this.eyePitch.value, this.eyeYaw.value, 0);
    this.add("RightEye", -this.eyePitch.value, this.eyeYaw.value, 0);

    /* ---------------- 2. Idle life ---------------- */

    // Breathing ~14/min, inhale slightly quicker than exhale.
    this.breathPhase += (dt * Math.PI * 2) / (4.3 + wobble(t * 0.2, 9) * 0.5);

    const breath = Math.sin(this.breathPhase + 0.45 * Math.sin(this.breathPhase)) * 0.5 + 0.5;
    const breathAmt = rm ? 0.5 : 1;

    this.add("Spine", -breath * 0.006 * breathAmt, 0, 0);
    this.add("Spine1", -breath * 0.011 * breathAmt, 0, 0);
    this.add("Spine2", -breath * 0.016 * breathAmt, 0, 0);

    this.add("LeftShoulder", 0, 0, breath * 0.016 * breathAmt);
    this.add("RightShoulder", 0, 0, -breath * 0.016 * breathAmt);

    this.hipsOffset.y += breath * 0.0025 * breathAmt;

    // Slow weight shift.
    const sway = rm ? 0 : 1;
    const hipRoll = wobble(t * 0.33, 1) * 1.3 * DEG * sway;

    this.add("Hips", 0, wobble(t * 0.27, 2) * 1.4 * DEG * sway, hipRoll);
    this.add("Spine2", 0, 0, -hipRoll * 0.7);
    this.add("Neck1", 0, 0, -hipRoll * 0.3);

    this.hipsOffset.x += wobble(t * 0.3, 7) * 0.005 * sway;

    /* ---------------- 3. Arms, hands, engagement ---------------- */

    smoothDamp(this.engage, rm ? 0 : clamp(inp.speed / 1400, 0, 1), 0.45, dt);

    const eng = this.engage.value;
    const motion = rm ? 0 : 1;
    const lookSide = clamp(inp.x, -1, 1) * (inp.active ? 1 : 0);

    for (const side of ["Left", "Right"] as const) {
      const s = side === "Left" ? 1 : -1; // +X is the character's left
      const seed = side === "Left" ? 11 : 17;

      const arm = `${side}Arm` as CoreBoneName;
      const fore = `${side}ForeArm` as CoreBoneName;
      const hand = `${side}Hand` as CoreBoneName;
      const shoulder = `${side}Shoulder` as CoreBoneName;

      // The GLB's rest pose is a T-pose, so first bring the arm down to a relaxed hang.
      // Left arm lowers with -Z, right arm with +Z; `abduct` swings it back out a little.
      const abduct =
        0.02 +
        wobble(t * 0.4, seed) * 0.016 * motion +
        breath * 0.01 * breathAmt +
        eng * 0.08 +
        Math.max(0, lookSide * s) * 0.04;

      // Forward swing about X (forward = -X rotation), flex = elbow bend, plus engagement lift.
      const swing = -(wobble(t * 0.33, seed + 1) * 0.025 * motion + eng * 0.06);

      const flex = -(0.16 + wobble(t * 0.37, seed + 2) * 0.035 * motion + eng * (side === "Left" ? 0.22 : 0.28));

      this.add(shoulder, 0, 0, -SHOULDER_DROP * s);
      this.add(arm, swing, 0, (abduct - ARM_DOWN) * s);
      this.add(fore, flex, 0, 0);

      this.add(
        hand,
        wobble(t * 0.5, seed + 3) * 0.05 * motion,
        wobble(t * 0.45, seed + 4) * 0.06 * motion,
        wobble(t * 0.42, seed + 5) * 0.05 * motion,
      );
    }

    /* ---------------- 4. Wave (right hand, front-facing) ---------------- */

    if (waveEnv > 0) {
      const e = waveEnv;

      // Shoulder: cancel the idle drop so the arm can lift cleanly.
      this.add("RightShoulder", WAVE.shoulderFwd * e, 0, -WAVE.shoulderLift * e);

      // Upper arm: bring it in front of the body (not out to the side) and lift the elbow a little.
      this.add("RightArm", WAVE.armForward * e, 0, -(ARM_DOWN - WAVE.armHangAngle) * e);

      // Elbow: fold the forearm up so it stands upright in front of the chest,
      // and twist it so the palm turns toward the viewer.
      this.add("RightForeArm", WAVE.foreFlex * e, WAVE.palmTwistFore * e, WAVE.foreIn * e);

      // Wrist: finish the palm-to-viewer twist.
      this.add("RightHand", 0, WAVE.palmTwistHand * e, 0);

      // Tiny body response so the gesture feels grounded.
      this.add("Spine2", 0, 0.03 * e, 0.02 * e);
      this.add("Head", 0.03 * e, 0, 0.06 * e);
    }

    /* ---------------- Apply skeleton ---------------- */

    for (const name of BONE_NAMES) {
      const ref = this.rig.bones[name];
      if (!ref) continue;

      ref.bone.quaternion.copy(ref.rest);

      if (name === "Hips") ref.bone.position.copy(ref.restPosition).add(this.hipsOffset);

      const p = this.pose.get(name);

      if (p && (p[0] !== 0 || p[1] !== 0 || p[2] !== 0)) {
        _e.set(p[0], p[1], p[2], "YXZ");
        _q.setFromEuler(_e);
        rotateInCharacterSpace(ref.bone, this.rig.root, _q);
      }

      // Wave swing: applied AFTER the pose, as a rotation about the character's front/back (Z) axis.
      // The forearm is upright, so this sweeps the hand left↔right in the frontal plane
      // while the palm keeps facing the viewer. The wrist follows slightly behind.
      if (waveEnv > 0 && name === "RightForeArm") {
        _q.setFromAxisAngle(_zAxis, waveOsc * WAVE.foreSwing * waveEnv);
        rotateInCharacterSpace(ref.bone, this.rig.root, _q);
      }

      if (waveEnv > 0 && name === "RightHand") {
        _q.setFromAxisAngle(_zAxis, waveLag * WAVE.handSwing * waveEnv);
        rotateInCharacterSpace(ref.bone, this.rig.root, _q);
      }

      // Fingers hang off the hand bones, so apply them right after each hand.
      if (name === "LeftHand" || name === "RightHand") {
        this.applyFingers(name === "LeftHand" ? "Left" : "Right", t, eng, waveEnv, waveLag);
      }
    }

    /* ---------------- 5. Face ---------------- */

    this.updateFace(dt, t, breath, waveEnv, waveOsc);
  }

  private applyFingers(side: "Left" | "Right", t: number, eng: number, waveEnv: number, waveOsc: number): void {
    const s = side === "Left" ? -1 : 1; // curl toward the palm (inward)
    const isWavingHand = side === "Right";
    const open = isWavingHand ? waveEnv : 0;

    for (const f of this.rig.fingers) {
      if (f.side !== side) continue;

      const fi = f.finger === "Thumb" ? 0 : f.finger === "Index" ? 1 : f.finger === "Middle" ? 2 : f.finger === "Ring" ? 3 : 4;

      const base = f.finger === "Thumb" ? 0.12 : 0.2 + fi * 0.04;
      const curlBase = Math.max(0, base + wobble(t * 0.4 + fi, 21 + fi) * 0.04 - eng * 0.1);
      const curl = curlBase * (1 - open * 0.9);

      f.joints.forEach((j, i) => {
        j.bone.quaternion.copy(j.rest);

        const a = curl * (1 + i * 0.35) + (open > 0 ? waveOsc * 0.03 * open : 0);

        _e.set(0, 0, s * a, "XYZ");
        _q.setFromEuler(_e);

        rotateInCharacterSpace(j.bone, this.rig.root, _q);
      });
    }
  }

  private updateFace(dt: number, t: number, breath: number, waveEnv: number, waveOsc: number): void {
    const rig = this.rig;
    const rm = this.reducedMotion;
    const inp = this.input;

    /* Blink: irregular, sometimes doubled; fast close, slower open. */
    switch (this.blinkState) {
      case "idle":
        if (t >= this.nextBlink) {
          this.blinkState = "closing";
          this.doubleBlink = Math.random() < 0.15;
        }
        break;

      case "closing":
        this.blinkValue = Math.min(1, this.blinkValue + dt / 0.075);

        if (this.blinkValue >= 1) {
          this.blinkState = "hold";
          this.blinkHold = 0.035;
        }
        break;

      case "hold":
        this.blinkHold -= dt;
        if (this.blinkHold <= 0) this.blinkState = "opening";
        break;

      case "opening":
        this.blinkValue = Math.max(0, this.blinkValue - dt / 0.16);

        if (this.blinkValue <= 0) {
          this.blinkState = "idle";

          if (this.doubleBlink) {
            this.nextBlink = t + 0.16;
            this.doubleBlink = false;
          } else {
            this.nextBlink = t + rand(2.2, 5.8);
          }
        }
        break;
    }

    const blink = easeInOut(this.blinkValue);

    /* Micro-expressions: a brief brow lift + soft smile now and then. */
    if (!rm && t >= this.nextMicro) {
      this.microUntil = t + rand(1.2, 2.2);
      this.nextMicro = t + rand(8, 16);
    }

    smoothDamp(this.micro, t < this.microUntil ? 1 : 0, 0.35, dt);
    smoothDamp(this.hoverSmile, inp.hovering && !rm ? 1 : 0, 0.5, dt);

    const drift = rm ? 0 : wobble(t * 0.18, 30);

    const smile = clamp(
      0.1 + drift * 0.05 + this.micro.value * 0.2 + this.hoverSmile.value * 0.18 + waveEnv * 0.55 + this.notice.value * 0.05,
      0,
      1,
    );

    const asym = rm ? 0 : wobble(t * 0.23, 31) * 0.03;

    const brow = clamp(
      0.04 + this.micro.value * 0.22 + this.notice.value * 0.4 + waveEnv * 0.35 + (rm ? 0 : wobble(t * 0.3, 32) * 0.03),
      0,
      1,
    );

    // Eyelids follow the eyes.
    const g = this.eyeYaw.value / (20 * DEG);
    const p = this.eyePitch.value / (13 * DEG);
    const gazeW = 0.55;

    rig.setMorph("eyeBlinkLeft", blink);
    rig.setMorph("eyeBlinkRight", blink);

    rig.setMorph("eyeLookOutLeft", Math.max(0, g) * gazeW);
    rig.setMorph("eyeLookInLeft", Math.max(0, -g) * gazeW);
    rig.setMorph("eyeLookInRight", Math.max(0, g) * gazeW);
    rig.setMorph("eyeLookOutRight", Math.max(0, -g) * gazeW);

    rig.setMorph("eyeLookUpLeft", Math.max(0, p) * gazeW);
    rig.setMorph("eyeLookUpRight", Math.max(0, p) * gazeW);
    rig.setMorph("eyeLookDownLeft", Math.max(0, -p) * gazeW);
    rig.setMorph("eyeLookDownRight", Math.max(0, -p) * gazeW);

    rig.setMorph("mouthSmileLeft", smile * (1 + asym));
    rig.setMorph("mouthSmileRight", smile * (1 - asym));

    rig.setMorph("cheekSquintLeft", smile * 0.45);
    rig.setMorph("cheekSquintRight", smile * 0.45);

    // Smiling eyes (Duchenne), but never fight the blink.
    const squint = smile * 0.18 * (1 - blink);

    rig.setMorph("eyeSquintLeft", squint);
    rig.setMorph("eyeSquintRight", squint);

    rig.setMorph("eyeWideLeft", this.notice.value * 0.3 * (1 - blink));
    rig.setMorph("eyeWideRight", this.notice.value * 0.3 * (1 - blink));

    rig.setMorph("browInnerUp", brow);
    rig.setMorph("browOuterUpLeft", brow * 0.55);
    rig.setMorph("browOuterUpRight", brow * 0.55);

    // Relaxed lips, very slightly parted with each breath. Never talking.
    rig.setMorph("mouthPressLeft", 0.05 * (1 - waveEnv));
    rig.setMorph("mouthPressRight", 0.05 * (1 - waveEnv));
    rig.setMorph("jawOpen", 0.012 + breath * 0.012 + waveEnv * 0.05 + Math.max(0, waveOsc) * 0.01);
  }
}