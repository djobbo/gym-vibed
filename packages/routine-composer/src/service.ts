import { Effect, Layer, Option, ServiceMap } from "effect"
import { ElementsDb } from "@gym/elements-db"
import type { Element } from "@gym/elements-db"
import type { Program, SimulationState, RunnerCallbacks } from "./types"
import { validateSequence } from "./validator"
import { computeDScore } from "./scoring"
import { createSimState, tick } from "./runner"

export class RoutineComposer extends ServiceMap.Service<RoutineComposer, {
  readonly composeProgram: (elementIds: ReadonlyArray<string>) => Program
  readonly createSimState: () => SimulationState
  readonly tick: (
    program: Program,
    state: SimulationState,
    deltaMs: number,
    callbacks: RunnerCallbacks,
  ) => SimulationState
}>()("@gym/routine-composer/RoutineComposer") {}

export const RoutineComposerLive: Layer.Layer<RoutineComposer, never, ElementsDb> =
  Layer.effect(RoutineComposer)(
    Effect.gen(function* () {
      const db = yield* ElementsDb

      return {
        composeProgram(elementIds: ReadonlyArray<string>): Program {
          const errors: string[] = []
          const steps: Element[] = []

          for (const id of elementIds) {
            const el = db.getById(id)
            if (Option.isNone(el)) {
              errors.push(`Unknown element: "${id}"`)
              continue
            }
            steps.push(el.value)
          }

          const transitionErrors = validateSequence(steps)
          for (const te of transitionErrors) {
            errors.push(te.reason)
          }

          return {
            steps,
            totalDifficulty: computeDScore(steps),
            errors,
          }
        },
        createSimState,
        tick,
      }
    }),
  )
