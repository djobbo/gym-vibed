import type { Element } from "@gym/elements-db"

interface RoutineTimelineProps {
  steps: ReadonlyArray<Element>
  currentIndex: number
  onRemove: (index: number) => void
  errors: ReadonlyArray<string>
}

const DIFFICULTY_COLORS: Record<string, string> = {
  A: "border-green-600",
  B: "border-green-500",
  C: "border-yellow-500",
  D: "border-orange-500",
  E: "border-red-500",
  F: "border-red-600",
  G: "border-purple-500",
  H: "border-purple-600",
  I: "border-pink-600",
}

export function RoutineTimeline({
  steps,
  currentIndex,
  onRemove,
  errors,
}: RoutineTimelineProps) {
  if (steps.length === 0) {
    return (
      <div className="absolute top-0 left-0 w-56 bg-zinc-900/90 backdrop-blur border-r border-zinc-800 p-3">
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide mb-2">
          Routine
        </h2>
        <p className="text-xs text-zinc-500">
          Add elements from the right panel to build a routine
        </p>
      </div>
    )
  }

  return (
    <div className="absolute top-0 left-0 w-56 h-[calc(100%-52px)] bg-zinc-900/90 backdrop-blur border-r border-zinc-800 overflow-y-auto">
      <div className="p-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
          Routine
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          {steps.length} element{steps.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="p-2 flex flex-col gap-1">
        {steps.map((step, i) => (
          <div
            key={`${step.id}-${i}`}
            className={`flex items-center gap-2 p-2 rounded border-l-2 transition-colors ${
              DIFFICULTY_COLORS[step.difficulty] ?? "border-zinc-600"
            } ${
              i === currentIndex
                ? "bg-blue-900/40"
                : "bg-zinc-800/40 hover:bg-zinc-800"
            }`}
          >
            <span className="text-[10px] text-zinc-500 font-mono w-4 text-right">
              {i + 1}
            </span>
            <span className="text-sm text-zinc-200 flex-1 truncate">
              {step.name}
            </span>
            <button
              onClick={() => onRemove(i)}
              className="text-zinc-600 hover:text-red-400 text-xs transition-colors"
              title="Remove"
            >
              x
            </button>
          </div>
        ))}
      </div>

      {errors.length > 0 && (
        <div className="p-2 border-t border-zinc-800">
          {errors.map((err, i) => (
            <p key={i} className="text-[11px] text-red-400 mb-1">
              {err}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
