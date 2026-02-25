const BAR_RADIUS = 0.02
const BAR_LENGTH = 2.4
const BAR_HEIGHT = 2.8

const POST_RADIUS = 0.04
const POST_HEIGHT = BAR_HEIGHT
const POST_SPACING = BAR_LENGTH / 2 + 0.1

export function HighBar() {
  return (
    <group>
      <mesh position={[0, BAR_HEIGHT, 0]}>
        <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh position={[-POST_SPACING, POST_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, POST_HEIGHT, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>

      <mesh position={[POST_SPACING, POST_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, POST_HEIGHT, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * POST_SPACING, BAR_HEIGHT * 0.75, 0]}>
          <cylinderGeometry args={[0.005, 0.005, BAR_HEIGHT * 0.6, 4]} />
          <meshStandardMaterial color="#999" />
        </mesh>
      ))}
    </group>
  )
}
