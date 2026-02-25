/// <reference types="@react-three/fiber" />
import { useRef, useCallback, forwardRef, useImperativeHandle } from "react"
import { SEGMENTS, getHangingPositions, getStandingPositions } from "./skeleton"
import { solveFK } from "./fk"
import type { InterpolatedPose } from "./fk"
import type { GripState } from "./types"

interface SegmentMeshProps {
  size: readonly [number, number, number]
  color: string
}

function SegmentMesh({ size, color }: SegmentMeshProps) {
  return (
    <mesh>
      <boxGeometry args={[size[0] * 2, size[1] * 2, size[2] * 2]} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  )
}

export interface GymnastHandle {
  setPose: (pose: InterpolatedPose | null) => void
  setGrip: (grip: GripState) => void
  reset: () => void
}

export type GymnastMode = "hanging" | "standing"

interface GymnastProps {
  pose?: InterpolatedPose | null
  barHeight?: number
  mode?: GymnastMode
}

const DEFAULT_BAR_HEIGHT = 2.8

function defaultPose(mode: GymnastMode, barHeight: number): InterpolatedPose {
  const positions = mode === "hanging"
    ? getHangingPositions(barHeight)
    : getStandingPositions()
  const root = positions["torso-upper"] ?? [0, 0, 0]
  return {
    rootPosition: [root[0], root[1], root[2]],
    rootRotation: 0,
    joints: {},
    grip: mode === "hanging" ? "both" : "none",
  }
}

export const Gymnast = forwardRef<GymnastHandle, GymnastProps>(
  function Gymnast(
    { pose = null, barHeight = DEFAULT_BAR_HEIGHT, mode = "hanging" },
    ref,
  ) {
    const poseRef = useRef<InterpolatedPose | null>(null)
    const gripRef = useRef<GripState>(mode === "hanging" ? "both" : "none")

    const effectivePose = pose ?? poseRef.current ?? defaultPose(mode, barHeight)
    const transforms = solveFK(
      effectivePose.rootPosition,
      effectivePose.rootRotation,
      effectivePose.joints,
    )

    const setPose = useCallback((p: InterpolatedPose | null) => {
      poseRef.current = p
    }, [])

    const setGrip = useCallback((g: GripState) => {
      gripRef.current = g
    }, [])

    const reset = useCallback(() => {
      poseRef.current = null
      gripRef.current = mode === "hanging" ? "both" : "none"
    }, [mode])

    useImperativeHandle(
      ref,
      () => ({ setPose, setGrip, reset }),
      [setPose, setGrip, reset],
    )

    return (
      <group>
        {SEGMENTS.map((seg) => {
          const t = transforms[seg.name]
          const pos = t?.position ?? [0, 0, 0]
          const rotZ = t?.rotation ?? 0
          return (
            <group
              key={seg.name}
              position={[pos[0], pos[1], pos[2]]}
              rotation={[0, 0, rotZ]}
            >
              <SegmentMesh size={seg.size} color={seg.color} />
            </group>
          )
        })}
      </group>
    )
  },
)
