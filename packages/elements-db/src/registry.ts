import { HashMap, Array as Arr, Option } from "effect"
import type { Element } from "./types"

let elements: Element[] = []

let byId: HashMap.HashMap<string, Element> = HashMap.fromIterable(
  elements.map((e) => [e.id, e] as const),
)

function rebuildIndex() {
  byId = HashMap.fromIterable(elements.map((e) => [e.id, e] as const))
}

export const registerElement = (element: Element): void => {
  elements = elements.filter((e) => e.id !== element.id)
  elements.push(element)
  rebuildIndex()
}

export const getAllElements = (): ReadonlyArray<Element> => elements

export const getElementById = (id: string): Option.Option<Element> =>
  HashMap.get(byId, id)

export const getElementsByApparatus = (apparatus: string): ReadonlyArray<Element> =>
  Arr.filter(elements, (e) => e.apparatus === apparatus)
