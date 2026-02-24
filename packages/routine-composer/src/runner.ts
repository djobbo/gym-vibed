import type { Phase, GripState } from "@gym/elements-db"
import type { Program, SimulationState, RunnerCallbacks } from "./types"

export const createSimState = (): SimulationState => ({
  currentElementIndex: 0,
  currentPhaseIndex: 0,
  elapsed: 0,
  phaseStartTime: 0,
  playing: false,
  grip: "both",
})

function checkTransition(
  phase: Phase,
  state: SimulationState,
  callbacks: RunnerCallbacks,
): boolean {
  const t = phase.transition

  switch (t.type) {
    case "duration":
      return (state.elapsed - state.phaseStartTime) >= t.ms

    case "bar-angle": {
      const angle = callbacks.getBarAngle()
      return t.direction === "cw" ? angle >= t.threshold : angle <= t.threshold
    }

    case "angular-velocity":
      return Math.abs(callbacks.getAngularVelocity()) >= t.min

    case "height": {
      const [, y] = callbacks.getCenterOfMass()
      return t.comparison === "above" ? y >= t.threshold : y <= t.threshold
    }
  }
}

export const tick = (
  program: Program,
  state: SimulationState,
  deltaMs: number,
  callbacks: RunnerCallbacks,
): SimulationState => {
  if (!state.playing || program.steps.length === 0) return state

  const newState = { ...state, elapsed: state.elapsed + deltaMs }

  const element = program.steps[newState.currentElementIndex]
  if (!element) {
    return { ...newState, playing: false }
  }

  const phase = element.phases[newState.currentPhaseIndex]
  if (!phase) {
    const nextIdx = newState.currentElementIndex + 1
    if (nextIdx >= program.steps.length) {
      return { ...newState, playing: false }
    }
    return {
      ...newState,
      currentElementIndex: nextIdx,
      currentPhaseIndex: 0,
      phaseStartTime: newState.elapsed,
    }
  }

  callbacks.setPose(phase.pose)
  const updatedGrip = phase.grip !== newState.grip ? phase.grip : newState.grip
  if (phase.grip !== newState.grip) {
    callbacks.setGrip(phase.grip)
  }

  if (checkTransition(phase, { ...newState, grip: updatedGrip }, callbacks)) {
    const nextPhase = newState.currentPhaseIndex + 1
    if (nextPhase >= element.phases.length) {
      const nextEl = newState.currentElementIndex + 1
      if (nextEl >= program.steps.length) {
        return { ...newState, grip: updatedGrip, playing: false }
      }
      return {
        ...newState,
        grip: updatedGrip,
        currentElementIndex: nextEl,
        currentPhaseIndex: 0,
        phaseStartTime: newState.elapsed,
      }
    }
    return {
      ...newState,
      grip: updatedGrip,
      currentPhaseIndex: nextPhase,
      phaseStartTime: newState.elapsed,
    }
  }

  return { ...newState, grip: updatedGrip }
}
