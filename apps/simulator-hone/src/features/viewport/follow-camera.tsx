import { useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

interface FollowCameraProps {
  target?: [number, number, number]
  enabled: boolean
  distance?: number
}

const _target = new THREE.Vector3()
const _pos = new THREE.Vector3()

export function FollowCamera({
  target,
  enabled,
  distance = 5,
}: FollowCameraProps) {
  const { camera } = useThree()
  const smoothTarget = useRef(new THREE.Vector3(0, 2, 0))

  useFrame(() => {
    if (!enabled || !target) return
    _target.set(target[0], target[1], target[2])
    smoothTarget.current.lerp(_target, 0.05)
    _pos.set(
      smoothTarget.current.x,
      smoothTarget.current.y,
      smoothTarget.current.z + distance,
    )
    camera.position.lerp(_pos, 0.05)
    camera.lookAt(smoothTarget.current)
  })

  return null
}
