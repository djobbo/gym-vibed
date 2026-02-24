import { forwardRef } from "react"
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier"

const BAR_RADIUS = 0.02
const BAR_LENGTH = 2.4
const LOW_BAR_HEIGHT = 1.7
const HIGH_BAR_HEIGHT = 2.5
const POST_RADIUS = 0.04
const POST_SPACING = BAR_LENGTH / 2 + 0.1

const BAR_GROUPS = interactionGroups([0], [0, 1])

export const UnevenBars = forwardRef<RapierRigidBody>(function UnevenBars(_, ref) {
  return (
    <group>
      {/* High bar (primary — gymnast attaches here) */}
      <RigidBody ref={ref} type="fixed" position={[0, HIGH_BAR_HEIGHT, 0]} collisionGroups={BAR_GROUPS}>
        <mesh>
          <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
        </mesh>
      </RigidBody>

      {/* Low bar */}
      <RigidBody type="fixed" position={[0, LOW_BAR_HEIGHT, -0.6]} collisionGroups={BAR_GROUPS}>
        <mesh>
          <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
        </mesh>
      </RigidBody>

      {/* Posts — high bar side */}
      {[-1, 1].map((side) => (
        <mesh key={`high-${side}`} position={[side * POST_SPACING, HIGH_BAR_HEIGHT / 2, 0]}>
          <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, HIGH_BAR_HEIGHT, 8]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Posts — low bar side */}
      {[-1, 1].map((side) => (
        <mesh key={`low-${side}`} position={[side * POST_SPACING, LOW_BAR_HEIGHT / 2, -0.6]}>
          <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, LOW_BAR_HEIGHT, 8]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Support cables */}
      {[-1, 1].map((side) => (
        <mesh key={`cable-${side}`} position={[side * POST_SPACING, HIGH_BAR_HEIGHT * 0.75, 0]}>
          <cylinderGeometry args={[0.005, 0.005, HIGH_BAR_HEIGHT * 0.6, 4]} />
          <meshStandardMaterial color="#999" />
        </mesh>
      ))}
    </group>
  )
})
