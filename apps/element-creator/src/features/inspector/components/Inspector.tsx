import type { Element, Keyframe, Apparatus, GripState, JointAngles } from "@gym/elements-db"

const toDeg = (r: number) => Math.round((r * 180) / Math.PI)
const toRad = (d: number) => (d * Math.PI) / 180
const JOINT_KEYS = [
  "neck",
  "shoulder-L",
  "shoulder-R",
  "elbow-L",
  "elbow-R",
  "hip-L",
  "hip-R",
  "knee-L",
  "knee-R",
] as const
const GRIP_OPTIONS: GripState[] = ["both", "left", "right", "none"]

interface InspectorProps {
  element: Element
  selectedKeyframe: Keyframe | null
  selectedKeyframeIndex: number | null
  onUpdateElement: (p: Partial<Element>) => void
  onUpdateKeyframe: (i: number, p: Partial<Keyframe>) => void
  onAddKeyframe: (time: number) => void
  apparatus: Apparatus
}

export function Inspector({
  selectedKeyframe,
  selectedKeyframeIndex,
  onUpdateKeyframe,
  onAddKeyframe,
}: InspectorProps) {
  if (!selectedKeyframe || selectedKeyframeIndex == null) {
    return (
      <div className="p-4 text-zinc-500 text-sm">
        Select a keyframe on the timeline or click + Add
      </div>
    )
  }
  const updateJoints = (joints: JointAngles) =>
    onUpdateKeyframe(selectedKeyframeIndex, { joints })
  return (
    <div className="p-3 space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase">
        Keyframe at {(selectedKeyframe.time / 1000).toFixed(1)}s
      </h3>
      <div>
        <label className="block text-[10px] text-zinc-500 mb-1">Grip</label>
        <div className="flex gap-1">
          {GRIP_OPTIONS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onUpdateKeyframe(selectedKeyframeIndex, { grip: g })}
              className={`px-2 py-1 rounded text-xs ${
                selectedKeyframe.grip === g ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-[10px] text-zinc-500 mb-1">Root position (x, y, z)</label>
        <div className="flex gap-1">
          {([0, 1, 2] as const).map((i) => (
            <input
              key={i}
              type="number"
              step={0.01}
              value={selectedKeyframe.rootPosition[i].toFixed(2)}
              onChange={(e) => {
                const v = Number(e.target.value)
                const pos = [...selectedKeyframe.rootPosition] as [number, number, number]
                pos[i] = v
                onUpdateKeyframe(selectedKeyframeIndex, { rootPosition: pos })
              }}
              className="w-20 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200"
            />
          ))}
        </div>
      </div>
      <div>
        <label className="block text-[10px] text-zinc-500 mb-1">Root rotation (deg)</label>
        <input
          type="number"
          step={1}
          value={toDeg(selectedKeyframe.rootRotation)}
          onChange={(e) =>
            onUpdateKeyframe(selectedKeyframeIndex, {
              rootRotation: toRad(Number(e.target.value)),
            })
          }
          className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200"
        />
      </div>
      <div>
        <label className="block text-[10px] text-zinc-500 mb-2">Joint angles (deg)</label>
        <div className="space-y-1.5">
          {JOINT_KEYS.map((name) => {
            const angle = selectedKeyframe.joints[name] ?? 0
            return (
              <div key={name} className="flex items-center gap-2">
                <span className="w-24 text-[10px] text-zinc-500 truncate">{name}</span>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={toDeg(angle)}
                  onChange={(e) =>
                    updateJoints({
                      ...selectedKeyframe.joints,
                      [name]: toRad(Number(e.target.value)),
                    })
                  }
                  className="flex-1 h-1.5 accent-blue-500"
                />
                <span className="w-10 text-right text-[10px] font-mono text-zinc-400">
                  {toDeg(angle)}°
                </span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="pt-2 border-t border-zinc-800">
        <button
          type="button"
          onClick={() => onAddKeyframe(selectedKeyframe.time + 200)}
          className="text-xs text-blue-400 hover:text-blue-300"
        >
          + Add keyframe after this
        </button>
      </div>
    </div>
  )
}
