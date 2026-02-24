import type { Element } from "../types"
import { SUPPORT_BOTH, FLIGHT, STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const pommelDismount: Element = {
  id: "pommel-dismount",
  name: "Circle-off Dismount",
  figCode: "V.1",
  difficulty: "A",
  apparatus: "pommel-horse",
  description: "Circle to handstand quarter turn off the end",
  phases: [
    {
      name: "circle-up",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: -0.1, hip: -1.2, knee: 0, stiffness: 400, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "push-off",
      pose: symmetricPose({ shoulder: Math.PI * 0.8, elbow: 0, hip: -0.3, knee: 0, stiffness: 400, damping: 50 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 400 },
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
