import { useRef, useCallback, useMemo, Suspense } from "react"
import { useFrame } from "@react-three/fiber"
import { useAtom, useAtomValue, useAtomSet } from "@effect/atom-react"
import type { GymnastHandle } from "@gym/gymnast-body"
import { interpolateKeyframes } from "@gym/gymnast-body"
import { getAllElements, getElementsByApparatus, APPARATUS_LABELS, registerElement } from "@gym/elements-db"
import type { Apparatus, Element } from "@gym/elements-db"
import { createSimState, tick } from "@gym/routine-composer"
import type { SimulationState } from "@gym/routine-composer"
import type { Program } from "@gym/routine-composer"
import type { InterpolatedPose } from "@gym/gymnast-body"
import { Scene } from "./features/viewport/scene"
import { PlaybackControls } from "./features/controls/playback-controls"
import { ElementPicker } from "./features/controls/element-picker"
import { ElementCreator } from "./features/creator/element-creator"
import { RoutineTimeline } from "./features/timeline/routine-timeline"
import {
  apparatusAtom,
  routineIdsAtom,
  programAtom,
  simStateAtom,
  speedAtom,
  followCameraAtom,
  customElementsAtom,
  creatorOpenAtom,
} from "./atoms"

const BUILTIN_ELEMENTS = getAllElements()

function getCurrentPose(program: Program, state: SimulationState): InterpolatedPose | null {
  const element = program.steps[state.currentElementIndex]
  if (!element || element.keyframes.length === 0) return null
  const timeInElement = state.elapsed - state.elementStartTime
  return interpolateKeyframes(
    element.keyframes,
    Math.min(timeInElement, element.duration),
    element.interpolation,
  )
}

function SimulationDriver({
  setSimState,
}: {
  setSimState: React.Dispatch<React.SetStateAction<SimulationState>>
}) {
  const program = useAtomValue(programAtom)
  const simState = useAtomValue(simStateAtom)
  const speed = useAtomValue(speedAtom)
  const stateRef = useRef(simState)
  stateRef.current = simState

  useFrame((_, delta) => {
    if (!stateRef.current.playing || program.steps.length === 0) return
    const newState = tick(program, stateRef.current, delta * 1000 * speed)
    stateRef.current = newState
    setSimState(newState)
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
  const [customElements, setCustomElements] = useAtom(customElementsAtom)
  const [creatorOpen, setCreatorOpen] = useAtom(creatorOpenAtom)

  const allElements = useMemo(
    () => [...BUILTIN_ELEMENTS, ...customElements],
    [customElements],
  )

  const currentPose = useMemo(
    () => getCurrentPose(program, simState),
    [program, simState],
  )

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
    setSimState((s) => {
      const newState = tick(program, { ...s, playing: true }, 16.67)
      return { ...newState, playing: false }
    })
  }, [setSimState, program])

  const handleSaveCustomElement = useCallback(
    (element: Element) => {
      registerElement(element)
      setCustomElements((prev) => [...prev.filter((e) => e.id !== element.id), element])
      setCreatorOpen(false)
    },
    [setCustomElements, setCreatorOpen],
  )

  const currentElement = program.steps[simState.currentElementIndex]?.name ?? ""
  const currentElementDuration = program.steps[simState.currentElementIndex]?.duration
  const timeInElement = currentElementDuration != null
    ? Math.min(simState.elapsed - simState.elementStartTime, currentElementDuration)
    : 0
  const timeLabel = currentElementDuration != null
    ? `${(timeInElement / 1000).toFixed(1)}s`
    : "-"

  return (
    <div className="w-full h-full relative">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center text-zinc-400">
            Loading...
          </div>
        }
      >
        <Scene
          apparatus={apparatus}
          gymnastRef={gymnastRef}
          pose={currentPose}
          followCamera={followCamera}
          cameraTarget={currentPose?.rootPosition ?? undefined}
          driverSlot={<SimulationDriver setSimState={setSimState} />}
        />
      </Suspense>

      <RoutineTimeline
        steps={program.steps}
        currentIndex={simState.currentElementIndex}
        onRemove={removeElement}
        errors={program.errors}
      />

      {creatorOpen ? (
        <ElementCreator
          onSave={handleSaveCustomElement}
          onClose={() => setCreatorOpen(false)}
          selectedApparatus={apparatus}
        />
      ) : (
        <ElementPicker
          elements={allElements}
          selectedApparatus={apparatus}
          onSelectApparatus={handleApparatusChange}
          onAdd={addElement}
          onOpenCreator={() => setCreatorOpen(true)}
        />
      )}

      <PlaybackControls
        playing={simState.playing}
        onPlay={handlePlay}
        onPause={handlePause}
        onReset={handleReset}
        onStep={handleStep}
        speed={speed}
        onSpeedChange={setSpeed}
        currentElement={currentElement}
        timeInElement={timeLabel}
        dScore={program.totalDifficulty}
        followCamera={followCamera}
        onToggleFollow={() => setFollowCamera((f) => !f)}
        apparatus={APPARATUS_LABELS[apparatus]}
      />
    </div>
  )
}
