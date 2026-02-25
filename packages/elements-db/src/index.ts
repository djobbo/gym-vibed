export {
  Element,
  Keyframe,
  JointName,
  GripState,
  Difficulty,
  Apparatus,
  BarAngleRange,
  EntryCondition,
  ExitState,
  SupportConfig,
  SupportHang,
  SupportAbove,
  SupportStand,
  SupportFlight,
  InterpolationMode,
  gripFromSupport,
  apparatusNeedsBar,
  HANG_BOTH,
  HANG_NONE,
  SUPPORT_BOTH,
  STAND,
  FLIGHT,
  ANY_ANGLE,
  MAG_APPARATUS,
  WAG_APPARATUS,
  ALL_APPARATUS,
  APPARATUS_LABELS,
} from "./types"
export type {
  Element as ElementType,
  Keyframe as KeyframeType,
  JointAngles,
  JointAngles as JointAnglesType,
  GripState as GripStateType,
  Difficulty as DifficultyType,
  JointName as JointNameType,
  Apparatus as ApparatusType,
  SupportConfig as SupportConfigType,
  InterpolationMode as InterpolationModeType,
} from "./types"

export { getAllElements, getElementById, getElementsByApparatus, registerElement } from "./registry"
export { symmetricJoints, hangBoth, supportBoth, stand, flight } from "./helpers"
export { encodeElement, decodeElement } from "./serialization"

export { ElementsDb, ElementsDbLive } from "./service"
