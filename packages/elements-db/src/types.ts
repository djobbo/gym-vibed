import { Schema } from "effect"

export const JointName = Schema.Literals([
  "neck",
  "shoulder-L",
  "shoulder-R",
  "elbow-L",
  "elbow-R",
  "hip-L",
  "hip-R",
  "knee-L",
  "knee-R",
])
export type JointName = typeof JointName.Type

export const GripState = Schema.Literals(["both", "left", "right", "none"])
export type GripState = typeof GripState.Type

export const Difficulty = Schema.Literals(["A", "B", "C", "D", "E", "F", "G", "H", "I"])
export type Difficulty = typeof Difficulty.Type

export const Apparatus = Schema.Literals([
  "floor",
  "pommel-horse",
  "still-rings",
  "vault",
  "parallel-bars",
  "high-bar",
  "uneven-bars",
  "balance-beam",
])
export type Apparatus = typeof Apparatus.Type

export const MAG_APPARATUS: ReadonlyArray<Apparatus> = [
  "floor", "pommel-horse", "still-rings", "vault", "parallel-bars", "high-bar",
]
export const WAG_APPARATUS: ReadonlyArray<Apparatus> = [
  "vault", "uneven-bars", "balance-beam", "floor",
]
export const ALL_APPARATUS: ReadonlyArray<Apparatus> = [
  "floor", "pommel-horse", "still-rings", "vault",
  "parallel-bars", "high-bar", "uneven-bars", "balance-beam",
]

export const APPARATUS_LABELS: Record<Apparatus, string> = {
  "floor": "Floor Exercise",
  "pommel-horse": "Pommel Horse",
  "still-rings": "Still Rings",
  "vault": "Vault",
  "parallel-bars": "Parallel Bars",
  "high-bar": "Horizontal Bar",
  "uneven-bars": "Uneven Bars",
  "balance-beam": "Balance Beam",
}

export function apparatusNeedsBar(apparatus: Apparatus): boolean {
  return apparatus === "high-bar"
    || apparatus === "uneven-bars"
    || apparatus === "parallel-bars"
    || apparatus === "still-rings"
}

export const JointTarget = Schema.Struct({
  angle: Schema.Number,
  stiffness: Schema.Number,
  damping: Schema.Number,
})
export type JointTarget = typeof JointTarget.Type

export const PoseMap = Schema.Record(JointName, JointTarget)
export type PoseMap = typeof PoseMap.Type

// --- Support configuration ---

export const SupportHang = Schema.Struct({
  type: Schema.tag("hang"),
  grip: GripState,
})

export const SupportAbove = Schema.Struct({
  type: Schema.tag("support"),
  grip: GripState,
})

export const SupportStand = Schema.Struct({
  type: Schema.tag("stand"),
})

export const SupportFlight = Schema.Struct({
  type: Schema.tag("flight"),
})

export const SupportConfig = Schema.Union([SupportHang, SupportAbove, SupportStand, SupportFlight])
export type SupportConfig = typeof SupportConfig.Type

export function gripFromSupport(support: SupportConfig): GripState {
  if (support.type === "hang" || support.type === "support") return support.grip
  return "none"
}

export const HANG_BOTH: SupportConfig = { type: "hang", grip: "both" }
export const HANG_NONE: SupportConfig = { type: "hang", grip: "none" }
export const SUPPORT_BOTH: SupportConfig = { type: "support", grip: "both" }
export const STAND: SupportConfig = { type: "stand" }
export const FLIGHT: SupportConfig = { type: "flight" }

// --- Transition conditions ---

export const BarAngleTransition = Schema.Struct({
  type: Schema.tag("bar-angle"),
  threshold: Schema.Number,
  direction: Schema.Literals(["cw", "ccw"]),
})

export const AngularVelocityTransition = Schema.Struct({
  type: Schema.tag("angular-velocity"),
  min: Schema.Number,
})

export const HeightTransition = Schema.Struct({
  type: Schema.tag("height"),
  threshold: Schema.Number,
  comparison: Schema.Literals(["above", "below"]),
})

export const DurationTransition = Schema.Struct({
  type: Schema.tag("duration"),
  ms: Schema.Number,
})

export const BodyAngleTransition = Schema.Struct({
  type: Schema.tag("body-angle"),
  threshold: Schema.Number,
  direction: Schema.Literals(["cw", "ccw"]),
})

export const VelocityTransition = Schema.Struct({
  type: Schema.tag("velocity"),
  axis: Schema.Literals(["x", "y", "any"]),
  min: Schema.Number,
})

export const TransitionCondition = Schema.Union([
  BarAngleTransition,
  AngularVelocityTransition,
  HeightTransition,
  DurationTransition,
  BodyAngleTransition,
  VelocityTransition,
])
export type TransitionCondition = typeof TransitionCondition.Type

// --- Phase ---

export const Phase = Schema.Struct({
  name: Schema.String,
  pose: PoseMap,
  support: SupportConfig,
  transition: TransitionCondition,
})
export type Phase = typeof Phase.Type

// --- Entry / Exit conditions ---

export const BarAngleRange = Schema.Tuple([Schema.Number, Schema.Number])
export type BarAngleRange = typeof BarAngleRange.Type

export const ANY_ANGLE: BarAngleRange = [-Math.PI, Math.PI]

export const EntryCondition = Schema.Struct({
  support: SupportConfig,
  barAngleRange: BarAngleRange,
})
export type EntryCondition = typeof EntryCondition.Type

export const ExitState = Schema.Struct({
  support: SupportConfig,
  barAngleRange: BarAngleRange,
})
export type ExitState = typeof ExitState.Type

// --- Element ---

export const Element = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  figCode: Schema.String,
  difficulty: Difficulty,
  apparatus: Apparatus,
  description: Schema.String,
  phases: Schema.Array(Phase),
  entryCondition: EntryCondition,
  exitState: ExitState,
})
export type Element = typeof Element.Type
