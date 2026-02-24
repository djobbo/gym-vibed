import { useRef, useCallback, Suspense } from "react"
import { useFrame } from "@react-three/fiber"
import { useAtom, useAtomValue, useAtomSet } from "@effect/atom-react"
import type { GymnastHandle } from "@gym/gymnast-body"
import { getAllElements, getElementsByApparatus, APPARATUS_LABELS } from "@gym/elements-db"
import type { Apparatus } from "@gym/elements-db"
import { createSimState, type RunnerCallbacks } from "@gym/routine-composer"
import { tick } from "@gym/routine-composer"
import { Scene } from "./features/viewport/scene"
import { PlaybackControls } from "./features/controls/playback-controls"
import { ElementPicker } from "./features/controls/element-picker"
import { RoutineTimeline } from "./features/timeline/routine-timeline"
import {
  apparatusAtom,
  routineIdsAtom,
  programAtom,
  simStateAtom,
  speedAtom,
  followCameraAtom,
} from "./atoms"

const ALL_ELEMENTS = getAllElements()

function SimulationDriver({
  gymnastRef,
}: {
  gymnastRef: React.RefObject<GymnastHandle | null>
}) {
  const program = useAtomValue(programAtom)
  const [simState, setSimState] = useAtom(simStateAtom)
  const frameCountRef = useRef(0)
  const stateRef = useRef(simState)
  stateRef.current = simState

  useFrame((_, delta) => {
    const gymnast = gymnastRef.current
    if (!gymnast || !stateRef.current.playing) return

    const callbacks: RunnerCallbacks = {
      getBarAngle: gymnast.getBarAngle,
      getAngularVelocity: gymnast.getAngularVelocity,
      getCenterOfMass: gymnast.getCenterOfMass,
      getBodyAngle: gymnast.getBodyAngle,
      getLinearVelocity: gymnast.getLinearVelocity,
      setPose: gymnast.setPose,
      setGrip: gymnast.setGrip,
    }

    const newState = tick(program, stateRef.current, delta * 1000, callbacks)
    stateRef.current = newState

    frameCountRef.current++
    if (frameCountRef.current % 10 === 0) {
      setSimState(newState)
    }
  })

  return null
}

function defaultElementForApparatus(apparatus: Apparatus): string {
  const elements = getElementsByApparatus(apparatus)
  return elements[0]?.id ?? ""
}

export function App() {
  const gymnastRef = useRef<GymnastHandle>(null)

  const [apparatus, setApparatus] = useAtom(apparatusAtom)
  const program = useAtomValue(programAtom)
  const [simState, setSimState] = useAtom(simStateAtom)
  const setRoutineIds = useAtomSet(routineIdsAtom)
  const [speed, setSpeed] = useAtom(speedAtom)
  const [followCamera, setFollowCamera] = useAtom(followCameraAtom)

  const handleApparatusChange = useCallback(
    (ap: Apparatus) => {
      setApparatus(ap)
      const defaultId = defaultElementForApparatus(ap)
      setRoutineIds(defaultId ? [defaultId] : [])
      setSimState(createSimState())
    },
    [setApparatus, setRoutineIds, setSimState],
  )

  const addElement = useCallback(
    (id: string) => {
      setRoutineIds((ids) => [...ids, id])
    },
    [setRoutineIds],
  )

  const removeElement = useCallback(
    (index: number) => {
      setRoutineIds((ids) => ids.filter((_, i) => i !== index))
    },
    [setRoutineIds],
  )

  const handlePlay = useCallback(() => {
    setSimState((s) => ({ ...s, playing: true }))
  }, [setSimState])

  const handlePause = useCallback(() => {
    setSimState((s) => ({ ...s, playing: false }))
  }, [setSimState])

  const handleReset = useCallback(() => {
    setSimState(createSimState())
    gymnastRef.current?.reset()
  }, [setSimState])

  const handleStep = useCallback(() => {
    if (!gymnastRef.current) return
    const gymnast = gymnastRef.current
    const callbacks: RunnerCallbacks = {
      getBarAngle: gymnast.getBarAngle,
      getAngularVelocity: gymnast.getAngularVelocity,
      getCenterOfMass: gymnast.getCenterOfMass,
      getBodyAngle: gymnast.getBodyAngle,
      getLinearVelocity: gymnast.getLinearVelocity,
      setPose: gymnast.setPose,
      setGrip: gymnast.setGrip,
    }
    setSimState((s) => {
      const newState = tick(program, { ...s, playing: true }, 16.67, callbacks)
      return { ...newState, playing: false }
    })
  }, [setSimState, program])

  const currentElement =
    program.steps[simState.currentElementIndex]?.name ?? ""
  const currentPhase =
    program.steps[simState.currentElementIndex]?.phases[
      simState.currentPhaseIndex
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
          apparatus={apparatus}
          gymnastRef={gymnastRef}
          followCamera={followCamera}
          driverSlot={<SimulationDriver gymnastRef={gymnastRef} />}
        />
      </Suspense>

      <RoutineTimeline
        steps={program.steps}
        currentIndex={simState.currentElementIndex}
        onRemove={removeElement}
        errors={program.errors}
      />

      <ElementPicker
        elements={ALL_ELEMENTS}
        selectedApparatus={apparatus}
        onSelectApparatus={handleApparatusChange}
        onAdd={addElement}
      />

      <PlaybackControls
        playing={simState.playing}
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
        apparatus={APPARATUS_LABELS[apparatus]}
      />
    </div>
  )
}
