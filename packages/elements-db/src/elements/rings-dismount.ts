import type { Element } from "../types"
import { HANG_BOTH, FLIGHT, STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const ringsDismount: Element = {
  id: "rings-dismount",
  name: "Flyaway Dismount",
  figCode: "IV.1",
  difficulty: "A",
  apparatus: "still-rings",
  description: "Swing forward to tucked backflip dismount",
  phases: [
    {
      name: "swing-build",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -0.4, knee: 0, stiffness: 300, damping: 50 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 800 },
    },
    {
      name: "release",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: 0, hip: 0, knee: 0, stiffness: 250, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "tuck",
      pose: symmetricPose({ shoulder: 0.3, elbow: -1.5, hip: -2.2, knee: 2.2, stiffness: 500, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "open",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 80 }),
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
  entryCondition: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
