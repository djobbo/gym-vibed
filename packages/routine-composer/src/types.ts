import type { Element, GripState, PoseMap, SupportConfig } from "@gym/elements-db"

export interface Program {
  readonly steps: ReadonlyArray<Element>
  readonly totalDifficulty: number
  readonly errors: ReadonlyArray<string>
}

export interface SimulationState {
  readonly currentElementIndex: number
  readonly currentPhaseIndex: number
  readonly elapsed: number
  readonly phaseStartTime: number
  readonly playing: boolean
  readonly grip: GripState
  readonly support: SupportConfig
}

export interface RunnerCallbacks {
  readonly getBarAngle: () => number
  readonly getAngularVelocity: () => number
  readonly getCenterOfMass: () => [number, number, number]
  readonly getBodyAngle: () => number
  readonly getLinearVelocity: () => [number, number, number]
  readonly setPose: (pose: PoseMap) => void
  readonly setGrip: (grip: GripState) => void
}
