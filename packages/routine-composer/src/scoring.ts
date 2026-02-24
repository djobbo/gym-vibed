import type { Difficulty, Element } from "@gym/elements-db";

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
};

/**
 * Computes the D-score (difficulty score) for a routine.
 * Simplified version: sum of all element difficulty values.
 * A full FIG implementation would apply counting rules, element groups, etc.
 */
export function computeDScore(elements: Element[]): number {
  return elements.reduce(
    (sum, el) => sum + (DIFFICULTY_VALUES[el.difficulty] ?? 0),
    0,
  );
}

/**
 * Returns the numeric value of a difficulty letter.
 */
export function difficultyValue(d: Difficulty): number {
  return DIFFICULTY_VALUES[d] ?? 0;
}
