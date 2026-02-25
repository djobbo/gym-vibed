import { useState, useCallback, useMemo } from "react"
import type {
  Element,
  Apparatus,
  Difficulty,
  SupportConfig,
  GripState,
  BarAngleRange,
  JointAngles,
} from "@gym/elements-db"
import { ALL_APPARATUS, APPARATUS_LABELS, apparatusNeedsBar, gripFromSupport } from "@gym/elements-db"
import { getHangingPositions, getStandingPositions } from "@gym/gymnast-body"

// ─── Constants ──────────────────────────────────────────

const DIFFICULTIES: ReadonlyArray<Difficulty> = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I",
]

const DIFFICULTY_COLORS: Record<string, string> = {
  A: "bg-green-800", B: "bg-green-700", C: "bg-yellow-700",
  D: "bg-orange-700", E: "bg-red-700", F: "bg-red-800",
  G: "bg-purple-700", H: "bg-purple-800", I: "bg-pink-800",
}

const SUPPORT_TYPES = [
  { value: "stand", label: "Stand" },
  { value: "hang", label: "Hang" },
  { value: "support", label: "Support" },
  { value: "flight", label: "Flight" },
] as const

const GRIP_OPTIONS: ReadonlyArray<GripState> = ["both", "left", "right", "none"]

// ─── Helpers ────────────────────────────────────────────

const toDeg = (r: number) => Math.round((r * 180) / Math.PI)
const toRad = (d: number) => (d * Math.PI) / 180

function toKebabCase(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

// ─── Draft Types ────────────────────────────────────────

interface DraftPhase {
  name: string
  symmetric: boolean
  neck: number
  shoulderL: number
  shoulderR: number
  elbowL: number
  elbowR: number
  hipL: number
  hipR: number
  kneeL: number
  kneeR: number
  stiffness: number
  damping: number
  support: SupportConfig
  durationMs: number
  expanded: boolean
}

function createDefaultPhase(idx: number): DraftPhase {
  return {
    name: `keyframe-${idx + 1}`,
    symmetric: true,
    neck: 0, shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0,
    hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
    stiffness: 200, damping: 50,
    support: { type: "stand" } as SupportConfig,
    durationMs: 500,
    expanded: true,
  }
}

function draftToJoints(d: DraftPhase): JointAngles {
  const joints: JointAngles = {
    "shoulder-L": d.shoulderL,
    "shoulder-R": d.shoulderR,
    "elbow-L": d.elbowL,
    "elbow-R": d.elbowR,
    "hip-L": d.hipL,
    "hip-R": d.hipR,
    "knee-L": d.kneeL,
    "knee-R": d.kneeR,
  }
  if (d.neck !== 0) joints["neck"] = d.neck
  return joints
}

function defaultRootPosition(apparatus: Apparatus): [number, number, number] {
  const needsBar = apparatusNeedsBar(apparatus)
  const positions = needsBar ? getHangingPositions(2.8) : getStandingPositions()
  const root = positions["torso-upper"] ?? [0, 0, 0]
  return [root[0], root[1], root[2]]
}

// ─── Slider ─────────────────────────────────────────────

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: (v: number) => string
}) {
  const display = format ? format(value) : String(value)
  return (
    <label className="flex items-center gap-2 text-xs">
      <span className="w-16 shrink-0 text-zinc-500">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-1 accent-blue-500 cursor-pointer"
      />
      <span className="w-14 text-right font-mono text-zinc-300 text-[11px]">
        {display}
      </span>
    </label>
  )
}

// ─── Pose Preview (SVG Stick Figure) ────────────────────

