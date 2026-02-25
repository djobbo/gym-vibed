import { useState, useCallback, useMemo } from "react"
import type { Element, Keyframe, Apparatus, Difficulty } from "@gym/elements-db"
import { ALL_APPARATUS, APPARATUS_LABELS, HANG_BOTH, STAND, ANY_ANGLE } from "@gym/elements-db"
import { getHangingPositions, getStandingPositions } from "@gym/gymnast-body"
import { apparatusNeedsBar } from "@gym/elements-db"
import { Timeline } from "./components/Timeline"
import { Inspector } from "./components/Inspector"
import { Viewport } from "./components/Viewport"
import { encodeElement, decodeElement } from "@gym/elements-db"

function defaultRootPosition(apparatus: Apparatus): [number, number, number] {
  const positions = apparatusNeedsBar(apparatus) ? getHangingPositions(2.8) : getStandingPositions()
  const root = positions["torso-upper"] ?? [0, 0, 0]
  return [root[0], root[1], root[2]]
}

function createEmptyElement(apparatus: Apparatus): Element {
  const rootPos = defaultRootPosition(apparatus)
  return {
    id: "",
    name: "Untitled",
    figCode: "-",
    difficulty: "A",
    apparatus,
    description: "",
    duration: 1000,
    keyframes: [
      { time: 0, rootPosition: rootPos, rootRotation: 0, joints: {}, grip: apparatusNeedsBar(apparatus) ? "both" : "none" },
    ],
    interpolation: "linear",
    entryCondition: { support: apparatusNeedsBar(apparatus) ? HANG_BOTH : STAND, barAngleRange: ANY_ANGLE },
    exitState: { support: apparatusNeedsBar(apparatus) ? HANG_BOTH : STAND, barAngleRange: ANY_ANGLE },
  }
}

