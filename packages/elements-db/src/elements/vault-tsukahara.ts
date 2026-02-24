import type { Element } from "../types"
import { STAND, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const vaultTsukahara: Element = {
  id: "vault-tsukahara",
  name: "Tsukahara",
  figCode: "3.0",
  difficulty: "C",
  apparatus: "vault",
  description: "Round-off entry, back salto off the table",
  phases: [
    {
      name: "approach",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: -0.3, hip: -0.2, knee: 0.2, stiffness: 200, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 500 },
    },
    {
      name: "roundoff",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 350 },
    },
    {
      name: "board-contact",
      pose: symmetricPose({ shoulder: Math.PI * 0.8, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 500, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 150 },
    },
    {
      name: "backward-entry",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 50 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 250 },
    },
    {
      name: "table-push",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 500, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "back-salto",
      pose: symmetricPose({ shoulder: 0.3, elbow: -1.5, hip: -2.0, knee: 2.0, stiffness: 500, damping: 40 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 500 },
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
