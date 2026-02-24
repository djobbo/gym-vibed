import type { Element } from "@gym/elements-db"

interface ElementPickerProps {
  elements: ReadonlyArray<Element>
  onAdd: (elementId: string) => void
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

export function ElementPicker({ elements, onAdd }: ElementPickerProps) {
  return (
    <div className="absolute top-0 right-0 w-64 h-full bg-zinc-900/90 backdrop-blur border-l border-zinc-800 overflow-y-auto">
      <div className="p-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
          Elements
        </h2>
        <p className="text-xs text-zinc-500 mt-1">Click to add to routine</p>
      </div>
      <div className="p-2 flex flex-col gap-1">
        {elements.map((el) => (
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
        ))}
      </div>
    </div>
  )
}
