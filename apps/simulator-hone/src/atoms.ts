import * as Atom from "effect/unstable/reactivity/Atom"
import { composeProgram, createSimState } from "@gym/routine-composer"
import type { Program, SimulationState } from "@gym/routine-composer"
import type { Apparatus, Element } from "@gym/elements-db"

export const apparatusAtom = Atom.make<Apparatus>("high-bar")

export const routineIdsAtom = Atom.make<ReadonlyArray<string>>(["hang"])

export const programAtom = Atom.make((get): Program => {
  const ids = get(routineIdsAtom)
  return composeProgram(ids)
})

export const simStateAtom = Atom.make<SimulationState>(createSimState())

export const speedAtom = Atom.make<number>(1)

export const followCameraAtom = Atom.make<boolean>(false)

export const customElementsAtom = Atom.make<ReadonlyArray<Element>>([])

export const creatorOpenAtom = Atom.make<boolean>(false)
