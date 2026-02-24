export type JointName =
  | "neck"
  | "shoulder-L"
  | "shoulder-R"
  | "elbow-L"
  | "elbow-R"
  | "hip-L"
  | "hip-R"
  | "knee-L"
  | "knee-R";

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
  | "shin-R";

export interface SegmentDef {
  name: SegmentName;
  /** Half-extents [x, y, z] for the capsule/box collider */
  size: [number, number, number];
  /** Mass in kg */
  mass: number;
  /** Color for visual mesh */
  color: string;
}

export interface JointDef {
  name: JointName;
  parentSegment: SegmentName;
  childSegment: SegmentName;
  /** Anchor on parent in parent's local space */
  parentAnchor: [number, number, number];
  /** Anchor on child in child's local space */
  childAnchor: [number, number, number];
  /** Rotation axis (for revolute joints) */
  axis: [number, number, number];
  /** Angular limits [min, max] in radians */
  limits: [number, number];
}

export interface JointTarget {
  angle: number;
  stiffness: number;
  damping: number;
}

export type Pose = Partial<Record<JointName, JointTarget>>;

export type GripState = "both" | "left" | "right" | "none";
