import { useRef, useState, useCallback, Suspense } from "react"
import { useFrame } from "@react-three/fiber"
import type { GymnastHandle } from "@gym/gymnast-body"
import { getAllElements } from "@gym/elements-db"
import type { Element } from "@gym/elements-db"
import {
  composeProgram,
  createSimState,
  tick,
  type Program,
  type SimulationState,
  type RunnerCallbacks,
} from "@gym/routine-composer"
import { Scene } from "./features/viewport/scene"
import { PlaybackControls } from "./features/controls/playback-controls"
import { ElementPicker } from "./features/controls/element-picker"
import { RoutineTimeline } from "./features/timeline/routine-timeline"

const ALL_ELEMENTS = getAllElements()

function SimulationDriver({
  gymnastRef,
  programRef,
  simStateRef,
  onStateChange,
}: {
  gymnastRef: React.RefObject<GymnastHandle | null>
  programRef: React.RefObject<Program | null>
  simStateRef: React.MutableRefObject<SimulationState>
  onStateChange: (state: SimulationState) => void
}) {
  const frameCountRef = useRef(0)

  useFrame((_, delta) => {
    const gymnast = gymnastRef.current
    const program = programRef.current
    if (!gymnast || !program || !simStateRef.current.playing) return

    const callbacks: RunnerCallbacks = {
      getBarAngle: gymnast.getBarAngle,
      getAngularVelocity: gymnast.getAngularVelocity,
      getCenterOfMass: gymnast.getCenterOfMass,
      setPose: gymnast.setPose,
      setGrip: gymnast.setGrip,
    }

    const newState = tick(program, simStateRef.current, delta * 1000, callbacks)
    simStateRef.current = newState

    frameCountRef.current++
    if (frameCountRef.current % 10 === 0) {
      onStateChange({ ...newState })
    }
  })

  return null
}

export function App() {
  const gymnastRef = useRef<GymnastHandle>(null)
  const [routineIds, setRoutineIds] = useState<ReadonlyArray<string>>(["hang"])
  const [program, setProgram] = useState<Program>(() => composeProgram(["hang"]))
  const programRef = useRef<Program>(program)
  programRef.current = program

  const simStateRef = useRef<SimulationState>(createSimState())
  const [displayState, setDisplayState] = useState<SimulationState>(createSimState())
  const [speed, setSpeed] = useState(1)
  const [followCamera, setFollowCamera] = useState(false)

  const recompile = useCallback((ids: ReadonlyArray<string>) => {
    const p = composeProgram(ids)
    setProgram(p)
    programRef.current = p
  }, [])

  const addElement = useCallback(
    (id: string) => {
      const next = [...routineIds, id]
      setRoutineIds(next)
      recompile(next)
    },
    [routineIds, recompile],
  )

  const removeElement = useCallback(
    (index: number) => {
      const next = routineIds.filter((_, i) => i !== index)
      setRoutineIds(next)
      recompile(next)
    },
    [routineIds, recompile],
  )

  const handlePlay = useCallback(() => {
    simStateRef.current = { ...simStateRef.current, playing: true }
    setDisplayState({ ...simStateRef.current })
  }, [])

  const handlePause = useCallback(() => {
    simStateRef.current = { ...simStateRef.current, playing: false }
    setDisplayState({ ...simStateRef.current })
  }, [])

  const handleReset = useCallback(() => {
    simStateRef.current = createSimState()
    setDisplayState(createSimState())
    gymnastRef.current?.reset()
  }, [])

  const handleStep = useCallback(() => {
    if (!gymnastRef.current || !programRef.current) return
    const gymnast = gymnastRef.current
    const callbacks: RunnerCallbacks = {
      getBarAngle: gymnast.getBarAngle,
      getAngularVelocity: gymnast.getAngularVelocity,
      getCenterOfMass: gymnast.getCenterOfMass,
      setPose: gymnast.setPose,
      setGrip: gymnast.setGrip,
    }
    const newState = tick(
      programRef.current,
      { ...simStateRef.current, playing: true },
      16.67,
      callbacks,
    )
    simStateRef.current = { ...newState, playing: false }
    setDisplayState({ ...newState, playing: false })
  }, [])

  const currentElement =
    program.steps[displayState.currentElementIndex]?.name ?? ""
  const currentPhase =
    program.steps[displayState.currentElementIndex]?.phases[
      displayState.currentPhaseIndex
    ]?.name ?? ""

  return (
    <div className="w-full h-full relative">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center text-zinc-400">
            Loading physics engine...
          </div>
        }
      >
        <Scene
          gymnastRef={gymnastRef}
          followCamera={followCamera}
          driverSlot={
            <SimulationDriver
              gymnastRef={gymnastRef}
              programRef={programRef}
              simStateRef={simStateRef}
              onStateChange={setDisplayState}
            />
          }
        />
      </Suspense>

      <RoutineTimeline
        steps={program.steps}
        currentIndex={displayState.currentElementIndex}
        onRemove={removeElement}
        errors={program.errors}
      />

      <ElementPicker elements={ALL_ELEMENTS} onAdd={addElement} />

      <PlaybackControls
        playing={displayState.playing}
        onPlay={handlePlay}
        onPause={handlePause}
        onReset={handleReset}
        onStep={handleStep}
        speed={speed}
        onSpeedChange={setSpeed}
        currentElement={currentElement}
        currentPhase={currentPhase}
        dScore={program.totalDifficulty}
        followCamera={followCamera}
        onToggleFollow={() => setFollowCamera((f) => !f)}
      />
    </div>
  )
}
