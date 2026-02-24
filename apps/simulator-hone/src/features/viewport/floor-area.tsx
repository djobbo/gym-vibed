import { RigidBody, interactionGroups } from "@react-three/rapier"

const FLOOR_SIZE = 12
const GROUPS = interactionGroups([0], [0, 1])

export function FloorArea() {
  return (
    <group>
      {/* Spring floor surface */}
      <RigidBody type="fixed" position={[0, -0.01, 0]} collisionGroups={GROUPS}>
        <mesh>
          <boxGeometry args={[FLOOR_SIZE, 0.02, FLOOR_SIZE]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.8} />
        </mesh>
      </RigidBody>

      {/* Floor boundary lines */}
      {[-1, 1].map((sideX) => (
        <mesh key={`line-x-${sideX}`} position={[sideX * FLOOR_SIZE / 2, 0.005, 0]}>
          <boxGeometry args={[0.05, 0.01, FLOOR_SIZE]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      ))}
      {[-1, 1].map((sideZ) => (
        <mesh key={`line-z-${sideZ}`} position={[0, 0.005, sideZ * FLOOR_SIZE / 2]}>
          <boxGeometry args={[FLOOR_SIZE, 0.01, 0.05]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      ))}

      {/* Corner marks */}
      {[-1, 1].map((cx) =>
        [-1, 1].map((cz) => (
          <mesh key={`corner-${cx}-${cz}`} position={[cx * FLOOR_SIZE / 2, 0.006, cz * FLOOR_SIZE / 2]}>
            <boxGeometry args={[0.3, 0.01, 0.3]} />
            <meshStandardMaterial color="#cc3333" />
          </mesh>
        ))
      )}

      {/* Diagonal line */}
      <mesh position={[0, 0.005, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.02, 0.01, FLOOR_SIZE * Math.SQRT2]} />
        <meshStandardMaterial color="#666" opacity={0.3} transparent />
      </mesh>
    </group>
  )
}
