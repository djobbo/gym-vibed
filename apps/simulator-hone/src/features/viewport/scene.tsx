import { useRef, type ReactNode } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Grid } from "@react-three/drei"
import { Physics, type RapierRigidBody } from "@react-three/rapier"
import { Gymnast, type GymnastHandle, type GymnastMode } from "@gym/gymnast-body"
import { apparatusNeedsBar, type Apparatus } from "@gym/elements-db"
import { HighBar } from "./high-bar"
import { UnevenBars } from "./uneven-bars"
import { ParallelBars } from "./parallel-bars"
import { StillRings } from "./still-rings"
import { PommelHorse } from "./pommel-horse"
import { VaultTable } from "./vault-table"
import { BalanceBeam } from "./balance-beam"
import { FloorArea } from "./floor-area"
import { Ground } from "./ground"
import { FollowCamera } from "./follow-camera"

function ApparatusModel({
  apparatus,
  barRef,
}: {
  apparatus: Apparatus
  barRef: React.RefObject<RapierRigidBody | null>
}) {
  switch (apparatus) {
    case "high-bar":
      return <HighBar ref={barRef} />
    case "uneven-bars":
      return <UnevenBars ref={barRef} />
    case "parallel-bars":
      return <ParallelBars ref={barRef} />
    case "still-rings":
      return <StillRings ref={barRef} />
    case "pommel-horse":
      return <PommelHorse ref={barRef} />
    case "vault":
      return <VaultTable ref={barRef} />
    case "balance-beam":
      return <BalanceBeam ref={barRef} />
    case "floor":
      return <FloorArea />
  }
}

const BAR_HEIGHTS: Partial<Record<Apparatus, number>> = {
  "high-bar": 2.8,
  "uneven-bars": 2.5,
  "still-rings": 2.8,
  "parallel-bars": 1.95,
}

function SceneContent({
  apparatus,
  gymnastRef,
  driverSlot,
  followCamera,
}: {
  apparatus: Apparatus
  gymnastRef: React.RefObject<GymnastHandle | null>
  driverSlot?: ReactNode
  followCamera: boolean
}) {
  const barRef = useRef<RapierRigidBody>(null)
  const needsBar = apparatusNeedsBar(apparatus)
  const mode: GymnastMode = needsBar ? "hanging" : "standing"
  const barHeight = BAR_HEIGHTS[apparatus] ?? 2.8

  return (
    <>
      <Physics gravity={[0, -9.81, 0]} timeStep={1 / 120}>
        <ApparatusModel apparatus={apparatus} barRef={barRef} />
        <Ground />
        <Gymnast
          ref={gymnastRef}
          barRef={needsBar ? barRef : undefined}
          barHeight={barHeight}
          mode={mode}
        />
        {driverSlot}
      </Physics>
      <FollowCamera gymnastRef={gymnastRef} enabled={followCamera} />
    </>
  )
}

export function Scene({
  apparatus = "high-bar",
  gymnastRef,
  driverSlot,
  followCamera = false,
}: {
  apparatus?: Apparatus
  gymnastRef: React.RefObject<GymnastHandle | null>
  driverSlot?: ReactNode
  followCamera?: boolean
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
          e.preventDefault()
        })
      }}
    >
      <color attach="background" args={["#111"]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.0} />
      <pointLight position={[-3, 4, -2]} intensity={0.3} />

      {/* key forces full Physics remount when apparatus changes */}
      <SceneContent
        key={apparatus}
        apparatus={apparatus}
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
  )
}
