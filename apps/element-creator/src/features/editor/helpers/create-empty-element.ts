import type { Element, Apparatus } from "@gym/elements-db"
import { HANG_BOTH, STAND, ANY_ANGLE, apparatusNeedsBar } from "@gym/elements-db"
import { defaultRootPosition } from "./default-root-position"

export function createEmptyElement(apparatus: Apparatus): Element {
  const rootPos = defaultRootPosition(apparatus)
  return {
    id: "",
    name: "Untitled",
    figCode: "-",
    difficulty: "A",
    apparatus,
    description: "",
    duration: 1000,
    keyframes: [
      {
        time: 0,
        rootPosition: rootPos,
        rootRotation: 0,
        joints: {},
        grip: apparatusNeedsBar(apparatus) ? "both" : "none",
      },
    ],
    interpolation: "linear",
    entryCondition: {
      support: apparatusNeedsBar(apparatus) ? HANG_BOTH : STAND,
      barAngleRange: ANY_ANGLE,
    },
    exitState: {
      support: apparatusNeedsBar(apparatus) ? HANG_BOTH : STAND,
      barAngleRange: ANY_ANGLE,
    },
  }
}
