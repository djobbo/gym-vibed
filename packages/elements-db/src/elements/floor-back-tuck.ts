import type { Element } from "../types"
import { STAND, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const floorBackTuck: Element = {
  id: "floor-back-tuck",
  name: "Standing Back Tuck",
  figCode: "I.11",
  difficulty: "A",
  apparatus: "floor",
  description: "Standing back salto tucked",
  phases: [
    {
      name: "preparation",
      pose: symmetricPose({ shoulder: Math.PI * 0.7, elbow: 0, hip: -0.4, knee: 0.4, stiffness: 300, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "takeoff",
      pose: symmetricPose({ shoulder: Math.PI * 0.9, elbow: 0, hip: 0.1, knee: 0, stiffness: 500, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "tuck",
      pose: symmetricPose({ shoulder: 0.3, elbow: -1.5, hip: -2.2, knee: 2.2, stiffness: 500, damping: 40 }),
      support: FLIGHT,
      transition: { type: "body-angle", threshold: -Math.PI * 0.7, direction: "ccw" },
    },
    {
      name: "open",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: -0.2, knee: 0.1, stiffness: 400, damping: 80 }),
      support: FLIGHT,
      transition: { type: "height", threshold: 0.6, comparison: "below" },
    },
    {
      name: "land",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 500, damping: 100 }),
      support: STAND,
      transition: { type: "duration", ms: 800 },
    },
  ],
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
