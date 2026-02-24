import { HashMap, Array as Arr, Option } from "effect"
import type { Element } from "./types"

import { hang } from "./elements/hang"
import { swing } from "./elements/swing"
import { backGiant } from "./elements/back-giant"
import { frontGiant } from "./elements/front-giant"
import { stalder } from "./elements/stalder"
import { basicDismount } from "./elements/basic-dismount"

import { floorStanding } from "./elements/floor-standing"
import { floorForwardRoll } from "./elements/floor-forward-roll"
import { floorBackTuck } from "./elements/floor-back-tuck"

import { pommelCircle } from "./elements/pommel-circle"
import { pommelScissor } from "./elements/pommel-scissor"
import { pommelDismount } from "./elements/pommel-dismount"

import { ringsHang } from "./elements/rings-hang"
import { ringsSwing } from "./elements/rings-swing"
import { ringsDismount } from "./elements/rings-dismount"

import { vaultHandspring } from "./elements/vault-handspring"
import { vaultTsukahara } from "./elements/vault-tsukahara"

import { pbSwing } from "./elements/pb-swing"
import { pbStutz } from "./elements/pb-stutz"
import { pbDismount } from "./elements/pb-dismount"

import { ubKip } from "./elements/ub-kip"
import { ubGiant } from "./elements/ub-giant"
import { ubDismount } from "./elements/ub-dismount"

import { beamMount } from "./elements/beam-mount"
import { beamBackWalkover } from "./elements/beam-back-walkover"
import { beamDismount } from "./elements/beam-dismount"

const elements: ReadonlyArray<Element> = [
  // Floor Exercise
  floorStanding,
  floorForwardRoll,
  floorBackTuck,
  // Pommel Horse
  pommelCircle,
  pommelScissor,
  pommelDismount,
  // Still Rings
  ringsHang,
  ringsSwing,
  ringsDismount,
  // Vault
  vaultHandspring,
  vaultTsukahara,
  // Parallel Bars
  pbSwing,
  pbStutz,
  pbDismount,
  // Horizontal Bar
  hang,
  swing,
  backGiant,
  frontGiant,
  stalder,
  basicDismount,
  // Uneven Bars
  ubKip,
  ubGiant,
  ubDismount,
  // Balance Beam
  beamMount,
  beamBackWalkover,
  beamDismount,
]

const byId: HashMap.HashMap<string, Element> = HashMap.fromIterable(
  elements.map((e) => [e.id, e] as const),
)

export const getAllElements = (): ReadonlyArray<Element> => elements

export const getElementById = (id: string): Option.Option<Element> =>
  HashMap.get(byId, id)

export const getElementsByApparatus = (apparatus: string): ReadonlyArray<Element> =>
  Arr.filter(elements, (e) => e.apparatus === apparatus)
