import { HashMap, Array as Arr, Option } from "effect"
import type { Element } from "./types"
import { hang } from "./elements/hang"
import { backGiant } from "./elements/back-giant"
import { frontGiant } from "./elements/front-giant"
import { basicDismount } from "./elements/basic-dismount"
import { swing } from "./elements/swing"
import { stalder } from "./elements/stalder"

const elements: ReadonlyArray<Element> = [
  hang,
  swing,
  backGiant,
  frontGiant,
  stalder,
  basicDismount,
]

const byId: HashMap.HashMap<string, Element> = HashMap.fromIterable(
  elements.map((e) => [e.id, e] as const),
)

export const getAllElements = (): ReadonlyArray<Element> => elements

export const getElementById = (id: string): Option.Option<Element> =>
  HashMap.get(byId, id)

export const getElementsByApparatus = (apparatus: string): ReadonlyArray<Element> =>
  Arr.filter(elements, (e) => e.apparatus === apparatus)
