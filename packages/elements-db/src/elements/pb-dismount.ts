import type { Element } from "../types"
import { SUPPORT_BOTH, FLIGHT, STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const pbDismount: Element = {
  id: "pb-dismount",
  name: "Back Tuck Dismount",
  figCode: "V.1",
  difficulty: "A",
  apparatus: "parallel-bars",
  description: "Back swing to tucked backflip dismount off the side",
  phases: [
    {
      name: "back-swing",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: 0, hip: -0.5, knee: 0, stiffness: 350, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "release",
      pose: symmetricPose({ shoulder: Math.PI * 0.7, elbow: 0, hip: 0, knee: 0, stiffness: 300, damping: 40 }),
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
  entryCondition: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
