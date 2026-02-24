import type { Element } from "../types"
import { HANG_BOTH, ANY_ANGLE } from "../types"
import { symmetricPose } from "../helpers"

export const ringsHang: Element = {
  id: "rings-hang",
  name: "Hang",
  figCode: "-",
  difficulty: "A",
  apparatus: "still-rings",
  description: "Static hang on the rings",
  phases: [
    {
      name: "hang",
      pose: symmetricPose({ shoulder: Math.PI, elbow: 0, hip: 0, knee: 0, neck: 0, stiffness: 100, damping: 40 }),
      support: HANG_BOTH,
      transition: { type: "duration", ms: 2000 },
    },
  ],
  entryCondition: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: HANG_BOTH, barAngleRange: ANY_ANGLE },
}
