import type { JointTarget, PoseMap, SupportConfig, GripState } from "./types"

export function jt(angle: number, stiffness = 200, damping = 50): JointTarget {
  return { angle, stiffness, damping }
}

export function symmetricPose(opts: {
  shoulder?: number
  elbow?: number
  hip?: number
  knee?: number
  neck?: number
  stiffness?: number
  damping?: number
}): PoseMap {
  const s = opts.stiffness ?? 200
  const d = opts.damping ?? 50
  const pose: Record<string, JointTarget> = {}

  if (opts.neck !== undefined) pose["neck"] = jt(opts.neck, s * 0.5, d)
  if (opts.shoulder !== undefined) {
    pose["shoulder-L"] = jt(opts.shoulder, s, d)
    pose["shoulder-R"] = jt(opts.shoulder, s, d)
  }
  if (opts.elbow !== undefined) {
    pose["elbow-L"] = jt(opts.elbow, s, d)
    pose["elbow-R"] = jt(opts.elbow, s, d)
  }
  if (opts.hip !== undefined) {
    pose["hip-L"] = jt(opts.hip, s, d)
    pose["hip-R"] = jt(opts.hip, s, d)
  }
  if (opts.knee !== undefined) {
    pose["knee-L"] = jt(opts.knee, s, d)
    pose["knee-R"] = jt(opts.knee, s, d)
  }

  return pose as PoseMap
}

export const hangBoth = (grip: GripState = "both"): SupportConfig =>
  ({ type: "hang", grip })

export const supportBoth = (grip: GripState = "both"): SupportConfig =>
  ({ type: "support", grip })

export const stand: SupportConfig = { type: "stand" }
export const flight: SupportConfig = { type: "flight" }
