import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Grid } from "@react-three/drei"
import { Gymnast } from "@gym/gymnast-body"
import { interpolateKeyframes } from "@gym/gymnast-body"
import type { Element } from "@gym/elements-db"
import { apparatusNeedsBar } from "@gym/elements-db"
import { HighBar } from "./apparatus/HighBar"
import { Ground } from "./apparatus/Ground"

interface ViewportProps {
  element: Element
  playheadMs: number
}

function SceneContent({ element, playheadMs }: ViewportProps) {
  const timeInElement = Math.min(playheadMs, element.duration)
  const pose = interpolateKeyframes(
    element.keyframes,
    timeInElement,
    element.interpolation,
  )
  const needsBar = apparatusNeedsBar(element.apparatus)
  return (
    <>
      {needsBar && <HighBar />}
      <Ground />
      <Gymnast
        pose={pose}
        mode={needsBar ? "hanging" : "standing"}
        barHeight={2.8}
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
      <OrbitControls
        target={[0, 2, 0]}
        maxPolarAngle={Math.PI * 0.85}
        minDistance={2}
        maxDistance={15}
      />
    </>
  )
}

export function Viewport({ element, playheadMs }: ViewportProps) {
  return (
    <div className="w-full h-full bg-zinc-900">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 50, near: 0.1, far: 100 }}
        gl={{ powerPreference: "high-performance", antialias: true }}
      >
        <color attach="background" args={["#1a1a1a"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1} />
        <pointLight position={[-3, 4, -2]} intensity={0.3} />
        <Suspense fallback={null}>
          <SceneContent element={element} playheadMs={playheadMs} />
        </Suspense>
      </Canvas>
    </div>
  )
}
