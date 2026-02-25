import type { JointAngles, JointName, SupportConfig, GripState } from "./types"

export function symmetricJoints(opts: {
  shoulder?: number
  elbow?: number
  hip?: number
  knee?: number
  neck?: number
}): JointAngles {
  const joints: JointAngles = {}
  if (opts.neck !== undefined) joints["neck"] = opts.neck
  if (opts.shoulder !== undefined) {
    joints["shoulder-L"] = opts.shoulder
    joints["shoulder-R"] = opts.shoulder
  }
  if (opts.elbow !== undefined) {
    joints["elbow-L"] = opts.elbow
    joints["elbow-R"] = opts.elbow
  }
  if (opts.hip !== undefined) {
    joints["hip-L"] = opts.hip
    joints["hip-R"] = opts.hip
  }
  if (opts.knee !== undefined) {
    joints["knee-L"] = opts.knee
    joints["knee-R"] = opts.knee
  }
  return joints
}

export function hangBoth(grip: GripState = "both"): SupportConfig {
  return { type: "hang", grip }
}

export function supportBoth(grip: GripState = "both"): SupportConfig {
  return { type: "support", grip }
}

export const stand: SupportConfig = { type: "stand" }
export const flight: SupportConfig = { type: "flight" }
