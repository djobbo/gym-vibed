import type { Element } from "../types"
import { SUPPORT_BOTH, ANY_ANGLE } from "../types"
import { symmetricPose, jt } from "../helpers"

export const pommelCircle: Element = {
  id: "pommel-circle",
  name: "Circle",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "pommel-horse",
  description: "Full circle on both pommels",
  phases: [
    {
      name: "right-support",
      pose: {
        ...symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.2, hip: -0.8, knee: 0, stiffness: 300, damping: 50 }),
        "hip-L": jt(-1.2, 300, 50),
        "hip-R": jt(-0.3, 300, 50),
      },
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 350 },
    },
    {
      name: "front-support",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.1, hip: -1.5, knee: 0, stiffness: 350, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 350 },
    },
    {
      name: "left-support",
      pose: {
        ...symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.2, hip: -0.8, knee: 0, stiffness: 300, damping: 50 }),
        "hip-L": jt(-0.3, 300, 50),
        "hip-R": jt(-1.2, 300, 50),
      },
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 350 },
    },
    {
      name: "back-support",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.1, hip: 0.2, knee: 0, stiffness: 350, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 350 },
    },
  ],
  entryCondition: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
}
