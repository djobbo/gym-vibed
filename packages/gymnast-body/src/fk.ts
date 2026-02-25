import type { JointName, JointAngles } from "@gym/elements-db"
import type { Keyframe, InterpolationMode } from "@gym/elements-db"
import { JOINTS, SEGMENTS } from "./skeleton"
import type { SegmentName } from "./types"

export interface SegmentTransform {
  position: [number, number, number]
  rotation: number
}

function rotateZ([x, y, z]: readonly [number, number, number], angle: number): [number, number, number] {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [x * c - y * s, x * s + y * c, z]
}

function add(a: [number, number, number], b: [number, number, number]): [number, number, number] {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

function sub(a: [number, number, number], b: [number, number, number]): [number, number, number] {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

const TORSO_LOWER_OFFSET: [number, number, number] = [0, -0.24, 0]

/**
 * Forward kinematics: compute world-space position and Z-rotation for each segment
 * from root transform and joint angles.
 */
export function solveFK(
  rootPosition: [number, number, number],
  rootRotation: number,
  joints: JointAngles,
): Record<SegmentName, SegmentTransform> {
  const transforms: Record<string, SegmentTransform> = {}
  const getAngle = (name: JointName): number => joints[name] ?? 0

  transforms["torso-upper"] = { position: [...rootPosition], rotation: rootRotation }

  transforms["torso-lower"] = {
    position: add(rootPosition, rotateZ(TORSO_LOWER_OFFSET, rootRotation)),
    rotation: rootRotation,
  }

  for (const j of JOINTS) {
    const parent = transforms[j.parentSegment]
    if (!parent) continue

    const angle = getAngle(j.name)
    const childRot = parent.rotation + angle
    const parentAnchorWorld = add(parent.position, rotateZ([...j.parentAnchor], parent.rotation))
    const childAnchorWorld = rotateZ([...j.childAnchor], childRot)
    const childPos = sub(parentAnchorWorld, childAnchorWorld)

    transforms[j.childSegment] = { position: childPos, rotation: childRot }
  }

  return transforms as Record<SegmentName, SegmentTransform>
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerp3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t
  const t3 = t2 * t
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  )
}

function catmullRom3(
  p0: [number, number, number],
  p1: [number, number, number],
  p2: [number, number, number],
  p3: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    catmullRom(p0[0], p1[0], p2[0], p3[0], t),
    catmullRom(p0[1], p1[1], p2[1], p3[1], t),
    catmullRom(p0[2], p1[2], p2[2], p3[2], t),
  ]
}

const JOINT_NAMES: JointName[] = [
  "neck",
  "shoulder-L",
  "shoulder-R",
  "elbow-L",
  "elbow-R",
  "hip-L",
  "hip-R",
  "knee-L",
  "knee-R",
]

export interface InterpolatedPose {
  rootPosition: [number, number, number]
  rootRotation: number
  joints: JointAngles
  grip: Keyframe["grip"]
}

/**
 * Interpolate keyframes at the given time (ms). Returns pose and grip.
 * Grip snaps to the nearest keyframe.
 */
export function interpolateKeyframes(
  keyframes: readonly Keyframe[],
  time: number,
  mode: InterpolationMode,
): InterpolatedPose {
  if (keyframes.length === 0) {
    return {
      rootPosition: [0, 0, 0],
      rootRotation: 0,
      joints: {},
      grip: "none",
    }
  }

  if (keyframes.length === 1 || time <= keyframes[0].time) {
    const k = keyframes[0]
    return {
      rootPosition: [k.rootPosition[0], k.rootPosition[1], k.rootPosition[2]],
      rootRotation: k.rootRotation,
      joints: { ...k.joints },
      grip: k.grip,
    }
  }

  const last = keyframes[keyframes.length - 1]
  if (time >= last.time) {
    return {
      rootPosition: [last.rootPosition[0], last.rootPosition[1], last.rootPosition[2]],
      rootRotation: last.rootRotation,
      joints: { ...last.joints },
      grip: last.grip,
    }
  }

  let i = 0
  while (i < keyframes.length - 1 && keyframes[i + 1].time <= time) i++

  const k0 = keyframes[i]
  const k1 = keyframes[i + 1]
  const dt = k1.time - k0.time
  const t = dt > 0 ? (time - k0.time) / dt : 1

  const grip = t < 0.5 ? k0.grip : k1.grip

  if (mode === "linear") {
    const rootPosition = lerp3(
      [k0.rootPosition[0], k0.rootPosition[1], k0.rootPosition[2]],
      [k1.rootPosition[0], k1.rootPosition[1], k1.rootPosition[2]],
      t,
    )
    const rootRotation = lerp(k0.rootRotation, k1.rootRotation, t)
    const joints: JointAngles = {}
    for (const name of JOINT_NAMES) {
      const a = k0.joints[name] ?? 0
      const b = k1.joints[name] ?? 0
      joints[name] = lerp(a, b, t)
    }
    return { rootPosition, rootRotation, joints, grip }
  }

  const p0 = keyframes[Math.max(0, i - 1)]
  const p1 = k0
  const p2 = k1
  const p3 = keyframes[Math.min(keyframes.length - 1, i + 2)]

  const rootPosition = catmullRom3(
    [p0.rootPosition[0], p0.rootPosition[1], p0.rootPosition[2]],
    [p1.rootPosition[0], p1.rootPosition[1], p1.rootPosition[2]],
    [p2.rootPosition[0], p2.rootPosition[1], p2.rootPosition[2]],
    [p3.rootPosition[0], p3.rootPosition[1], p3.rootPosition[2]],
    t,
  )
  const rootRotation = catmullRom(p0.rootRotation, p1.rootRotation, p2.rootRotation, p3.rootRotation, t)
  const joints: JointAngles = {}
  for (const name of JOINT_NAMES) {
    const a0 = p0.joints[name] ?? 0
    const a1 = p1.joints[name] ?? 0
    const a2 = p2.joints[name] ?? 0
    const a3 = p3.joints[name] ?? 0
    joints[name] = catmullRom(a0, a1, a2, a3, t)
  }
  return { rootPosition, rootRotation, joints, grip }
}
