const BAR_RADIUS = 0.025
const BAR_LENGTH = 3.5
const BAR_HEIGHT = 1.95
const BAR_SEPARATION = 0.42
const POST_RADIUS = 0.04

export function ParallelBars() {
  return (
    <group>
      <mesh position={[-BAR_SEPARATION / 2, BAR_HEIGHT, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
        <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.5} />
      </mesh>

      <mesh position={[BAR_SEPARATION / 2, BAR_HEIGHT, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
        <meshStandardMaterial color="#d4a574" metalness={0.3} roughness={0.5} />
      </mesh>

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
}
