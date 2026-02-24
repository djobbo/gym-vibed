import type { Element } from "../types"
import { STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const beamBackWalkover: Element = {
  id: "beam-back-walkover",
  name: "Back Walkover",
  figCode: "II.1",
  difficulty: "B",
  apparatus: "balance-beam",
  description: "Backward walkover through handstand on the beam",
  phases: [
    {
      name: "lean-back",
      pose: symmetricPose({ shoulder: Math.PI * 0.9, elbow: 0, hip: 0.2, knee: 0, stiffness: 250, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "bridge",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0.8, knee: 0.3, stiffness: 350, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "handstand-pass",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "step-down",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: -0.3, knee: 0, stiffness: 300, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "stand",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: 0, knee: 0, stiffness: 250, damping: 70 }),
      support: STAND,
      transition: { type: "duration", ms: 400 },
    },
  ],
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
