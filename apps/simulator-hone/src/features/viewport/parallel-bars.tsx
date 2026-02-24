import { forwardRef } from "react"
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier"

const BAR_RADIUS = 0.025
const BAR_LENGTH = 3.5
const BAR_HEIGHT = 1.95
const BAR_SEPARATION = 0.42
const POST_RADIUS = 0.04

const BAR_GROUPS = interactionGroups([0], [0, 1])

export const ParallelBars = forwardRef<RapierRigidBody>(function ParallelBars(_, ref) {
  return (
    <group>
      {/* Left bar (primary — ref for gymnast attachment) */}
      <RigidBody
        ref={ref}
        type="fixed"
        position={[-BAR_SEPARATION / 2, BAR_HEIGHT, 0]}
        rotation={[0, 0, Math.PI / 2]}
        collisionGroups={BAR_GROUPS}
      >
        <mesh>
          <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
          <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.5} />
        </mesh>
      </RigidBody>

      {/* Right bar */}
      <RigidBody
        type="fixed"
        position={[BAR_SEPARATION / 2, BAR_HEIGHT, 0]}
        rotation={[0, 0, Math.PI / 2]}
        collisionGroups={BAR_GROUPS}
      >
        <mesh>
          <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
          <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.5} />
        </mesh>
      </RigidBody>

      {/* Posts (4 total — corners) */}
      {[-1, 1].map((end) =>
        [-1, 1].map((side) => (
          <mesh
            key={`${end}-${side}`}
            position={[side * BAR_SEPARATION / 2, BAR_HEIGHT / 2, end * BAR_LENGTH / 2]}
          >
            <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, BAR_HEIGHT, 8]} />
            <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
          </mesh>
        ))
      )}
    </group>
  )
})
