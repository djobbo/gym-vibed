import { useRef, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { Physics, type RapierRigidBody } from "@react-three/rapier";
import { Gymnast, type GymnastHandle } from "@gym/gymnast-body";
import { HighBar } from "./high-bar";
import { Ground } from "./ground";
import { FollowCamera } from "./follow-camera";

function SceneContent({
  gymnastRef,
  driverSlot,
  followCamera,
}: {
  gymnastRef: React.RefObject<GymnastHandle | null>;
  driverSlot?: ReactNode;
  followCamera: boolean;
}) {
  const barRef = useRef<RapierRigidBody>(null);

  return (
    <>
      <Physics
        gravity={[0, -9.81, 0]}
        timeStep={1 / 120}
      >
        <HighBar ref={barRef} />
        <Ground />
        <Gymnast ref={gymnastRef} barRef={barRef} />
        {driverSlot}
      </Physics>
      <FollowCamera gymnastRef={gymnastRef} enabled={followCamera} />
    </>
  );
}

export function Scene({
  gymnastRef,
  driverSlot,
  followCamera = false,
}: {
  gymnastRef: React.RefObject<GymnastHandle | null>;
  driverSlot?: ReactNode;
  followCamera?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 50, near: 0.1, far: 100 }}
      gl={{
        powerPreference: "high-performance",
        antialias: true,
      }}
      onCreated={({ gl }) => {
        gl.getContext().canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }}
    >
      <color attach="background" args={["#111"]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.0} />
      <pointLight position={[-3, 4, -2]} intensity={0.3} />

      <SceneContent
        gymnastRef={gymnastRef}
        driverSlot={driverSlot}
        followCamera={followCamera}
      />

      <Grid
        position={[0, 0.01, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#1a1a2e"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#2a2a4e"
        fadeDistance={15}
        infiniteGrid
      />

      {!followCamera && (
        <OrbitControls
          target={[0, 2, 0]}
          maxPolarAngle={Math.PI * 0.85}
          minDistance={2}
          maxDistance={15}
        />
      )}
    </Canvas>
  );
}
