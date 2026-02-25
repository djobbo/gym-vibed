import type { Element, GripState } from "@gym/elements-db"

export interface Program {
  readonly steps: ReadonlyArray<Element>
  readonly totalDifficulty: number
  readonly errors: ReadonlyArray<string>
}

export interface SimulationState {
  readonly currentElementIndex: number
  readonly elapsed: number
  readonly elementStartTime: number
  readonly playing: boolean
}
