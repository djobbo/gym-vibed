import type { SegmentDef, JointDef } from "./types";

/**
 * All measurements are approximate and scaled for a ~1.65m gymnast.
 * Y-axis is up. Segments defined as box half-extents [x, y, z].
 *
 * Segment sizes are intentionally slightly undersized so adjacent
 * colliders never overlap at joint anchor points. The joints hold
 * the gaps; the colliders just provide mass and ground interaction.
 */

const SKIN = "#d4a574";
const LEOTARD = "#1e3a5f";

export const SEGMENTS: SegmentDef[] = [
  { name: "head", size: [0.08, 0.08, 0.08], mass: 4.5, color: SKIN },
  { name: "torso-upper", size: [0.14, 0.14, 0.09], mass: 14, color: LEOTARD },
  { name: "torso-lower", size: [0.12, 0.10, 0.08], mass: 10, color: LEOTARD },
  { name: "upper-arm-L", size: [0.035, 0.12, 0.035], mass: 2.5, color: SKIN },
  { name: "upper-arm-R", size: [0.035, 0.12, 0.035], mass: 2.5, color: SKIN },
  { name: "forearm-L", size: [0.03, 0.11, 0.03], mass: 1.5, color: SKIN },
  { name: "forearm-R", size: [0.03, 0.11, 0.03], mass: 1.5, color: SKIN },
  { name: "thigh-L", size: [0.05, 0.17, 0.05], mass: 7, color: LEOTARD },
  { name: "thigh-R", size: [0.05, 0.17, 0.05], mass: 7, color: LEOTARD },
  { name: "shin-L", size: [0.04, 0.18, 0.04], mass: 3.5, color: SKIN },
  { name: "shin-R", size: [0.04, 0.18, 0.04], mass: 3.5, color: SKIN },
];

export const JOINTS: JointDef[] = [
  {
    name: "neck",
    parentSegment: "torso-upper",
    childSegment: "head",
    parentAnchor: [0, 0.14, 0],
    childAnchor: [0, -0.08, 0],
    axis: [0, 0, 1],
    limits: [-0.5, 0.5],
  },
  {
    name: "shoulder-L",
    parentSegment: "torso-upper",
    childSegment: "upper-arm-L",
    parentAnchor: [-0.16, 0.10, 0],
    childAnchor: [0, 0.12, 0],
    axis: [0, 0, 1],
    limits: [-Math.PI, Math.PI],
  },
  {
    name: "shoulder-R",
    parentSegment: "torso-upper",
    childSegment: "upper-arm-R",
    parentAnchor: [0.16, 0.10, 0],
    childAnchor: [0, 0.12, 0],
    axis: [0, 0, 1],
    limits: [-Math.PI, Math.PI],
  },
  {
    name: "elbow-L",
    parentSegment: "upper-arm-L",
    childSegment: "forearm-L",
    parentAnchor: [0, -0.12, 0],
    childAnchor: [0, 0.11, 0],
    axis: [0, 0, 1],
    limits: [-2.6, 0],
  },
  {
    name: "elbow-R",
    parentSegment: "upper-arm-R",
    childSegment: "forearm-R",
    parentAnchor: [0, -0.12, 0],
    childAnchor: [0, 0.11, 0],
    axis: [0, 0, 1],
    limits: [-2.6, 0],
  },
  {
    name: "hip-L",
    parentSegment: "torso-lower",
    childSegment: "thigh-L",
    parentAnchor: [-0.07, -0.10, 0],
    childAnchor: [0, 0.17, 0],
    axis: [0, 0, 1],
    limits: [-Math.PI * 0.9, Math.PI * 0.9],
  },
  {
    name: "hip-R",
    parentSegment: "torso-lower",
    childSegment: "thigh-R",
    parentAnchor: [0.07, -0.10, 0],
    childAnchor: [0, 0.17, 0],
    axis: [0, 0, 1],
    limits: [-Math.PI * 0.9, Math.PI * 0.9],
  },
  {
    name: "knee-L",
    parentSegment: "thigh-L",
    childSegment: "shin-L",
    parentAnchor: [0, -0.17, 0],
    childAnchor: [0, 0.18, 0],
    axis: [0, 0, 1],
    limits: [0, 2.6],
  },
  {
    name: "knee-R",
    parentSegment: "thigh-R",
    childSegment: "shin-R",
    parentAnchor: [0, -0.17, 0],
    childAnchor: [0, 0.18, 0],
    axis: [0, 0, 1],
    limits: [0, 2.6],
  },
];

/**
 * Returns the initial world-space positions for each segment,
 * arranged in a straight hanging pose below a bar at the given height.
 * Positions are spaced with small gaps at each joint to guarantee
 * zero overlap on the first physics frame.
 */
export function getHangingPositions(barHeight: number) {
  const positions: Record<string, [number, number, number]> = {};
  const GAP = 0.02;

  let y = barHeight;

  y -= 0.11;
  positions["forearm-L"] = [-0.16, y, 0];
  positions["forearm-R"] = [0.16, y, 0];
  y -= 0.11 + GAP;

  y -= 0.12;
  positions["upper-arm-L"] = [-0.16, y, 0];
  positions["upper-arm-R"] = [0.16, y, 0];
  y -= 0.12 + GAP;

  y -= 0.14;
  const torsoUpperY = y;
  positions["torso-upper"] = [0, y, 0];
  y -= 0.14 + GAP;

  positions["head"] = [0, torsoUpperY + 0.14 + GAP + 0.08, 0];

  y -= 0.10;
  positions["torso-lower"] = [0, y, 0];
  y -= 0.10 + GAP;

  y -= 0.17;
  positions["thigh-L"] = [-0.07, y, 0];
  positions["thigh-R"] = [0.07, y, 0];
  y -= 0.17 + GAP;

  y -= 0.18;
  positions["shin-L"] = [-0.07, y, 0];
  positions["shin-R"] = [0.07, y, 0];

  return positions;
}

/**
 * Returns the initial world-space positions for each segment,
 * arranged in an upright standing pose with feet on the ground.
 */
export function getStandingPositions(groundY = 0) {
  const positions: Record<string, [number, number, number]> = {};
  const GAP = 0.02;

  let y = groundY;

  y += 0.18;
  positions["shin-L"] = [-0.07, y, 0];
  positions["shin-R"] = [0.07, y, 0];
  y += 0.18 + GAP;

  y += 0.17;
  positions["thigh-L"] = [-0.07, y, 0];
  positions["thigh-R"] = [0.07, y, 0];
  y += 0.17 + GAP;

  y += 0.10;
  positions["torso-lower"] = [0, y, 0];
  y += 0.10 + GAP;

  y += 0.14;
  const torsoUpperY = y;
  positions["torso-upper"] = [0, y, 0];
  y += 0.14 + GAP;

  positions["head"] = [0, y + 0.08, 0];

  positions["upper-arm-L"] = [-0.16, torsoUpperY - 0.04, 0];
  positions["upper-arm-R"] = [0.16, torsoUpperY - 0.04, 0];
  positions["forearm-L"] = [-0.16, torsoUpperY - 0.04 - 0.24 - GAP, 0];
  positions["forearm-R"] = [0.16, torsoUpperY - 0.04 - 0.24 - GAP, 0];

  return positions;
}
