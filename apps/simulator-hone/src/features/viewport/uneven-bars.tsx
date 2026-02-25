const BAR_RADIUS = 0.02
const BAR_LENGTH = 2.4
const LOW_BAR_HEIGHT = 1.7
const HIGH_BAR_HEIGHT = 2.5
const POST_RADIUS = 0.04
const POST_SPACING = BAR_LENGTH / 2 + 0.1

export function UnevenBars() {
  return (
    <group>
      <mesh position={[0, HIGH_BAR_HEIGHT, 0]}>
        <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh position={[0, LOW_BAR_HEIGHT, -0.6]}>
        <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={`high-${side}`} position={[side * POST_SPACING, HIGH_BAR_HEIGHT / 2, 0]}>
          <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, HIGH_BAR_HEIGHT, 8]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <mesh key={`low-${side}`} position={[side * POST_SPACING, LOW_BAR_HEIGHT / 2, -0.6]}>
          <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, LOW_BAR_HEIGHT, 8]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <mesh key={`cable-${side}`} position={[side * POST_SPACING, HIGH_BAR_HEIGHT * 0.75, 0]}>
          <cylinderGeometry args={[0.005, 0.005, HIGH_BAR_HEIGHT * 0.6, 4]} />
          <meshStandardMaterial color="#999" />
        </mesh>
      ))}
    </group>
  )
}