export function App() {
  const [apparatus, setApparatus] = useState<Apparatus>("high-bar")
  const [element, setElement] = useState<Element>(() => createEmptyElement("high-bar"))
  const [playheadMs, setPlayheadMs] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [selectedKeyframeIndex, setSelectedKeyframeIndex] = useState<number | null>(0)

  const keyframes = useMemo(() => [...element.keyframes].sort((a, b) => a.time - b.time), [element.keyframes])

  const updateElement = useCallback((patch: Partial<Element>) => {
    setElement((el) => ({ ...el, ...patch }))
  }, [])

  const updateKeyframe = useCallback((index: number, patch: Partial<Keyframe>) => {
    setElement((el) => {
      const kfs = [...el.keyframes]
      const sorted = kfs.map((k, i) => ({ ...k, _i: i })).sort((a, b) => a.time - b.time)
      const target = sorted[index]
      if (!target) return el
      const updated = { ...kfs[target._i], ...patch }
      kfs[target._i] = updated
      const duration = Math.max(el.duration, ...kfs.map((k) => k.time)) + 100
      return { ...el, keyframes: kfs, duration }
    })
  }, [])

  const addKeyframe = useCallback((time: number) => {
    const rootPos = defaultRootPosition(element.apparatus)
    const last = [...element.keyframes].sort((a, b) => b.time - a.time)[0]
    const newKf: Keyframe = {
      time,
      rootPosition: rootPos,
      rootRotation: last?.rootRotation ?? 0,
      joints: { ...last?.joints },
      grip: last?.grip ?? (apparatusNeedsBar(element.apparatus) ? "both" : "none"),
    }
    setElement((el) => ({
      ...el,
      keyframes: [...el.keyframes, newKf].sort((a, b) => a.time - b.time),
      duration: Math.max(el.duration, time + 100),
    }))
    setSelectedKeyframeIndex(element.keyframes.length)
  }, [element.apparatus, element.keyframes, element.duration])

  const removeKeyframe = useCallback((index: number) => {
    setElement((el) => {
      const kfs = el.keyframes.filter((_, i) => i !== index)
      if (kfs.length === 0) {
        const rootPos = defaultRootPosition(el.apparatus)
        kfs.push({ time: 0, rootPosition: rootPos, rootRotation: 0, joints: {}, grip: "both" })
      }
      const duration = Math.max(1000, ...kfs.map((k) => k.time)) + 100
      return { ...el, keyframes: kfs, duration }
    })
    setSelectedKeyframeIndex((i) => (i === index ? null : i != null && i > index ? i - 1 : i))
  }, [])

  const handleSave = useCallback(() => {
    const json = encodeElement(element)
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = (element.id || "element") + ".gym.json"
    a.click()
    URL.revokeObjectURL(url)
  }, [element])

  const handleLoad = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const el = decodeElement(reader.result as string)
        setElement(el)
        setPlayheadMs(0)
        setSelectedKeyframeIndex(0)
      } catch (e) {
        console.error("Failed to load element", e)
      }
    }
    reader.readAsText(file)
  }, [])

  const selectedKeyframe = selectedKeyframeIndex != null ? keyframes[selectedKeyframeIndex] ?? null : null

  return (
    <div className="w-full h-full flex flex-col">
      {/* Toolbar */}
      <header className="flex items-center gap-4 px-4 py-2 border-b border-zinc-800 bg-zinc-900/95 shrink-0">
        <input
          type="text"
          value={element.name}
          onChange={(e) => updateElement({ name: e.target.value })}
          className="bg-zinc-800 border border-zinc-700 rounded px-3 py-1.5 text-sm text-zinc-200 w-48"
          placeholder="Element name"
        />
        <select
          value={element.apparatus}
          onChange={(e) => {
            const ap = e.target.value as Apparatus
            setApparatus(ap)
            setElement(createEmptyElement(ap))
          }}
          className="bg-zinc-800 border border-zinc-700 rounded px-3 py-1.5 text-sm text-zinc-200"
        >
          {ALL_APPARATUS.map((ap) => (
            <option key={ap} value={ap}>{APPARATUS_LABELS[ap]}</option>
          ))}
        </select>
        <div className="flex gap-1">
          {(["A", "B", "C", "D", "E"] as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => updateElement({ difficulty: d })}
              className={`w-8 h-8 rounded text-xs font-bold ${
                element.difficulty === d ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <label className="px-3 py-1.5 rounded bg-zinc-800 text-sm text-zinc-300 cursor-pointer hover:bg-zinc-700">
          Load
          <input type="file" accept=".json,.gym.json" className="hidden" onChange={(e) => e.target.files?.[0] && handleLoad(e.target.files[0])} />
        </label>
        <button type="button" onClick={() => navigator.clipboard.writeText(encodeElement(element))} className="px-3 py-1.5 rounded bg-zinc-800 text-sm hover:bg-zinc-700">
          Copy JSON
        </button>
        <button type="button" onClick={handleSave} className="px-4 py-1.5 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">
          Save .gym.json
        </button>
      </header>

      {/* Main: Viewport + Inspector */}
      <div className="flex-1 flex min-h-0">
        <div className="flex-1 min-w-0">
          <Viewport element={element} playheadMs={playheadMs} />
        </div>
        <div className="w-[340px] shrink-0 border-l border-zinc-800 overflow-y-auto">
          <Inspector
            element={element}
            selectedKeyframe={selectedKeyframe}
            selectedKeyframeIndex={selectedKeyframeIndex}
            onUpdateElement={updateElement}
            onUpdateKeyframe={updateKeyframe}
            onAddKeyframe={addKeyframe}
            apparatus={apparatus}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="h-32 shrink-0 border-t border-zinc-800 bg-zinc-900/95">
        <Timeline
          keyframes={keyframes}
          duration={element.duration}
          playheadMs={playheadMs}
          playing={playing}
          selectedIndex={selectedKeyframeIndex}
          onPlayheadChange={setPlayheadMs}
          onPlayingChange={setPlaying}
          onSelectKeyframe={setSelectedKeyframeIndex}
          onAddKeyframe={addKeyframe}
          onRemoveKeyframe={removeKeyframe}
        />
      </div>
    </div>
  )
}
