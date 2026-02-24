import { forwardRef } from "react"
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier"

const TABLE_HEIGHT = 1.35
const TABLE_LENGTH = 1.2
const TABLE_WIDTH = 0.95
const BOARD_DISTANCE = 1.5
const BOARD_HEIGHT = 0.2
const LEG_RADIUS = 0.03

const GROUPS = interactionGroups([0], [0, 1])

export const VaultTable = forwardRef<RapierRigidBody>(function VaultTable(_, ref) {
  return (
    <group>
      {/* Vault table surface */}
      <RigidBody ref={ref} type="fixed" position={[0, TABLE_HEIGHT, 0]} collisionGroups={GROUPS}>
        <mesh>
          <boxGeometry args={[TABLE_WIDTH, 0.08, TABLE_LENGTH]} />
          <meshStandardMaterial color="#c4a882" roughness={0.5} />
        </mesh>
      </RigidBody>

      {/* Padded top (visual) */}
      <mesh position={[0, TABLE_HEIGHT + 0.03, 0]}>
        <boxGeometry args={[TABLE_WIDTH - 0.02, 0.04, TABLE_LENGTH - 0.02]} />
        <meshStandardMaterial color="#e8dcc8" roughness={0.7} />
      </mesh>

      {/* Legs */}
      {[-1, 1].map((endZ) =>
        [-1, 1].map((sideX) => (
          <mesh
            key={`leg-${endZ}-${sideX}`}
            position={[sideX * TABLE_WIDTH * 0.35, TABLE_HEIGHT / 2, endZ * TABLE_LENGTH * 0.35]}
          >
            <cylinderGeometry args={[LEG_RADIUS, LEG_RADIUS, TABLE_HEIGHT, 8]} />
            <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
          </mesh>
        ))
      )}

      {/* Springboard */}
      <RigidBody type="fixed" position={[0, BOARD_HEIGHT / 2, -BOARD_DISTANCE]} collisionGroups={GROUPS}>
        <mesh>
          <boxGeometry args={[0.6, BOARD_HEIGHT, 0.5]} />
          <meshStandardMaterial color="#2244aa" roughness={0.6} />
        </mesh>
      </RigidBody>

      {/* Runway markings (visual) */}
      <mesh position={[0, 0.005, -BOARD_DISTANCE - 3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 5]} />
        <meshStandardMaterial color="#334" />
      </mesh>
    </group>
  )
})
