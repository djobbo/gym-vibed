import { Option } from "effect"
import type { Element } from "@gym/elements-db"
import { getElementById } from "@gym/elements-db"
import type { Program } from "./types"
import { validateSequence } from "./validator"
import { computeDScore } from "./scoring"

export const composeProgram = (elementIds: ReadonlyArray<string>): Program => {
  const errors: string[] = []
  const steps: Element[] = []

  for (const id of elementIds) {
    const el = getElementById(id)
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
}
