import type { Element } from "@gym/elements-db";
import { getElementById } from "@gym/elements-db";
import type { Program } from "./types";
import { validateSequence } from "./validator";
import { computeDScore } from "./scoring";

/**
 * Composes a routine from a list of element IDs.
 * Resolves elements from the registry, validates transitions, and computes the D-score.
 */
export function composeProgram(elementIds: string[]): Program {
  const errors: string[] = [];
  const steps: Element[] = [];

  for (const id of elementIds) {
    const el = getElementById(id);
    if (!el) {
      errors.push(`Unknown element: "${id}"`);
      continue;
    }
    steps.push(el);
  }

  const transitionErrors = validateSequence(steps);
  for (const te of transitionErrors) {
    errors.push(te.reason);
  }

  return {
    steps,
    totalDifficulty: computeDScore(steps),
    errors,
  };
}
