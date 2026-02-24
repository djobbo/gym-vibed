import type { Element } from "../types"
import { HANG_BOTH } from "../types"
import { symmetricPose } from "../helpers"

export const hang: Element = {
  id: "hang",
  name: "Hang",
  figCode: "-",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Static hang below the bar with body extended",
  phases: [
    {
      name: "hang",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        neck: 0,
        stiffness: 100,
        damping: 40,
      }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 2000 },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: [-0.3, 0.3] },
  exitState: { support: HANG_BOTH, barAngleRange: [-0.3, 0.3] },
}
