import type { Apparatus } from "@gym/elements-db"
import { apparatusNeedsBar } from "@gym/elements-db"
import { getHangingPositions, getStandingPositions } from "@gym/gymnast-body"

export function defaultRootPosition(apparatus: Apparatus): [number, number, number] {
  const positions = apparatusNeedsBar(apparatus) ? getHangingPositions(2.8) : getStandingPositions()
  const root = positions["torso-upper"] ?? [0, 0, 0]
  return [root[0], root[1], root[2]]
}
