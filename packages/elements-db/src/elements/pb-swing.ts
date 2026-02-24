import type { Element } from "../types"
import { SUPPORT_BOTH, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const pbSwing: Element = {
  id: "pb-swing",
  name: "Swing",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "parallel-bars",
  description: "Basic forward-backward swing in support",
  phases: [
    {
      name: "forward-swing",
      pose: symmetricPose({ shoulder: Math.PI * 0.4, elbow: -0.1, hip: 0.8, knee: 0, stiffness: 300, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "backward-swing",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: -0.1, hip: -0.8, knee: 0, stiffness: 300, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "return",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.1, hip: 0, knee: 0, stiffness: 250, damping: 60 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 400 },
    },
  ],
  entryCondition: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
}
