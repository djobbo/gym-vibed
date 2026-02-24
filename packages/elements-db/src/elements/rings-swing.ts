import type { Element } from "../types"
import { HANG_BOTH, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const ringsSwing: Element = {
  id: "rings-swing",
  name: "Swing",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "still-rings",
  description: "Forward-backward swing on the rings",
  phases: [
    {
      name: "forward-hollow",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -0.3, knee: 0, stiffness: 250, damping: 50 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 800 },
    },
    {
      name: "backward-arch",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0.3, knee: 0, stiffness: 250, damping: 50 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 800 },
    },
    {
      name: "return",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 200, damping: 60 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 600 },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
}
