import type { Element, Phase, GripState, PoseMap } from "@gym/elements-db";
import type { Program, SimulationState } from "./types";

export interface RunnerCallbacks {
  getBarAngle: () => number;
  getAngularVelocity: () => number;
  getCenterOfMass: () => [number, number, number];
  setPose: (pose: PoseMap) => void;
  setGrip: (grip: GripState) => void;
}

/**
 * Creates a new simulation state for a program.
 */
export function createSimState(): SimulationState {
  return {
    currentElementIndex: 0,
    currentPhaseIndex: 0,
    elapsed: 0,
    phaseStartTime: 0,
    playing: false,
    grip: "both",
  };
}

/**
 * Evaluates whether a phase transition condition is met.
 */
function checkTransition(
  phase: Phase,
  state: SimulationState,
  callbacks: RunnerCallbacks,
): boolean {
  const t = phase.transition;

  switch (t.type) {
    case "duration":
      return (state.elapsed - state.phaseStartTime) >= t.ms;

    case "bar-angle": {
      const angle = callbacks.getBarAngle();
      if (t.direction === "cw") return angle >= t.threshold;
      return angle <= t.threshold;
    }

    case "angular-velocity": {
      const vel = callbacks.getAngularVelocity();
      return Math.abs(vel) >= t.min;
    }

    case "height": {
      const [, y] = callbacks.getCenterOfMass();
      if (t.comparison === "above") return y >= t.threshold;
      return y <= t.threshold;
    }
  }
}

/**
 * Advances the simulation by one tick (called each frame).
 * Returns the updated state (or a new state object if changed).
 */
export function tick(
  program: Program,
  state: SimulationState,
  deltaMs: number,
  callbacks: RunnerCallbacks,
): SimulationState {
  if (!state.playing || program.steps.length === 0) return state;

  const newState = { ...state, elapsed: state.elapsed + deltaMs };

  const element = program.steps[newState.currentElementIndex];
  if (!element) {
    return { ...newState, playing: false };
  }

  const phase = element.phases[newState.currentPhaseIndex];
  if (!phase) {
    // Move to next element
    const nextIdx = newState.currentElementIndex + 1;
    if (nextIdx >= program.steps.length) {
      return { ...newState, playing: false };
    }
    return {
      ...newState,
      currentElementIndex: nextIdx,
      currentPhaseIndex: 0,
      phaseStartTime: newState.elapsed,
    };
  }

  // Apply the current phase's pose and grip
  callbacks.setPose(phase.pose);
  if (phase.grip !== newState.grip) {
    callbacks.setGrip(phase.grip);
    newState.grip = phase.grip;
  }

  // Check transition
  if (checkTransition(phase, newState, callbacks)) {
    const nextPhase = newState.currentPhaseIndex + 1;
    if (nextPhase >= element.phases.length) {
      // Move to next element
      const nextEl = newState.currentElementIndex + 1;
      if (nextEl >= program.steps.length) {
        return { ...newState, playing: false };
      }
      return {
        ...newState,
        currentElementIndex: nextEl,
        currentPhaseIndex: 0,
        phaseStartTime: newState.elapsed,
      };
    }
    return {
      ...newState,
      currentPhaseIndex: nextPhase,
      phaseStartTime: newState.elapsed,
    };
  }

  return newState;
}
