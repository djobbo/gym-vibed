import type { Element } from "../types"
import { HANG_BOTH } from "../types"
import { symmetricPose } from "../helpers"

export const ubGiant: Element = {
  id: "ub-giant",
  name: "Giant Swing",
  figCode: "II.1",
  difficulty: "A",
  apparatus: "uneven-bars",
  description: "Full backward giant swing on the high bar",
  phases: [
    {
      name: "descend-hollow",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -0.2, knee: 0, stiffness: 300, damping: 60 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: -Math.PI * 0.4, direction: "ccw" },
    },
    {
      name: "tap",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: -0.5, knee: 0, stiffness: 350, damping: 50 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: -Math.PI * 0.55, direction: "ccw" },
    },
    {
      name: "open",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0.3, knee: 0, stiffness: 400, damping: 60 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: Math.PI * 0.5, direction: "cw" },
    },
    {
      name: "rise",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 300, damping: 60 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: Math.PI * 0.85, direction: "cw" },
    },
    {
      name: "handstand",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 250, damping: 70 }),
      support: HANG_BOTH,
      transition: { type: "bar-angle", threshold: Math.PI * 0.15, direction: "ccw" },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: [Math.PI * 0.7, Math.PI] },
  exitState: { support: HANG_BOTH, barAngleRange: [Math.PI * 0.7, Math.PI] },
}
