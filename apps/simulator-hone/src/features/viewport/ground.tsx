import { RigidBody, interactionGroups } from "@react-three/rapier";

const GROUND_GROUPS = interactionGroups([0], [0, 1]);

export function Ground() {
  return (
    <RigidBody type="fixed" position={[0, -0.05, 0]} collisionGroups={GROUND_GROUPS}>
      <mesh receiveShadow>
        <boxGeometry args={[20, 0.1, 20]} />
        <meshStandardMaterial color="#1a2a1a" />
      </mesh>
      <mesh receiveShadow position={[0, 0.06, 2]}>
        <boxGeometry args={[3, 0.02, 4]} />
        <meshStandardMaterial color="#2244aa" />
      </mesh>
    </RigidBody>
  );
}