function PosePreview({ phase }: { phase: DraftPhase }) {
  const cx = 50
  const hipCy = 55
  const torsoLen = 22
  const upperArmLen = 14
  const forearmLen = 12
  const upperLegLen = 17
  const lowerLegLen = 15
  const headR = 5

  const neckCy = hipCy - torsoLen
  const headCy = neckCy - headR - 2

  function limb(shoulder: number, elbow: number, hip: number, knee: number) {
    const armDir = Math.PI / 2 - shoulder
    const eX = cx + upperArmLen * Math.cos(armDir)
    const eY = neckCy + upperArmLen * Math.sin(armDir)
    const fDir = armDir + elbow
    const hX = eX + forearmLen * Math.cos(fDir)
    const hY = eY + forearmLen * Math.sin(fDir)

    const legDir = Math.PI / 2 + hip
    const kX = cx + upperLegLen * Math.cos(legDir)
    const kY = hipCy + upperLegLen * Math.sin(legDir)
    const llDir = legDir + knee
    const fkX = kX + lowerLegLen * Math.cos(llDir)
    const fkY = kY + lowerLegLen * Math.sin(llDir)
    return { eX, eY, hX, hY, kX, kY, fkX, fkY }
  }

  const left = limb(phase.shoulderL, phase.elbowL, phase.hipL, phase.kneeL)

  const showRight = !phase.symmetric && (
    phase.shoulderL !== phase.shoulderR ||
    phase.elbowL !== phase.elbowR ||
    phase.hipL !== phase.hipR ||
    phase.kneeL !== phase.kneeR
  )
  const right = showRight
    ? limb(phase.shoulderR, phase.elbowR, phase.hipR, phase.kneeR)
    : null

  return (
    <svg viewBox="0 0 100 120" className="w-20 h-24 shrink-0">
      <circle cx={cx} cy={headCy} r={headR} fill="none" stroke="#71717a" strokeWidth="1.5" />
      <line x1={cx} y1={neckCy} x2={cx} y2={hipCy} stroke="#71717a" strokeWidth="2" />
      {/* Left / main limbs */}
      <line x1={cx} y1={neckCy} x2={left.eX} y2={left.eY} stroke="#60a5fa" strokeWidth="1.5" />
      <line x1={left.eX} y1={left.eY} x2={left.hX} y2={left.hY} stroke="#60a5fa" strokeWidth="1.5" />
      <line x1={cx} y1={hipCy} x2={left.kX} y2={left.kY} stroke="#34d399" strokeWidth="1.5" />
      <line x1={left.kX} y1={left.kY} x2={left.fkX} y2={left.fkY} stroke="#34d399" strokeWidth="1.5" />
      {/* Right limbs (asymmetric) */}
      {right && (
        <>
          <line x1={cx} y1={neckCy} x2={right.eX} y2={right.eY} stroke="#818cf8" strokeWidth="1" strokeDasharray="3 2" />
          <line x1={right.eX} y1={right.eY} x2={right.hX} y2={right.hY} stroke="#818cf8" strokeWidth="1" strokeDasharray="3 2" />
          <line x1={cx} y1={hipCy} x2={right.kX} y2={right.kY} stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 2" />
          <line x1={right.kX} y1={right.kY} x2={right.fkX} y2={right.fkY} stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 2" />
        </>
      )}
      {/* Joint dots */}
      <circle cx={cx} cy={neckCy} r="2" fill="#71717a" />
      <circle cx={cx} cy={hipCy} r="2" fill="#71717a" />
      <circle cx={left.eX} cy={left.eY} r="1.5" fill="#60a5fa" />
      <circle cx={left.kX} cy={left.kY} r="1.5" fill="#34d399" />
    </svg>
  )
}

// ─── Support Editor ─────────────────────────────────────

