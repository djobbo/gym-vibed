import { type ReactNode } from "react"
import * as THREE from "three/webgpu"
import { Canvas, extend } from "@react-three/fiber"
import { OrbitControls, Grid } from "@react-three/drei"
import { Gymnast, type GymnastHandle, type GymnastMode } from "@gym/gymnast-body"
import type { InterpolatedPose } from "@gym/gymnast-body"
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

extend(THREE as any)

function ApparatusModel({ apparatus }: { apparatus: Apparatus }) {
  switch (apparatus) {
    case "high-bar":
      return <HighBar />
    case "uneven-bars":
      return <UnevenBars />
    case "parallel-bars":
      return <ParallelBars />
    case "still-rings":
      return <StillRings />
    case "pommel-horse":
      return <PommelHorse />
    case "vault":
      return <VaultTable />
    case "balance-beam":
      return <BalanceBeam />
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
  pose,
  driverSlot,
  followCamera,
  cameraTarget,
}: {
  apparatus: Apparatus
  gymnastRef: React.RefObject<GymnastHandle | null>
  pose: InterpolatedPose | null
  driverSlot?: ReactNode
  followCamera: boolean
  cameraTarget?: [number, number, number]
}) {
  const needsBar = apparatusNeedsBar(apparatus)
  const mode: GymnastMode = needsBar ? "hanging" : "standing"
  const barHeight = BAR_HEIGHTS[apparatus] ?? 2.8

  return (
    <>
      <ApparatusModel apparatus={apparatus} />
      <Ground />
      <Gymnast
        ref={gymnastRef}
        pose={pose}
        barHeight={barHeight}
        mode={mode}
      />
      {driverSlot}
      <FollowCamera
        target={cameraTarget}
        enabled={followCamera}
      />
    </>
  )
}

export function Scene({
  apparatus = "high-bar",
  gymnastRef,
  pose = null,
  followCamera = false,
  cameraTarget,
  driverSlot,
}: {
  apparatus?: Apparatus
  gymnastRef: React.RefObject<GymnastHandle | null>
  pose?: InterpolatedPose | null
  followCamera?: boolean
  cameraTarget?: [number, number, number]
  driverSlot?: ReactNode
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
      <color attach="background" args={["#eee"]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.0} />
      <pointLight position={[-3, 4, -2]} intensity={0.3} />

      <SceneContent
        key={apparatus}
        apparatus={apparatus}
        gymnastRef={gymnastRef}
        pose={pose}
        driverSlot={driverSlot}
        followCamera={followCamera}
        cameraTarget={cameraTarget}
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
