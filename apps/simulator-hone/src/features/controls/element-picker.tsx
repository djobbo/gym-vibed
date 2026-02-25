import type { Element, Apparatus } from "@gym/elements-db"
import { ALL_APPARATUS, APPARATUS_LABELS } from "@gym/elements-db"

interface ElementPickerProps {
  elements: ReadonlyArray<Element>
  selectedApparatus: Apparatus
  onSelectApparatus: (apparatus: Apparatus) => void
  onAdd: (elementId: string) => void
  onOpenCreator?: () => void
}

const DIFFICULTY_COLORS: Record<string, string> = {
  A: "bg-green-800",
  B: "bg-green-700",
  C: "bg-yellow-700",
  D: "bg-orange-700",
  E: "bg-red-700",
  F: "bg-red-800",
  G: "bg-purple-700",
  H: "bg-purple-800",
  I: "bg-pink-800",
}

export function ElementPicker({ elements, selectedApparatus, onSelectApparatus, onAdd, onOpenCreator }: ElementPickerProps) {
  const filtered = elements.filter((el) => el.apparatus === selectedApparatus)

  return (
    <div className="absolute top-0 right-0 w-64 h-full bg-zinc-900/90 backdrop-blur border-l border-zinc-800 overflow-y-auto">
      <div className="p-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
          Apparatus
        </h2>
        <div className="mt-2 flex flex-wrap gap-1">
          {ALL_APPARATUS.map((ap) => (
            <button
              key={ap}
              onClick={() => onSelectApparatus(ap)}
              className={`px-2 py-1 rounded text-[10px] font-medium transition-colors ${
                selectedApparatus === ap
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
              }`}
            >
              {APPARATUS_LABELS[ap]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
            Elements
          </h2>
          {onOpenCreator && (
            <button
              onClick={onOpenCreator}
              className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-700 hover:bg-emerald-600 text-white transition-colors"
            >
              + Create
            </button>
          )}
        </div>
        <p className="text-xs text-zinc-500 mt-1">Click to add to routine</p>
      </div>

      <div className="p-2 flex flex-col gap-1">
        {filtered.length === 0 ? (
          <p className="text-xs text-zinc-500 p-2">No elements for this apparatus yet</p>
        ) : (
          filtered.map((el) => (
            <button
              key={el.id}
              onClick={() => onAdd(el.id)}
              className="text-left p-2 rounded hover:bg-zinc-800 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center text-white ${DIFFICULTY_COLORS[el.difficulty] ?? "bg-zinc-700"}`}
                >
                  {el.difficulty}
                </span>
                <span className="text-sm text-zinc-200 group-hover:text-white">
                  {el.name}
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5 ml-7">
                {el.description}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
