import { Effect } from "effect"
import type { Element } from "@gym/elements-db"
import { TransitionError } from "./errors"

function rangesOverlap(
  a: readonly [number, number],
  b: readonly [number, number],
): boolean {
  return a[0] <= b[1] && b[0] <= a[1]
}

export const validateTransition = (
  from: Element,
  to: Element,
): Effect.Effect<void, TransitionError> => {
  if (from.exitState.grip !== to.entryCondition.grip) {
    return Effect.fail(
      new TransitionError(
        from.id,
        to.id,
        `Grip mismatch: ${from.id} exits with "${from.exitState.grip}" but ${to.id} requires "${to.entryCondition.grip}"`,
      ),
    )
  }

  if (!rangesOverlap(from.exitState.barAngleRange, to.entryCondition.barAngleRange)) {
    return Effect.fail(
      new TransitionError(
        from.id,
        to.id,
        `Bar angle mismatch: ${from.id} exits at [${from.exitState.barAngleRange}] but ${to.id} requires [${to.entryCondition.barAngleRange}]`,
      ),
    )
  }

  return Effect.void
}

export const validateSequence = (
  elements: ReadonlyArray<Element>,
): ReadonlyArray<TransitionError> => {
  const errors: TransitionError[] = []
  for (let i = 0; i < elements.length - 1; i++) {
    Effect.runSync(
      validateTransition(elements[i]!, elements[i + 1]!).pipe(
        Effect.catch((e: TransitionError) => {
          errors.push(e)
          return Effect.void
        }),
      ),
    )
  }
  return errors
}
