import { forwardRef } from "react"
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier"

const RING_HEIGHT = 2.8
const CABLE_TOP = 5.5
const RING_SEPARATION = 0.5
const RING_RADIUS = 0.09
const RING_TUBE = 0.015
const CABLE_RADIUS = 0.005

const BAR_GROUPS = interactionGroups([0], [0, 1])

export const StillRings = forwardRef<RapierRigidBody>(function StillRings(_, ref) {
  const cableLength = CABLE_TOP - RING_HEIGHT

  return (
    <group>
      {/* Crossbeam at top (visual) */}
      <mesh position={[0, CABLE_TOP, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Support frame posts (visual) */}
      {[-1, 1].map((side) => (
        <mesh key={`post-${side}`} position={[side * 0.6, CABLE_TOP / 2, 0]}>
          <cylinderGeometry args={[0.05, 0.05, CABLE_TOP, 8]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Cables (visual) */}
      {[-1, 1].map((side) => (
        <mesh key={`cable-${side}`} position={[side * RING_SEPARATION / 2, RING_HEIGHT + cableLength / 2, 0]}>
          <cylinderGeometry args={[CABLE_RADIUS, CABLE_RADIUS, cableLength, 4]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      ))}

      {/* Ring grip bar (invisible collider for gymnast attachment, spans between rings) */}
      <RigidBody ref={ref} type="fixed" position={[0, RING_HEIGHT, 0]} collisionGroups={BAR_GROUPS}>
        <mesh visible={false}>
          <cylinderGeometry args={[0.02, 0.02, RING_SEPARATION + 0.1, 8]} />
        </mesh>
      </RigidBody>

      {/* Ring toruses (visual only) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`ring-${side}`}
          position={[side * RING_SEPARATION / 2, RING_HEIGHT, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[RING_RADIUS, RING_TUBE, 16, 32]} />
          <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
})
