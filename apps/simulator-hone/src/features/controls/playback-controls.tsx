interface PlaybackControlsProps {
  playing: boolean
  onPlay: () => void
  onPause: () => void
  onReset: () => void
  onStep: () => void
  speed: number
  onSpeedChange: (speed: number) => void
  currentElement: string
  timeInElement: string
  dScore: number
  followCamera: boolean
  onToggleFollow: () => void
  apparatus?: string
}

export function PlaybackControls({
  playing,
  onPlay,
  onPause,
  onReset,
  onStep,
  speed,
  onSpeedChange,
  currentElement,
  currentPhase,
  dScore,
  followCamera,
  onToggleFollow,
  apparatus,
}: PlaybackControlsProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-zinc-900/90 backdrop-blur border-t border-zinc-800 px-4 py-3">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-sm transition-colors"
            title="Reset"
          >
            Reset
          </button>
          <button
            onClick={playing ? onPause : onPlay}
            className="px-4 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            onClick={onStep}
            disabled={playing}
            className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-sm transition-colors disabled:opacity-40"
            title="Step one frame"
          >
            Step
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <span>Speed:</span>
          {[0.25, 0.5, 1, 2].map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${
                speed === s
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>

        <button
          onClick={onToggleFollow}
          className={`px-3 py-1.5 rounded text-sm transition-colors ${
            followCamera
              ? "bg-amber-600 text-white"
              : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
          }`}
        >
          {followCamera ? "Follow Cam" : "Orbit Cam"}
        </button>

        <div className="ml-auto flex items-center gap-4 text-sm">
          {apparatus && (
            <div className="text-zinc-500">
              Apparatus: <span className="text-emerald-400 font-medium">{apparatus}</span>
            </div>
          )}
          <div className="text-zinc-500">
            Element: <span className="text-zinc-200">{currentElement || "-"}</span>
          </div>
          <div className="text-zinc-500">
            Time: <span className="text-zinc-200">{timeInElement || "-"}</span>
          </div>
          <div className="text-zinc-500">
            D-Score: <span className="text-amber-400 font-mono">{dScore.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
