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

export const Apparatus = Schema.Literal("high-bar")
export type Apparatus = typeof Apparatus.Type

export const JointTarget = Schema.Struct({
  angle: Schema.Number,
  stiffness: Schema.Number,
  damping: Schema.Number,
})
export type JointTarget = typeof JointTarget.Type

export const PoseMap = Schema.Record(JointName, JointTarget)
export type PoseMap = typeof PoseMap.Type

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

export const TransitionCondition = Schema.Union([
  BarAngleTransition,
  AngularVelocityTransition,
  HeightTransition,
  DurationTransition,
])
export type TransitionCondition = typeof TransitionCondition.Type

export const Phase = Schema.Struct({
  name: Schema.String,
  pose: PoseMap,
  grip: GripState,
  transition: TransitionCondition,
})
export type Phase = typeof Phase.Type

export const BarAngleRange = Schema.Tuple([Schema.Number, Schema.Number])
export type BarAngleRange = typeof BarAngleRange.Type

export const EntryCondition = Schema.Struct({
  barAngleRange: BarAngleRange,
  grip: GripState,
})
export type EntryCondition = typeof EntryCondition.Type

export const ExitState = Schema.Struct({
  barAngleRange: BarAngleRange,
  grip: GripState,
})
export type ExitState = typeof ExitState.Type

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
