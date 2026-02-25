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

// --- Joint angles (keyframe format: angle only, no stiffness/damping) ---

export type JointAngles = Partial<Record<JointName, number>>

const JointAnglesSchema = Schema.Record(Schema.String, Schema.Number)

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

// --- Keyframe ---

export const Keyframe = Schema.Struct({
  time: Schema.Number,
  rootPosition: Schema.Tuple([Schema.Number, Schema.Number, Schema.Number]),
  rootRotation: Schema.Number,
  joints: JointAnglesSchema,
  grip: GripState,
})
export type Keyframe = typeof Keyframe.Type

// --- Interpolation ---

export const InterpolationMode = Schema.Literals(["linear", "catmull-rom"])
export type InterpolationMode = typeof InterpolationMode.Type

// --- Element ---

export const Element = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  figCode: Schema.String,
  difficulty: Difficulty,
  apparatus: Apparatus,
  description: Schema.String,
  duration: Schema.Number,
  keyframes: Schema.Array(Keyframe),
  interpolation: InterpolationMode,
  entryCondition: EntryCondition,
  exitState: ExitState,
})
export type Element = typeof Element.Type
