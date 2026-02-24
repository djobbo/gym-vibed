import type { Element } from "../types"
import { HANG_BOTH, HANG_NONE, FLIGHT, STAND } from "../types"
import { symmetricPose } from "../helpers"

export const basicDismount: Element = {
  id: "basic-dismount",
  name: "Flyaway (Tucked)",
  figCode: "III.1",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Release at handstand, tucked backflip to landing",
  phases: [
    {
      name: "pre-release",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 300, damping: 60 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: Math.PI * 0.75, direction: "cw" },
    },
    {
      name: "release",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: 0, knee: 0, stiffness: 200, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "tuck",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: -1.5, hip: -2.2, knee: 2.2, stiffness: 500, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "open",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 80 }),
      support: FLIGHT,
      transition: { type: "height", threshold: 0.5, comparison: "below" },
    },
    {
      name: "land",
      pose: symmetricPose({ shoulder: Math.PI * 0.4, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 500, damping: 100 }),
      support: STAND,
      transition: { type: "duration", ms: 1000 },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: [Math.PI * 0.5, Math.PI] },
  exitState: { support: STAND, barAngleRange: [0, 0] },
}
