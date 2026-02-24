import type { JointTarget, PoseMap } from "./types";

/**
 * Shorthand for creating a JointTarget with common defaults.
 */
export function jt(angle: number, stiffness = 200, damping = 50): JointTarget {
  return { angle, stiffness, damping };
}

/**
 * Creates a symmetric pose (same angles on both sides).
 * Provide the angles for the left side; the right side mirrors them.
 */
export function symmetricPose(opts: {
  shoulder?: number;
  elbow?: number;
  hip?: number;
  knee?: number;
  neck?: number;
  stiffness?: number;
  damping?: number;
}): PoseMap {
  const s = opts.stiffness ?? 200;
  const d = opts.damping ?? 50;
  const pose: PoseMap = {};

  if (opts.neck !== undefined) pose["neck"] = jt(opts.neck, s * 0.5, d);
  if (opts.shoulder !== undefined) {
    pose["shoulder-L"] = jt(opts.shoulder, s, d);
    pose["shoulder-R"] = jt(opts.shoulder, s, d);
  }
  if (opts.elbow !== undefined) {
    pose["elbow-L"] = jt(opts.elbow, s, d);
    pose["elbow-R"] = jt(opts.elbow, s, d);
  }
  if (opts.hip !== undefined) {
    pose["hip-L"] = jt(opts.hip, s, d);
    pose["hip-R"] = jt(opts.hip, s, d);
  }
  if (opts.knee !== undefined) {
    pose["knee-L"] = jt(opts.knee, s, d);
    pose["knee-R"] = jt(opts.knee, s, d);
  }

  return pose;
}
