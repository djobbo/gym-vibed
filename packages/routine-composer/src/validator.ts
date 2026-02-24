import type { Element } from "@gym/elements-db";
import type { TransitionError } from "./types";

/**
 * Checks whether two angle ranges overlap.
 */
function rangesOverlap(a: [number, number], b: [number, number]): boolean {
  return a[0] <= b[1] && b[0] <= a[1];
}

/**
 * Validates that the exit state of `from` is compatible with the entry
 * condition of `to`. Returns null if valid, or a TransitionError.
 */
export function validateTransition(
  from: Element,
  to: Element,
): TransitionError | null {
  if (from.exitState.grip !== to.entryCondition.grip) {
    return {
      fromElement: from.id,
      toElement: to.id,
      reason: `Grip mismatch: ${from.id} exits with "${from.exitState.grip}" but ${to.id} requires "${to.entryCondition.grip}"`,
    };
  }

  if (!rangesOverlap(from.exitState.barAngleRange, to.entryCondition.barAngleRange)) {
    return {
      fromElement: from.id,
      toElement: to.id,
      reason: `Bar angle mismatch: ${from.id} exits at [${from.exitState.barAngleRange}] but ${to.id} requires [${to.entryCondition.barAngleRange}]`,
    };
  }

  return null;
}

/**
 * Validates an entire sequence of elements, returning all transition errors.
 */
export function validateSequence(elements: Element[]): TransitionError[] {
  const errors: TransitionError[] = [];
  for (let i = 0; i < elements.length - 1; i++) {
    const err = validateTransition(elements[i]!, elements[i + 1]!);
    if (err) errors.push(err);
  }
  return errors;
}
