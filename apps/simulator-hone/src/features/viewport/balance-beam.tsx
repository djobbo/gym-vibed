import { forwardRef } from "react"
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier"

const BEAM_HEIGHT = 1.25
const BEAM_LENGTH = 5.0
const BEAM_WIDTH = 0.1
const BEAM_DEPTH = 0.16
const LEG_RADIUS = 0.03

const GROUPS = interactionGroups([0], [0, 1])

export const BalanceBeam = forwardRef<RapierRigidBody>(function BalanceBeam(_, ref) {
  return (
    <group>
      {/* Beam surface */}
      <RigidBody ref={ref} type="fixed" position={[0, BEAM_HEIGHT, 0]} collisionGroups={GROUPS}>
        <mesh>
          <boxGeometry args={[BEAM_WIDTH, BEAM_DEPTH, BEAM_LENGTH]} />
          <meshStandardMaterial color="#c4a882" roughness={0.5} />
        </mesh>
      </RigidBody>

      {/* Suede/leather covering (visual) */}
      <mesh position={[0, BEAM_HEIGHT + BEAM_DEPTH / 2 + 0.005, 0]}>
        <boxGeometry args={[BEAM_WIDTH + 0.01, 0.01, BEAM_LENGTH]} />
        <meshStandardMaterial color="#d4b896" roughness={0.8} />
      </mesh>

      {/* Support legs */}
      {[-1, 1].map((end) => (
        <group key={`support-${end}`}>
          {/* Main vertical post */}
          <mesh position={[0, BEAM_HEIGHT / 2, end * BEAM_LENGTH * 0.4]}>
            <cylinderGeometry args={[LEG_RADIUS, LEG_RADIUS, BEAM_HEIGHT, 8]} />
            <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Base plate */}
          <mesh position={[0, 0.02, end * BEAM_LENGTH * 0.4]}>
            <boxGeometry args={[0.4, 0.04, 0.3]} />
            <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Landing mat at one end */}
      <mesh position={[0, 0.06, BEAM_LENGTH / 2 + 1]}>
        <boxGeometry args={[3, 0.12, 2]} />
        <meshStandardMaterial color="#2244aa" roughness={0.8} />
      </mesh>
    </group>
  )
})
