const HORSE_HEIGHT = 1.05
const HORSE_LENGTH = 1.6
const HORSE_WIDTH = 0.35
const POMMEL_HEIGHT = 0.12
const POMMEL_SEPARATION = 0.4
const LEG_RADIUS = 0.03

export function PommelHorse() {
  return (
    <group>
      <mesh position={[0, HORSE_HEIGHT, 0]}>
        <boxGeometry args={[HORSE_WIDTH, 0.1, HORSE_LENGTH]} />
        <meshStandardMaterial color="#c4a882" roughness={0.6} />
      </mesh>

      <mesh position={[0, HORSE_HEIGHT + 0.02, 0]} scale={[HORSE_WIDTH * 0.8, 0.06, HORSE_LENGTH * 0.98]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#c4a882" roughness={0.7} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={`pommel-${side}`} position={[0, HORSE_HEIGHT + POMMEL_HEIGHT / 2 + 0.05, side * POMMEL_SEPARATION / 2]}>
          <cylinderGeometry args={[0.03, 0.03, POMMEL_HEIGHT, 12]} />
          <meshStandardMaterial color="#d4a574" metalness={0.2} roughness={0.4} />
        </mesh>
      ))}

      {[-1, 1].map((endZ) =>
        [-1, 1].map((sideX) => (
          <mesh
            key={`leg-${endZ}-${sideX}`}
            position={[sideX * HORSE_WIDTH * 0.3, HORSE_HEIGHT / 2, endZ * HORSE_LENGTH * 0.4]}
          >
            <cylinderGeometry args={[LEG_RADIUS, LEG_RADIUS, HORSE_HEIGHT, 8]} />
            <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
          </mesh>
        ))
      )}
    </group>
  )
}
