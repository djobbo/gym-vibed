import type { Element } from "../types"
import { STAND, FLIGHT, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const vaultHandspring: Element = {
  id: "vault-handspring",
  name: "Handspring Vault",
  figCode: "1.0",
  difficulty: "A",
  apparatus: "vault",
  description: "Forward handspring onto and off the vault table",
  phases: [
    {
      name: "approach",
      pose: symmetricPose({ shoulder: Math.PI * 0.3, elbow: -0.3, hip: -0.2, knee: 0.2, stiffness: 200, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "hurdle",
      pose: symmetricPose({ shoulder: Math.PI * 0.7, elbow: 0, hip: -0.3, knee: 0.3, stiffness: 350, damping: 50 }),
      support: STAND,
      transition: { type: "duration", ms: 300 },
    },
    {
      name: "board-contact",
      pose: symmetricPose({ shoulder: Math.PI * 0.9, elbow: 0, hip: -0.5, knee: 0.5, stiffness: 500, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 150 },
    },
    {
      name: "first-flight",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 400, damping: 50 }),
      support: FLIGHT,
      transition: { type: "duration", ms: 300 },
    },
    {
      name: "table-push",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, stiffness: 500, damping: 40 }),
      support: STAND,
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "second-flight",
      pose: symmetricPose({ shoulder: Math.PI * 0.5, elbow: 0, hip: 0, knee: 0, stiffness: 300, damping: 60 }),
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