function SupportEditor({
  value,
  onChange,
  label,
}: {
  value: SupportConfig
  onChange: (v: SupportConfig) => void
  label: string
}) {
  const supportType = value.type
  const grip = (supportType === "hang" || supportType === "support")
    ? (value as { grip: GripState }).grip
    : "both"

  return (
    <div className="space-y-1.5">
      <span className="text-[11px] text-zinc-500">{label}</span>
      <div className="flex flex-wrap gap-1">
        {SUPPORT_TYPES.map((st) => (
          <button
            key={st.value}
            type="button"
            onClick={() => {
              if (st.value === "hang") onChange({ type: "hang", grip: "both" } as SupportConfig)
              else if (st.value === "support") onChange({ type: "support", grip: "both" } as SupportConfig)
              else if (st.value === "stand") onChange({ type: "stand" } as SupportConfig)
              else onChange({ type: "flight" } as SupportConfig)
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              supportType === st.value
                ? "bg-blue-600 text-white"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>
      {(supportType === "hang" || supportType === "support") && (
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-zinc-500 mr-1">Grip:</span>
          {GRIP_OPTIONS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                if (supportType === "hang") onChange({ type: "hang", grip: g } as SupportConfig)
                else onChange({ type: "support", grip: g } as SupportConfig)
              }}
              className={`px-1.5 py-0.5 rounded text-[10px] transition-colors ${
                grip === g
                  ? "bg-emerald-700 text-white"
                  : "bg-zinc-800 text-zinc-500 hover:bg-zinc-700"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Phase Card ─────────────────────────────────────────

function PhaseCard({
  phase,
  index,
  onChange,
  onRemove,
  canRemove,
  onMoveUp,
  onMoveDown,
}: {
  phase: DraftPhase
  index: number
  onChange: (phase: DraftPhase) => void
  onRemove: () => void
  canRemove: boolean
  onMoveUp?: () => void
  onMoveDown?: () => void
}) {
  const update = useCallback(
    (patch: Partial<DraftPhase>) => onChange({ ...phase, ...patch }),
    [phase, onChange],
  )

  const setSymAngle = useCallback(
    (joint: string, angle: number) => {
      if (joint === "neck") update({ neck: angle })
      else if (joint === "shoulder") update({ shoulderL: angle, shoulderR: angle })
      else if (joint === "elbow") update({ elbowL: angle, elbowR: angle })
      else if (joint === "hip") update({ hipL: angle, hipR: angle })
      else if (joint === "knee") update({ kneeL: angle, kneeR: angle })
    },
    [update],
  )

  const supportLabel = phase.support.type === "hang" || phase.support.type === "support"
    ? `${phase.support.type} (${(phase.support as { grip: string }).grip})`
    : phase.support.type

  return (
    <div className="border border-zinc-800 rounded-lg overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => update({ expanded: !phase.expanded })}
        className="w-full flex items-center gap-2 px-3 py-2 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
      >
        <span className="text-[10px] text-zinc-500 w-3">
          {phase.expanded ? "▼" : "▶"}
        </span>
        <span className="text-[10px] font-mono text-zinc-500 w-4">{index + 1}</span>
        <span className="text-sm text-zinc-200 flex-1 truncate">{phase.name}</span>
        <span className="text-[10px] text-zinc-500">{supportLabel}</span>
      </button>

      {/* Expanded body */}
      {phase.expanded && (
        <div className="p-3 space-y-3 border-t border-zinc-800/60">
          {/* Phase name */}
          <input
            type="text"
            value={phase.name}
            onChange={(e) => update({ name: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200"
            placeholder="Phase name"
          />

          {/* Support */}
          <SupportEditor
            value={phase.support}
            onChange={(support) => update({ support })}
            label="Support"
          />

          <Slider
            label="Duration (ms)"
            value={phase.durationMs}
            min={50}
            max={5000}
            step={50}
            onChange={(durationMs) => update({ durationMs })}
            format={(v) => `${v}ms`}
          />

          {/* Pose section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-zinc-500">Pose</span>
              <label className="flex items-center gap-1.5 text-[10px] text-zinc-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={phase.symmetric}
                  onChange={(e) => {
                    if (e.target.checked) {
                      update({
                        symmetric: true,
                        shoulderR: phase.shoulderL,
                        elbowR: phase.elbowL,
                        hipR: phase.hipL,
                        kneeR: phase.kneeL,
                      })
                    } else {
                      update({ symmetric: false })
                    }
                  }}
                  className="accent-blue-500"
                />
                Symmetric
              </label>
            </div>

            <div className="flex gap-3">
              <PosePreview phase={phase} />
              <div className="flex-1 space-y-1">
                {phase.symmetric ? (
                  <>
                    <Slider label="Shoulder" value={toDeg(phase.shoulderL)} min={-180} max={180} step={1} onChange={(d) => setSymAngle("shoulder", toRad(d))} format={(v) => `${v}°`} />
                    <Slider label="Elbow" value={toDeg(phase.elbowL)} min={-180} max={180} step={1} onChange={(d) => setSymAngle("elbow", toRad(d))} format={(v) => `${v}°`} />
                    <Slider label="Hip" value={toDeg(phase.hipL)} min={-180} max={180} step={1} onChange={(d) => setSymAngle("hip", toRad(d))} format={(v) => `${v}°`} />
                    <Slider label="Knee" value={toDeg(phase.kneeL)} min={-180} max={180} step={1} onChange={(d) => setSymAngle("knee", toRad(d))} format={(v) => `${v}°`} />
                    <Slider label="Neck" value={toDeg(phase.neck)} min={-90} max={90} step={1} onChange={(d) => setSymAngle("neck", toRad(d))} format={(v) => `${v}°`} />
                  </>
                ) : (
                  <>
                    <div className="text-[10px] text-blue-400 font-medium">Left</div>
                    <Slider label="Shoulder" value={toDeg(phase.shoulderL)} min={-180} max={180} step={1} onChange={(d) => update({ shoulderL: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Elbow" value={toDeg(phase.elbowL)} min={-180} max={180} step={1} onChange={(d) => update({ elbowL: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Hip" value={toDeg(phase.hipL)} min={-180} max={180} step={1} onChange={(d) => update({ hipL: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Knee" value={toDeg(phase.kneeL)} min={-180} max={180} step={1} onChange={(d) => update({ kneeL: toRad(d) })} format={(v) => `${v}°`} />
                    <div className="text-[10px] text-purple-400 font-medium mt-2">Right</div>
                    <Slider label="Shoulder" value={toDeg(phase.shoulderR)} min={-180} max={180} step={1} onChange={(d) => update({ shoulderR: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Elbow" value={toDeg(phase.elbowR)} min={-180} max={180} step={1} onChange={(d) => update({ elbowR: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Hip" value={toDeg(phase.hipR)} min={-180} max={180} step={1} onChange={(d) => update({ hipR: toRad(d) })} format={(v) => `${v}°`} />
                    <Slider label="Knee" value={toDeg(phase.kneeR)} min={-180} max={180} step={1} onChange={(d) => update({ kneeR: toRad(d) })} format={(v) => `${v}°`} />
                    <div className="text-[10px] text-zinc-400 font-medium mt-2">Neck</div>
                    <Slider label="Neck" value={toDeg(phase.neck)} min={-90} max={90} step={1} onChange={(d) => update({ neck: toRad(d) })} format={(v) => `${v}°`} />
                  </>
                )}

                <div className="border-t border-zinc-800 pt-2 mt-2 space-y-1">
                  <Slider label="Stiffness" value={phase.stiffness} min={50} max={800} step={10} onChange={(v) => update({ stiffness: v })} />
                  <Slider label="Damping" value={phase.damping} min={10} max={200} step={5} onChange={(v) => update({ damping: v })} />
                </div>
              </div>
            </div>
          </div>

          {/* Phase actions */}
          <div className="flex items-center gap-2 pt-1 border-t border-zinc-800/60">
            {onMoveUp && (
              <button type="button" onClick={onMoveUp} className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors">
                ↑ Move up
              </button>
            )}
            {onMoveDown && (
              <button type="button" onClick={onMoveDown} className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors">
                ↓ Move down
              </button>
            )}
            <div className="flex-1" />
            {canRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="text-[10px] text-zinc-600 hover:text-red-400 transition-colors"
              >
                Remove phase
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Section Header ─────────────────────────────────────

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
      {children}
    </h3>
  )
}

// ─── Bar Angle Range Editor ─────────────────────────────

function BarAngleRangeEditor({
  min,
  max,
  onMinChange,
  onMaxChange,
}: {
  min: number
  max: number
  onMinChange: (v: number) => void
  onMaxChange: (v: number) => void
}) {
  return (
    <div className="space-y-1">
      <Slider label="Min angle" value={toDeg(min)} min={-180} max={180} step={1} onChange={(d) => onMinChange(toRad(d))} format={(v) => `${v}°`} />
      <Slider label="Max angle" value={toDeg(max)} min={-180} max={180} step={1} onChange={(d) => onMaxChange(toRad(d))} format={(v) => `${v}°`} />
    </div>
  )
}

// ─── Main Component ─────────────────────────────────────

interface ElementCreatorProps {
  onSave: (element: Element) => void
  onClose: () => void
  selectedApparatus: Apparatus
}

export function ElementCreator({ onSave, onClose, selectedApparatus }: ElementCreatorProps) {
  const [name, setName] = useState("")
  const [figCode, setFigCode] = useState("")
  const [difficulty, setDifficulty] = useState<Difficulty>("A")
  const [apparatus, setApparatus] = useState<Apparatus>(selectedApparatus)
  const [description, setDescription] = useState("")
  const [phases, setPhases] = useState<DraftPhase[]>([createDefaultPhase(0)])

  const [entrySupport, setEntrySupport] = useState<SupportConfig>({ type: "stand" } as SupportConfig)
  const [entryAngleMin, setEntryAngleMin] = useState(-Math.PI)
  const [entryAngleMax, setEntryAngleMax] = useState(Math.PI)
  const [exitSupport, setExitSupport] = useState<SupportConfig>({ type: "stand" } as SupportConfig)
  const [exitAngleMin, setExitAngleMin] = useState(-Math.PI)
  const [exitAngleMax, setExitAngleMax] = useState(Math.PI)

  const generatedId = useMemo(
    () => toKebabCase(name) ? `custom-${toKebabCase(name)}` : "",
    [name],
  )

  const updatePhase = useCallback((idx: number, phase: DraftPhase) => {
    setPhases((ps) => ps.map((p, i) => (i === idx ? phase : p)))
  }, [])

  const addPhase = useCallback(() => {
    setPhases((ps) => [...ps, createDefaultPhase(ps.length)])
  }, [])

  const removePhase = useCallback((idx: number) => {
    setPhases((ps) => ps.filter((_, i) => i !== idx))
  }, [])

  const movePhase = useCallback((from: number, to: number) => {
    setPhases((ps) => {
      const arr = [...ps]
      const [item] = arr.splice(from, 1)
      arr.splice(to, 0, item)
      return arr
    })
  }, [])

  const canSave = name.trim().length > 0 && phases.length > 0

  const handleSave = useCallback(() => {
    if (!canSave) return
    const id = generatedId || `custom-${Date.now()}`
    const rootPos = defaultRootPosition(apparatus)
    let time = 0
    const keyframes = phases.map((p) => {
      const kf = {
        time,
        rootPosition: rootPos,
        rootRotation: 0,
        joints: draftToJoints(p),
        grip: gripFromSupport(p.support),
      }
      time += p.durationMs
      return kf
    })
    const duration = time
    const element: Element = {
      id,
      name: name.trim(),
      figCode: figCode.trim() || "-",
      difficulty,
      apparatus,
      description: description.trim(),
      duration,
      keyframes,
      interpolation: "linear",
      entryCondition: {
        support: entrySupport,
        barAngleRange: [entryAngleMin, entryAngleMax] as BarAngleRange,
      },
      exitState: {
        support: exitSupport,
        barAngleRange: [exitAngleMin, exitAngleMax] as BarAngleRange,
      },
    }
    onSave(element)
  }, [canSave, generatedId, name, figCode, difficulty, apparatus, description, phases, entrySupport, entryAngleMin, entryAngleMax, exitSupport, exitAngleMin, exitAngleMax, onSave])

  return (
    <div className="absolute top-0 right-0 w-[420px] h-full bg-zinc-900/95 backdrop-blur-lg border-l border-zinc-800 flex flex-col z-10">
      {/* Header */}
      <div className="p-3 border-b border-zinc-800 flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors"
        >
          ← Back
        </button>
        <h2 className="text-sm font-semibold text-zinc-200 uppercase tracking-wide flex-1">
          Create Element
        </h2>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* ── Basic Info ── */}
        <div className="p-3 space-y-2.5 border-b border-zinc-800">
          <SectionHeader>Basic Info</SectionHeader>

          <div>
            <label className="block text-[10px] text-zinc-500 mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm text-zinc-200 placeholder-zinc-600"
              placeholder="e.g. Standing Back Tuck"
            />
          </div>

          {generatedId && (
            <p className="text-[10px] text-zinc-600 font-mono">
              ID: {generatedId}
            </p>
          )}

          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-[10px] text-zinc-500 mb-1">FIG Code</label>
              <input
                type="text"
                value={figCode}
                onChange={(e) => setFigCode(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200 placeholder-zinc-600"
                placeholder="e.g. I.11"
              />
            </div>
            <div className="w-24">
              <label className="block text-[10px] text-zinc-500 mb-1">Difficulty</label>
              <div className="flex flex-wrap gap-0.5">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`w-5 h-5 rounded text-[9px] font-bold flex items-center justify-center text-white transition-opacity ${
                      DIFFICULTY_COLORS[d]
                    } ${difficulty === d ? "ring-1 ring-white" : "opacity-50 hover:opacity-80"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-zinc-500 mb-1">Apparatus</label>
            <div className="flex flex-wrap gap-1">
              {ALL_APPARATUS.map((ap) => (
                <button
                  key={ap}
                  type="button"
                  onClick={() => setApparatus(ap)}
                  className={`px-2 py-1 rounded text-[10px] font-medium transition-colors ${
                    apparatus === ap
                      ? "bg-blue-600 text-white"
                      : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                  }`}
                >
                  {APPARATUS_LABELS[ap]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-zinc-500 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200 placeholder-zinc-600 resize-none"
              placeholder="Short description of the element"
            />
          </div>
        </div>

        {/* ── Entry Condition ── */}
        <div className="p-3 space-y-2 border-b border-zinc-800">
          <SectionHeader>Entry Condition</SectionHeader>
          <SupportEditor value={entrySupport} onChange={setEntrySupport} label="Entry support" />
          <BarAngleRangeEditor
            min={entryAngleMin}
            max={entryAngleMax}
            onMinChange={setEntryAngleMin}
            onMaxChange={setEntryAngleMax}
          />
        </div>

        {/* ── Phases ── */}
        <div className="p-3 space-y-2 border-b border-zinc-800">
          <div className="flex items-center justify-between">
            <SectionHeader>
              Phases ({phases.length})
            </SectionHeader>
            <button
              type="button"
              onClick={addPhase}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              + Add phase
            </button>
          </div>

          <div className="space-y-2">
            {phases.map((phase, i) => (
              <PhaseCard
                key={i}
                phase={phase}
                index={i}
                onChange={(p) => updatePhase(i, p)}
                onRemove={() => removePhase(i)}
                canRemove={phases.length > 1}
                onMoveUp={i > 0 ? () => movePhase(i, i - 1) : undefined}
                onMoveDown={i < phases.length - 1 ? () => movePhase(i, i + 1) : undefined}
              />
            ))}
          </div>
        </div>

        {/* ── Exit State ── */}
        <div className="p-3 space-y-2 border-b border-zinc-800">
          <SectionHeader>Exit State</SectionHeader>
          <SupportEditor value={exitSupport} onChange={setExitSupport} label="Exit support" />
          <BarAngleRangeEditor
            min={exitAngleMin}
            max={exitAngleMax}
            onMinChange={setExitAngleMin}
            onMaxChange={setExitAngleMax}
          />
        </div>

        {/* Bottom padding for scroll */}
        <div className="h-4" />
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-zinc-800 bg-zinc-900/80">
        <button
          type="button"
          onClick={handleSave}
          disabled={!canSave}
          className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white text-sm font-semibold transition-colors"
        >
          Create Element
        </button>
      </div>
    </div>
  )
}
