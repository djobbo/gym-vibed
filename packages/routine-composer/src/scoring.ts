import { Array as Arr } from "effect"
import type { Difficulty, Element } from "@gym/elements-db"

const DIFFICULTY_VALUES: Record<Difficulty, number> = {
  A: 0.1,
  B: 0.2,
  C: 0.3,
  D: 0.4,
  E: 0.5,
  F: 0.6,
  G: 0.7,
  H: 0.8,
  I: 0.9,
}

export const computeDScore = (elements: ReadonlyArray<Element>): number =>
  Arr.reduce(elements, 0, (sum, el) => sum + (DIFFICULTY_VALUES[el.difficulty] ?? 0))

export const difficultyValue = (d: Difficulty): number =>
  DIFFICULTY_VALUES[d] ?? 0
