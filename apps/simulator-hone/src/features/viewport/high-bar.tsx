import { forwardRef } from "react";
import { RigidBody, interactionGroups, type RapierRigidBody } from "@react-three/rapier";

const BAR_RADIUS = 0.02;
const BAR_LENGTH = 2.4;
const BAR_HEIGHT = 2.8;

const POST_RADIUS = 0.04;
const POST_HEIGHT = BAR_HEIGHT;
const POST_SPACING = BAR_LENGTH / 2 + 0.1;

const BAR_GROUPS = interactionGroups([0], [0, 1]);

export const HighBar = forwardRef<RapierRigidBody>(function HighBar(_, ref) {
  return (
    <group>
      <RigidBody ref={ref} type="fixed" position={[0, BAR_HEIGHT, 0]} collisionGroups={BAR_GROUPS}>
        <mesh>
          <cylinderGeometry args={[BAR_RADIUS, BAR_RADIUS, BAR_LENGTH, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.2} />
        </mesh>
      </RigidBody>

      {/* Left post (visual only, no collider needed) */}
      <mesh position={[-POST_SPACING, POST_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, POST_HEIGHT, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Right post */}
      <mesh position={[POST_SPACING, POST_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[POST_RADIUS, POST_RADIUS, POST_HEIGHT, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Support cables */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * POST_SPACING, BAR_HEIGHT * 0.75, 0]}>
          <cylinderGeometry args={[0.005, 0.005, BAR_HEIGHT * 0.6, 4]} />
          <meshStandardMaterial color="#999" />
        </mesh>
      ))}
    </group>
  );
});
