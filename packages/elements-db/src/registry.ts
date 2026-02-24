import type { Element } from "./types";
import { hang } from "./elements/hang";
import { backGiant } from "./elements/back-giant";
import { frontGiant } from "./elements/front-giant";
import { basicDismount } from "./elements/basic-dismount";
import { swing } from "./elements/swing";
import { stalder } from "./elements/stalder";

const elements: Element[] = [
  hang,
  swing,
  backGiant,
  frontGiant,
  stalder,
  basicDismount,
];

const byId = new Map<string, Element>(elements.map((e) => [e.id, e]));

export function getAllElements(): Element[] {
  return elements;
}

export function getElementById(id: string): Element | undefined {
  return byId.get(id);
}

export function getElementsByApparatus(apparatus: string): Element[] {
  return elements.filter((e) => e.apparatus === apparatus);
}
