import type { Element } from "../types"
import { HANG_BOTH, SUPPORT_BOTH, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const ubKip: Element = {
  id: "ub-kip",
  name: "Kip",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "uneven-bars",
  description: "Glide kip to front support on the low bar",
  phases: [
    {
      name: "hang",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 150, damping: 40 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "glide",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -0.3, knee: 0, stiffness: 250, damping: 50 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "pike-pull",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -2.5, knee: 0, stiffness: 450, damping: 40 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "hip-to-bar",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: -0.2, hip: -1.0, knee: 0, stiffness: 400, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "front-support",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.1, hip: -0.3, knee: 0, stiffness: 300, damping: 60 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 500 },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
}
