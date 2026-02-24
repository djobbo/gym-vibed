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

export type GripState = "both" | "left" | "right" | "none";

export type Difficulty = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";

export type Apparatus = "high-bar";

export interface JointTarget {
  angle: number;
  stiffness: number;
  damping: number;
}

export type PoseMap = Partial<Record<JointName, JointTarget>>;

export type TransitionCondition =
  | { type: "bar-angle"; threshold: number; direction: "cw" | "ccw" }
  | { type: "angular-velocity"; min: number }
  | { type: "height"; threshold: number; comparison: "above" | "below" }
  | { type: "duration"; ms: number };

export interface Phase {
  name: string;
  pose: PoseMap;
  grip: GripState;
  transition: TransitionCondition;
}

export interface Element {
  id: string;
  name: string;
  figCode: string;
  difficulty: Difficulty;
  apparatus: Apparatus;
  description: string;
  phases: Phase[];
  entryCondition: {
    barAngleRange: [number, number];
    grip: GripState;
  };
  exitState: {
    barAngleRange: [number, number];
    grip: GripState;
  };
}
