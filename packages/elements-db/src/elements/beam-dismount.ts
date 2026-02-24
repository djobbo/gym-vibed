import type { Element } from "../types"
import { STAND, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const beamDismount: Element = {
  id: "beam-dismount",
  name: "Tuck Jump Dismount",
  figCode: "V.1",
  difficulty: "A",
  apparatus: "balance-beam",
  description: "Round-off tuck back salto dismount off the end of the beam",
  phases: [
    {
      name: "preparation",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 300, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "takeoff",
      pose: symmetricPose({ shoulder: Math.PI * 0.9, elbow: 0, hip: 0, knee: 0, stiffness: 500, damping: 40 }),
      support: STAND,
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
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
