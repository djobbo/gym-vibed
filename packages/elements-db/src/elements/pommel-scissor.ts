import type { Element } from "../types"
import { SUPPORT_BOTH, ANY_ANGLE } from "../types"
import { jt } from "../helpers"
import type { PoseMap } from "../types"

function scissorPose(hipL: number, hipR: number, stiffness = 300, damping = 50): PoseMap {
  return {
    "neck": jt(0, stiffness * 0.5, damping),
    "shoulder-L": jt(Math.PI * 0.5, stiffness, damping),
    "shoulder-R": jt(Math.PI * 0.5, stiffness, damping),
    "elbow-L": jt(-0.2, stiffness, damping),
    "elbow-R": jt(-0.2, stiffness, damping),
    "hip-L": jt(hipL, stiffness, damping),
    "hip-R": jt(hipR, stiffness, damping),
    "knee-L": jt(0, stiffness, damping),
    "knee-R": jt(0, stiffness, damping),
  }
}

export const pommelScissor: Element = {
  id: "pommel-scissor",
  name: "Scissor",
  figCode: "II.1",
  difficulty: "B",
  apparatus: "pommel-horse",
  description: "Leg scissors over the horse",
  phases: [
    {
      name: "split-forward",
      pose: scissorPose(-1.2, 0.6, 350, 50),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "close",
      pose: scissorPose(-0.5, -0.5, 300, 60),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 250 },
    },
    {
      name: "split-backward",
      pose: scissorPose(0.6, -1.2, 350, 50),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 400 },
    },
    {
      name: "close-return",
      pose: scissorPose(-0.5, -0.5, 300, 60),
      support: SUPPORT_BOTH,
      transition: { type: "duration", ms: 250 },
    },
  ],
  entryCondition: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
  exitState: { support: SUPPORT_BOTH, barAngleRange: ANY_ANGLE },
}
