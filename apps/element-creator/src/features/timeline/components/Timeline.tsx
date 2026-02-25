import type { Keyframe } from "@gym/elements-db"

interface TimelineProps {
  keyframes: Keyframe[]
  duration: number
  playheadMs: number
  playing: boolean
  selectedIndex: number | null
  onPlayheadChange: (ms: number) => void
  onPlayingChange: (playing: boolean) => void
  onSelectKeyframe: (index: number | null) => void
  onAddKeyframe: (time: number) => void
  onRemoveKeyframe: (index: number) => void
}

export function Timeline(p: TimelineProps) {
  const {
    keyframes,
    duration,
    playheadMs,
    playing,
    selectedIndex,
    onPlayheadChange,
    onPlayingChange,
    onSelectKeyframe,
    onAddKeyframe,
    onRemoveKeyframe,
  } = p
  return (
    <div className="h-full flex flex-col p-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPlayingChange(!playing)}
          className="px-3 py-1 rounded bg-zinc-800 text-sm"
        >
          {playing ? "Pause" : "Play"}
        </button>
        <span className="text-xs text-zinc-500">
          {(playheadMs / 1000).toFixed(1)}s / {(duration / 1000).toFixed(1)}s
        </span>
      </div>
      <div className="flex-1 flex items-center gap-1 overflow-x-auto">
        {keyframes.map((kf, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelectKeyframe(i)}
            className={`shrink-0 px-2 py-1 rounded text-xs ${selectedIndex === i ? "bg-blue-600" : "bg-zinc-800"}`}
          >
            {(kf.time / 1000).toFixed(1)}s
          </button>
        ))}
        <button
          type="button"
          onClick={() => onAddKeyframe(duration)}
          className="shrink-0 px-2 py-1 rounded text-xs text-zinc-500 border border-dashed border-zinc-600"
        >
          + Add
        </button>
      </div>
    </div>
  )
}
