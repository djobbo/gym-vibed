import { Effect, Layer, Option, ServiceMap } from "effect"
import type { Element } from "./types"
import { getAllElements, getElementById, getElementsByApparatus } from "./registry"

export class ElementsDb extends ServiceMap.Service<ElementsDb, {
  readonly getAll: () => ReadonlyArray<Element>
  readonly getById: (id: string) => Option.Option<Element>
  readonly getByApparatus: (apparatus: string) => ReadonlyArray<Element>
}>()("@gym/elements-db/ElementsDb") {}

export const ElementsDbLive: Layer.Layer<ElementsDb> = Layer.succeed(ElementsDb, {
  getAll: getAllElements,
  getById: getElementById,
  getByApparatus: getElementsByApparatus,
})
