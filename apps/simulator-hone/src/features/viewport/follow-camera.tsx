import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { GymnastHandle } from "@gym/gymnast-body";

interface FollowCameraProps {
  gymnastRef: React.RefObject<GymnastHandle | null>;
  enabled: boolean;
  distance?: number;
}

const _target = new THREE.Vector3();
const _pos = new THREE.Vector3();

export function FollowCamera({
  gymnastRef,
  enabled,
  distance = 5,
}: FollowCameraProps) {
  const { camera } = useThree();
  const smoothTarget = useRef(new THREE.Vector3(0, 2, 0));

  useFrame(() => {
    if (!enabled) return;
    const gymnast = gymnastRef.current;
    if (!gymnast) return;

    const [cx, cy, cz] = gymnast.getCenterOfMass();
    _target.set(cx, cy, cz);

    smoothTarget.current.lerp(_target, 0.05);

    _pos.set(
      smoothTarget.current.x,
      smoothTarget.current.y,
      smoothTarget.current.z + distance,
    );
    camera.position.lerp(_pos, 0.05);
    camera.lookAt(smoothTarget.current);
  });

  return null;
}
