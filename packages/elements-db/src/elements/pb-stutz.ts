import type { Element } from "../types"
import { SUPPORT_BOTH, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const pbStutz: Element = {
  id: "pb-stutz",
  name: "Stutz",
  figCode: "II.1",
  difficulty: "B",
  apparatus: "parallel-bars",
  description: "Back swing to half turn in handstand (Stutz)",
  phases: [
    {
      name: "back-swing",
      pose: symmetricPose({ shoulder: Math.PI * 0.6, elbow: 0, hip: -0.6, knee: 0, stiffness: 350, damping: 50 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "push",
      pose: symmetricPose({ shoulder: Math.PI * 0.9, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 40 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 300 },
    },
    {
      name: "release-turn",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 300, damping: 50 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "catch",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: -0.1, hip: 0, knee: 0, stiffness: 350, damping: 60 }),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 400 },
    },
  ],
  entryCondition: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
}
