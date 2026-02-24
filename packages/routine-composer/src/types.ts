import type { Element, Phase, GripState } from "@gym/elements-db";

export interface ProgramStep {
  element: Element;
  phaseIndex: number;
}

export interface Program {
  steps: Element[];
  totalDifficulty: number;
  errors: string[];
}

export interface TransitionError {
  fromElement: string;
  toElement: string;
  reason: string;
}

export interface SimulationState {
  currentElementIndex: number;
  currentPhaseIndex: number;
  elapsed: number;
  phaseStartTime: number;
  playing: boolean;
  grip: GripState;
}
