import type { Program, SimulationState } from "./types"

export const createSimState = (): SimulationState => ({
  currentElementIndex: 0,
  elapsed: 0,
  elementStartTime: 0,
  playing: false,
})

export const tick = (
  program: Program,
  state: SimulationState,
  deltaMs: number,
): SimulationState => {
  if (!state.playing || program.steps.length === 0) return state

  const newElapsed = state.elapsed + deltaMs
  const element = program.steps[state.currentElementIndex]

  if (!element) {
    return { ...state, elapsed: newElapsed, playing: false }
  }

  const timeInElement = newElapsed - state.elementStartTime

  if (timeInElement >= element.duration) {
    const nextIdx = state.currentElementIndex + 1
    if (nextIdx >= program.steps.length) {
      return {
        ...state,
        elapsed: newElapsed,
        playing: false,
      }
    }
    return {
      ...state,
      elapsed: newElapsed,
      currentElementIndex: nextIdx,
      elementStartTime: newElapsed,
    }
  }

  return {
    ...state,
    elapsed: newElapsed,
  }
}
