import type { Element } from "../types"
import { STAND, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const floorStanding: Element = {
  id: "floor-standing",
  name: "Standing Pose",
  figCode: "-",
  difficulty: "A",
  apparatus: "floor",
  description: "Static standing position with arms raised",
  phases: [
    {
      name: "stand",
      pose: symmetricPose({ shoulder: Math.PI * 0.8, elbow: 0, hip: 0, knee: 0, neck: 0, stiffness: 200, damping: 60 }),
      support: STAND,
      transition: { type: "duration", ms: 2000 },
    },
  ],
  entryCondition: { support: STAND, barAngleRange: ANY_ANGLE },
  exitState: { support: STAND, barAngleRange: ANY_ANGLE },
}
