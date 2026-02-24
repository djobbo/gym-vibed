export type { JointName, JointTarget, PoseMap, GripState } from "@gym/elements-db"

export type SegmentName =
  | "head"
  | "torso-upper"
  | "torso-lower"
  | "upper-arm-L"
  | "upper-arm-R"
  | "forearm-L"
  | "forearm-R"
  | "thigh-L"
  | "thigh-R"
  | "shin-L"
  | "shin-R"

export interface SegmentDef {
  readonly name: SegmentName
  readonly size: readonly [number, number, number]
  readonly mass: number
  readonly color: string
}

export interface JointDef {
  readonly name: import("@gym/elements-db").JointName
  readonly parentSegment: SegmentName
  readonly childSegment: SegmentName
  readonly parentAnchor: readonly [number, number, number]
  readonly childAnchor: readonly [number, number, number]
  readonly axis: readonly [number, number, number]
  readonly limits: readonly [number, number]
}
