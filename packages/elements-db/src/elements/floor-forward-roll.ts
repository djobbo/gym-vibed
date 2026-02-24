import type { Element } from "../types"
import { STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const floorForwardRoll: Element = {
  id: "floor-forward-roll",
  name: "Forward Roll",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "floor",
  description: "Forward roll to standing",
  phases: [
    {
      name: "crouch",
      pose: symmetricPose({ shoulder: 0.3, elbow: 0, hip: -2.0, knee: 2.2, stiffness: 300, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "tuck-roll",
      pose: symmetricPose({ shoulder: 0.5, elbow: -1.0, hip: -2.5, knee: 2.4, neck: -0.3, stiffness: 400, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "extend",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: -0.5, knee: 0.5, stiffness: 300, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "stand-up",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: 0, knee: 0, stiffness: 250, damping: 70 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
  ],
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
