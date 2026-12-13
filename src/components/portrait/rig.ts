import * as THREE from "three";

/**
 * Rig discovery for the supplied avatar: a Mixamo-style skeleton
 * (Hips › Spine › Spine1 › Spine2 › Neck… › Head, arms, fingers, eyes)
 * with ARKit-named blend shapes on the head mesh.
 */

export const BONE_NAMES = [
  "Hips",
  "Spine",
  "Spine1",
  "Spine2",
  "Neck",
  "Neck1",
  "Neck2",
  "Head",
  "LeftEye",
  "RightEye",
  "LeftShoulder",
  "LeftArm",
  "LeftForeArm",
  "LeftHand",
  "RightShoulder",
  "RightArm",
  "RightForeArm",
  "RightHand",
] as const;

export type CoreBoneName = (typeof BONE_NAMES)[number];

export type Side = "Left" | "Right";
export const FINGERS = ["Thumb", "Index", "Middle", "Ring", "Pinky"] as const;
export type FingerName = (typeof FINGERS)[number];

export interface BoneRef {
  bone: THREE.Object3D;
  /** Local rest rotation captured at load, before any animation. */
  rest: THREE.Quaternion;
  restPosition: THREE.Vector3;
}

export interface FingerRef {
  side: Side;
  finger: FingerName;
  /** Joints 1–3, proximal to distal. */
  joints: BoneRef[];
}

interface MorphSlot {
  influences: number[];
  index: number;
}

export interface Rig {
  root: THREE.Object3D;
  bones: Partial<Record<CoreBoneName, BoneRef>>;
  fingers: FingerRef[];
  morphNames: ReadonlySet<string>;
  setMorph(name: string, value: number): void;
}

const cleanName = (name: string): string => name.replace(/^mixamorig[:_.]?/i, "");

export function buildRig(root: THREE.Object3D): Rig {
  const byName = new Map<string, THREE.Object3D>();
  const morphSlots = new Map<string, MorphSlot[]>();

  root.traverse((obj) => {
    const key = cleanName(obj.name);
    if (key && (!byName.has(key) || (obj as THREE.Bone).isBone)) byName.set(key, obj);

    const mesh = obj as THREE.SkinnedMesh;
    if (mesh.isMesh) {
      // Skinned bounds go stale when bones move; never cull the avatar.
      mesh.frustumCulled = false;
      if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
        for (const [name, index] of Object.entries(mesh.morphTargetDictionary)) {
          const list = morphSlots.get(name) ?? [];
          list.push({ influences: mesh.morphTargetInfluences, index });
          morphSlots.set(name, list);
        }
      }
    }
  });

  const ref = (name: string): BoneRef | undefined => {
    const bone = byName.get(name);
    if (!bone) return undefined;
    return { bone, rest: bone.quaternion.clone(), restPosition: bone.position.clone() };
  };

  const bones: Partial<Record<CoreBoneName, BoneRef>> = {};
  for (const name of BONE_NAMES) {
    const r = ref(name);
    if (r) bones[name] = r;
  }

  const fingers: FingerRef[] = [];
  for (const side of ["Left", "Right"] as const) {
    for (const finger of FINGERS) {
      const joints: BoneRef[] = [];
      for (let i = 1; i <= 3; i++) {
        const r = ref(`${side}Hand${finger}${i}`);
        if (r) joints.push(r);
      }
      if (joints.length) fingers.push({ side, finger, joints });
    }
  }

  return {
    root,
    bones,
    fingers,
    morphNames: new Set(morphSlots.keys()),
    setMorph(name, value) {
      const slots = morphSlots.get(name);
      if (!slots) return;
      const v = value < 0 ? 0 : value > 1 ? 1 : value;
      for (const s of slots) s.influences[s.index] = v;
    },
  };
}

/* ------------------------------------------------------------------ */
/* Rotating a bone in *character space*                                */
/* ------------------------------------------------------------------ */

const _rootQ = new THREE.Quaternion();
const _rootInv = new THREE.Quaternion();
const _parentQ = new THREE.Quaternion();
const _parentInv = new THREE.Quaternion();
const _worldR = new THREE.Quaternion();

/**
 * Applies `rotation` (expressed in the avatar root's frame: +Y up,
 * +Z toward the viewer, +X toward the character's left) to `bone` about
 * its own pivot, on top of whatever the bone's local quaternion currently
 * is. Rig authors orient bone axes arbitrarily; working in character
 * space makes "turn head 10° left" mean the same on every bone.
 *
 *   local' = P⁻¹ · R_world · P · local
 */
export function rotateInCharacterSpace(bone: THREE.Object3D, root: THREE.Object3D, rotation: THREE.Quaternion): void {
  root.getWorldQuaternion(_rootQ);
  _rootInv.copy(_rootQ).invert();
  _worldR.copy(_rootQ).multiply(rotation).multiply(_rootInv);

  if (bone.parent) bone.parent.getWorldQuaternion(_parentQ);
  else _parentQ.identity();
  _parentInv.copy(_parentQ).invert();

  bone.quaternion.premultiply(_parentQ).premultiply(_worldR).premultiply(_parentInv);
}
