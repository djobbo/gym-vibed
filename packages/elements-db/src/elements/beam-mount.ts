import type { Element } from "../types"
import { STAND, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const beamMount: Element = {
  id: "beam-mount",
  name: "Jump Mount",
  figCode: "I.1",
  difficulty: "A",
  apparatus: "balance-beam",
  description: "Jump to straddle sit mount on the beam",
  phases: [
    {
      name: "preparation",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 250, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "jump",
      pose: symmetricPose({ shoulder: Math.PI * 0.8, elbow: 0, hip: -0.5, knee: 0, stiffness: 400, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 300 },
    },
    {
      name: "land-on-beam",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: -0.2, knee: 0.2, stiffness: 400, damping: 80 }),
      support: STAND,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "stand",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: 0, knee: 0, stiffness: 250, damping: 70 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
  ],
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
