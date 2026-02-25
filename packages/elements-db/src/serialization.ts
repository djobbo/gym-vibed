import { Schema } from "effect"
import type { Element } from "./types"
import { Element as ElementSchema } from "./types"

export function encodeElement(element: Element): string {
  return JSON.stringify(element, null, 2)
}

export function decodeElement(json: string): Element {
  const parsed = JSON.parse(json) as unknown
  return Schema.decodeUnknownSync(ElementSchema)(parsed)
}
