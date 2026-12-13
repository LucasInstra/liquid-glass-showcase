import { useEffect, useReducer, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

import { Field, FieldLabel } from '@ui-sdk/react/field'

import {
  GLOW,
  COHESION,
  GOOEY,
  LIGHT,
  MENU,
  MIRROR,
  MORPH,
  PULL,
  SPRINGS,
  glassTempo,
  setGlassTempo,
  type GlassTempo,
} from '@/components/liquid-glass/engine'
import { sliderOptics, stepSpring } from '@/components/liquid-glass/controls/glass/physics'
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupText,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabs,
  type GlassButtonGroupSize,
  type GlassButtonSize,
} from '@/components/liquid-glass'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { copyText } from './clipboard'
import { ChromeButton, DemoLabel, Stage, ViewHeader, wait, type Glow } from './ui'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCopy,
  IconDice,
  IconPlay,
  IconRedo,
  IconRefresh,
  IconUndo,
} from './icons'

type SpringKnobs = { omega: number; zeta: number }
type LabTab = 'motion' | 'light' | 'popups' | 'optics' | 'stage'
type LabBackdrop = 'grid' | 'mesh' | 'stripes' | 'motion' | 'light'
type LabScene = 'core' | 'interactive' | 'surfaces'
type LabPresetId = 'default' | 'snappy' | 'syrup' | 'crystal' | 'neon'

const scenes: { id: LabScene; label: string }[] = [
  { id: 'core', label: 'Core' },
  { id: 'interactive', label: 'Interactive' },
  { id: 'surfaces', label: 'Surfaces' },
]

const springs = SPRINGS as unknown as Record<'press' | 'hoverX' | 'hoverY', SpringKnobs>

const speedOptions = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'pickup', label: 'Pickup' },
]

type LabPalette = {
  name: string
  accent: string
  secondary: string
  button: string
  glow: Glow
}

const palettes: readonly LabPalette[] = [
  { name: 'Sky', accent: '#38bdf8', secondary: '#a855f7', button: 'bg-sky-600 text-white', glow: 'blue' },
  { name: 'Emerald', accent: '#34d399', secondary: '#22d3ee', button: 'bg-emerald-600 text-white', glow: 'emerald' },
  { name: 'Rose', accent: '#fb7185', secondary: '#a855f7', button: 'bg-rose-600 text-white', glow: 'rose' },
  { name: 'Violet', accent: '#a78bfa', secondary: '#38bdf8', button: 'bg-violet-600 text-white', glow: 'violet' },
  { name: 'Amber', accent: '#fbbf24', secondary: '#f43f5e', button: 'bg-amber-500 text-neutral-950', glow: 'amber' },
  { name: 'Cyan', accent: '#22d3ee', secondary: '#818cf8', button: 'bg-cyan-600 text-white', glow: 'cyan' },
  { name: 'Fuchsia', accent: '#e879f9', secondary: '#38bdf8', button: 'bg-fuchsia-600 text-white', glow: 'violet' },
  { name: 'Lime', accent: '#a3e635', secondary: '#22d3ee', button: 'bg-lime-500 text-neutral-950', glow: 'emerald' },
]

const backdrops: { id: LabBackdrop; label: string }[] = [
  { id: 'grid', label: 'Grid' },
  { id: 'mesh', label: 'Mesh' },
  { id: 'stripes', label: 'Stripes' },
  { id: 'motion', label: 'Motion' },
  { id: 'light', label: 'Light' },
]

const presets: { id: LabPresetId; label: string; hint: string }[] = [
  { id: 'default', label: 'Default', hint: 'Official kit constants' },
  { id: 'snappy', label: 'Snappy', hint: 'Quick tempo, tight springs' },
  { id: 'syrup', label: 'Syrup', hint: 'Viscous pull & gooey neck' },
  { id: 'crystal', label: 'Crystal', hint: 'High refraction & dispersion' },
  { id: 'neon', label: 'Neon', hint: 'Boosted light & press halo' },
]

const buttonSizes = ['sm', 'md', 'lg', 'xl'] as const
const groupSizes = ['sm', 'md', 'lg'] as const
const sliderSizes = ['sm', 'md', 'lg', 'xl'] as const

const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]

const hexToRgba = (hex: string, alpha: number) => {
  const value = hex.replace('#', '')
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

const tabs: { id: LabTab; label: string; hint: string }[] = [
  { id: 'motion', label: 'Motion', hint: 'Timing, pull, cohesion and springs' },
  { id: 'light', label: 'Light', hint: 'The pointer light and the press glow' },
  { id: 'popups', label: 'Popups', hint: 'The stretch, the neck and the morph' },
  { id: 'optics', label: 'Optics', hint: 'The lens inside the slider, switch and checkbox' },
  { id: 'stage', label: 'Stage', hint: 'Palette, backdrop, sizes, materials and popover placement' },
]

const rand = (min: number, max: number, step = 0.01) => {
  const value = min + Math.random() * (max - min)
  return Number((Math.round(value / step) * step).toFixed(2))
}

const initial = {
  glow: { ...GLOW },
  light: { ...LIGHT },
  mirror: { ...MIRROR },
  pull: { ...PULL },
  cohesion: { ...COHESION },
  gooey: { ...GOOEY },
  menu: { ...MENU },
  morph: { ...MORPH },
  press: { ...SPRINGS.press },
  hoverX: { ...SPRINGS.hoverX },
  hoverY: { ...SPRINGS.hoverY },
  optics: { ...sliderOptics },
}

function diffGroup<T extends Record<string, number | boolean>>(current: T, base: T): Partial<T> {
  const diff: Partial<T> = {}
  for (const key of Object.keys(base) as (keyof T)[]) {
    const a = current[key]
    const b = base[key]
    if (typeof a === 'number' && typeof b === 'number') {
      if (Math.abs(a - b) > 1e-6) diff[key] = a
    } else if (a !== b) {
      diff[key] = a
    }
  }
  return diff
}

function isGroupModified<T extends Record<string, number | boolean>>(current: T, base: T) {
  return Object.keys(diffGroup(current, base)).length > 0
}

function restoreDefaults() {
  Object.assign(GLOW, initial.glow)
  Object.assign(LIGHT, initial.light)
  Object.assign(MIRROR, initial.mirror)
  Object.assign(PULL, initial.pull)
  Object.assign(COHESION, initial.cohesion)
  Object.assign(GOOEY, initial.gooey)
  Object.assign(MENU, initial.menu)
  Object.assign(MORPH, initial.morph)
  Object.assign(springs.press, initial.press)
  Object.assign(springs.hoverX, initial.hoverX)
  Object.assign(springs.hoverY, initial.hoverY)
  Object.assign(sliderOptics, initial.optics)
  setGlassTempo('default')
}

type EngineSnapshot = {
  tempo: GlassTempo
  glow: typeof initial.glow
  light: typeof initial.light
  mirror: typeof initial.mirror
  pull: typeof initial.pull
  cohesion: typeof initial.cohesion
  gooey: typeof initial.gooey
  menu: typeof initial.menu
  morph: typeof initial.morph
  press: SpringKnobs
  hoverX: SpringKnobs
  hoverY: SpringKnobs
  optics: typeof initial.optics
}

function captureSnapshot(tempo: GlassTempo): EngineSnapshot {
  return {
    tempo,
    glow: { ...GLOW },
    light: { ...LIGHT },
    mirror: { ...MIRROR },
    pull: { ...PULL },
    cohesion: { ...COHESION },
    gooey: { ...GOOEY },
    menu: { ...MENU },
    morph: { ...MORPH },
    press: { ...springs.press },
    hoverX: { ...springs.hoverX },
    hoverY: { ...springs.hoverY },
    optics: { ...sliderOptics },
  }
}

function applySnapshot(snap: EngineSnapshot) {
  Object.assign(GLOW, snap.glow)
  Object.assign(LIGHT, snap.light)
  Object.assign(MIRROR, snap.mirror)
  Object.assign(PULL, snap.pull)
  Object.assign(COHESION, snap.cohesion)
  Object.assign(GOOEY, snap.gooey)
  Object.assign(MENU, snap.menu)
  Object.assign(MORPH, snap.morph)
  Object.assign(springs.press, snap.press)
  Object.assign(springs.hoverX, snap.hoverX)
  Object.assign(springs.hoverY, snap.hoverY)
  Object.assign(sliderOptics, snap.optics)
  setGlassTempo(snap.tempo)
}

function assignKnownNumbers<T extends Record<string, number | boolean>>(
  target: T,
  source: unknown,
) {
  if (!source || typeof source !== 'object') return
  const src = source as Record<string, unknown>
  for (const key of Object.keys(target) as (keyof T)[]) {
    const val = src[key as string]
    if (typeof target[key] === 'number' && typeof val === 'number' && Number.isFinite(val)) {
      target[key] = val as T[keyof T]
    } else if (typeof target[key] === 'boolean' && typeof val === 'boolean') {
      target[key] = val as T[keyof T]
    }
  }
}

function applyConfigObject(raw: unknown): GlassTempo | null {
  if (!raw || typeof raw !== 'object') return null
  const cfg = raw as Record<string, unknown>
  assignKnownNumbers(PULL, cfg.PULL)
  assignKnownNumbers(COHESION, cfg.COHESION)
  assignKnownNumbers(LIGHT, cfg.LIGHT)
  assignKnownNumbers(MIRROR, cfg.MIRROR)
  assignKnownNumbers(GLOW, cfg.GLOW)
  assignKnownNumbers(GOOEY, cfg.GOOEY)
  assignKnownNumbers(MENU, cfg.MENU)
  assignKnownNumbers(MORPH, cfg.MORPH)
  assignKnownNumbers(sliderOptics, cfg.sliderOptics)
  if (cfg.SPRINGS && typeof cfg.SPRINGS === 'object') {
    const sp = cfg.SPRINGS as Record<string, unknown>
    assignKnownNumbers(springs.press, sp.press)
    assignKnownNumbers(springs.hoverX, sp.hoverX)
    assignKnownNumbers(springs.hoverY, sp.hoverY)
  }
  if (cfg.tempo === 'quick' || cfg.tempo === 'default') {
    setGlassTempo(cfg.tempo)
    return cfg.tempo
  }
  return null
}

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function decodeBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4)
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function SpringCurve({
  press,
  hoverX,
  hoverY,
}: {
  press: SpringKnobs
  hoverX: SpringKnobs
  hoverY: SpringKnobs
}) {
  const w = 260
  const h = 86
  const padX = 8
  const padTop = 10
  const padBottom = 12
  const baselineY = h - padBottom
  const targetY = padTop + (baselineY - padTop) * 0.32

  const samplePath = (knobs: SpringKnobs) => {
    const state = { x: 0, v: 0 }
    const steps = 110
    const dt = 1 / 100
    const pts: string[] = []
    for (let i = 0; i <= steps; i++) {
      const px = padX + (i / steps) * (w - padX * 2)
      const clamped = Math.max(-0.2, Math.min(1.5, state.x))
      const py = baselineY - clamped * (baselineY - targetY)
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`)
      stepSpring(state, 1, knobs.omega, knobs.zeta, dt)
    }
    return pts.join(' ')
  }

  return (
    <div className="rounded-lg border border-white/[0.06] bg-black/30 p-2.5">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-[86px] w-full overflow-visible" aria-hidden>
        <line
          x1={padX}
          y1={targetY}
          x2={w - padX}
          y2={targetY}
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="3 3"
          strokeWidth={1}
        />
        <line
          x1={padX}
          y1={baselineY}
          x2={w - padX}
          y2={baselineY}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={1}
        />
        <path d={samplePath(hoverY)} fill="none" stroke="#34d399" strokeWidth={1.5} opacity={0.8} />
        <path d={samplePath(hoverX)} fill="none" stroke="#a78bfa" strokeWidth={1.5} opacity={0.85} />
        <path d={samplePath(press)} fill="none" stroke="#38bdf8" strokeWidth={2} />
      </svg>
      <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-white/45">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-blue-500" />
            Press
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-violet-400" />
            Hover X
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Hover Y
          </span>
        </div>
        <span>1.1s response</span>
      </div>
    </div>
  )
}

function Panel({
  title,
  caption,
  hidden = false,
  modified = false,
  onReset,
  children,
}: {
  title: string
  caption: string
  hidden?: boolean
  modified?: boolean
  onReset?: () => void
  children: React.ReactNode
}) {
  return (
    <div
      className={`rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 ${
        hidden ? 'hidden' : ''
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="flex items-center gap-1.5 text-[13.5px] font-semibold text-white/80">
            {title}
            {modified && <span aria-hidden className="size-1.5 rounded-full bg-blue-400" />}
          </h2>
          <p className="mt-1 text-[12.5px] leading-snug text-white/45">{caption}</p>
        </div>
        {modified && onReset && (
          <button
            type="button"
            onClick={onReset}
            aria-label={`Reset ${title}`}
            title={`Reset ${title}`}
            className="inline-flex h-6 shrink-0 items-center gap-1 rounded-[6px] border border-white/[0.08] bg-white/[0.03] px-2 text-[11px] font-medium text-white/55 transition-colors hover:border-white/[0.16] hover:text-white"
          >
            <IconRefresh className="size-3" />
            Reset
          </button>
        )}
      </div>
      <div className="space-y-3.5">{children}</div>
    </div>
  )
}

function NumberControl({
  label,
  value,
  defaultValue,
  min,
  max,
  step,
  onChange,
  suffix = '',
  hint,
  disabled = false,
}: {
  label: string
  value: number
  defaultValue?: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  suffix?: string
  hint?: string
  disabled?: boolean
}) {
  const decimals = step >= 1 ? 0 : step >= 0.1 ? 1 : 2
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
  const isModified = defaultValue !== undefined && Math.abs(value - defaultValue) > 1e-6

  return (
    <div className={`transition-opacity ${disabled ? 'pointer-events-none opacity-40' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <span
          onDoubleClick={() => {
            if (!disabled && defaultValue !== undefined) onChange(defaultValue)
          }}
          title={isModified ? 'Double-click to reset' : undefined}
          className="inline-flex cursor-default items-center gap-1.5 text-[12.5px] font-medium text-white/75 select-none"
        >
          {label}
          {isModified && <span aria-hidden className="size-1.5 rounded-full bg-blue-400" />}
        </span>
        <div className="flex items-center gap-1.5">
          {isModified && defaultValue !== undefined && !disabled && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              aria-label={`Reset ${label} to default`}
              title="Reset to default"
              className="grid size-5 place-items-center rounded text-white/40 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <IconRefresh className="size-3" />
            </button>
          )}
          <span className="text-[11.5px] tabular-nums text-white/50">
            {value.toFixed(decimals)}
            {suffix}
          </span>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        className="lab-range mt-2 w-full"
        style={{ '--pct': `${pct}%` } as CSSProperties}
      />
      {hint && <span className="mt-1 block text-[12px] leading-snug text-white/45">{hint}</span>}
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  hint?: string
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-white/75">{label}</p>
        {hint && <p className="mt-0.5 text-[12px] leading-snug text-white/45">{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors ${
          checked ? 'border-blue-500/40 bg-sky-500/50' : 'border-white/10 bg-white/[0.06]'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-4' : ''
          }`}
        />
      </button>
    </div>
  )
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}) {
  return (
    <div>
      <p className="mb-1.5 text-[12.5px] font-medium text-white/75">{label}</p>
      <div
        className="grid gap-1 rounded-xl border border-white/10 bg-black/20 p-1"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={`h-7 rounded-lg text-[11.5px] font-medium capitalize transition-colors ${
              value === option
                ? 'bg-white/[0.1] text-white'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Lab() {
  const [, bump] = useReducer((n: number) => n + 1, 0)
  const [tempo, setTempo] = useState<GlassTempo>(glassTempo())
  const [tab, setTab] = useState<LabTab>('motion')
  const [preset, setPreset] = useState<LabPresetId | 'custom'>('default')
  const [backdrop, setBackdrop] = useState<LabBackdrop>('grid')
  const [scene, setScene] = useState<LabScene>('core')
  const [sceneTab, setSceneTab] = useState('day')
  const [volume, setVolume] = useState(62)
  const [switchOn, setSwitchOn] = useState(true)
  const [checkOn, setCheckOn] = useState(true)
  const [speed, setSpeed] = useState<string | null>('standard')
  const [palette, setPalette] = useState<LabPalette>(palettes[0])
  const [buttonSize, setButtonSize] = useState<GlassButtonSize>('lg')
  const [groupSize, setGroupSize] = useState<GlassButtonGroupSize>('lg')
  const [sliderSize, setSliderSize] = useState<(typeof sliderSizes)[number]>('lg')
  const [buttonGap, setButtonGap] = useState(12)
  const [primaryTinted, setPrimaryTinted] = useState(true)
  const [groupTinted, setGroupTinted] = useState(true)
  const [clearTint, setClearTint] = useState(0.6)
  const [sliderIcons, setSliderIcons] = useState(true)
  const [showValue, setShowValue] = useState(true)
  const [popoverOver, setPopoverOver] = useState<'center' | 'edge'>('center')
  const [popoverSide, setPopoverSide] = useState<'top' | 'bottom'>('bottom')
  const [popoverAlign, setPopoverAlign] = useState<'start' | 'center' | 'end'>('center')
  const [randomized, setRandomized] = useState(false)
  const [copiedConfig, setCopiedConfig] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [comparing, setComparing] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [importText, setImportText] = useState('')
  const [importError, setImportError] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const randomizeTimer = useRef<number | null>(null)
  const copyTimer = useRef<number | null>(null)
  const shareTimer = useRef<number | null>(null)
  const compareSnapshot = useRef<EngineSnapshot | null>(null)

  const change = (fn: () => void) => {
    fn()
    setPreset('custom')
    bump()
  }

  const changeTempo = (next: GlassTempo) => {
    setTempo(next)
    setGlassTempo(next)
    setPreset('custom')
    bump()
  }

  const reset = () => {
    restoreDefaults()
    setTempo('default')
    setPreset('default')
    setBackdrop('grid')
    setVolume(62)
    setSwitchOn(true)
    setCheckOn(true)
    setSpeed('standard')
    setPalette(palettes[0])
    setButtonSize('lg')
    setGroupSize('lg')
    setSliderSize('lg')
    setButtonGap(12)
    setPrimaryTinted(true)
    setGroupTinted(true)
    setClearTint(0.6)
    setSliderIcons(true)
    setShowValue(true)
    setPopoverOver('center')
    setPopoverSide('bottom')
    setPopoverAlign('center')
    setRandomized(false)
    bump()
  }

  const applyPreset = (id: LabPresetId) => {
    restoreDefaults()
    let nextTempo: GlassTempo = 'default'

    if (id === 'snappy') {
      nextTempo = 'quick'
      springs.press.omega = 28
      springs.press.zeta = 0.85
      springs.hoverX.omega = 26
      springs.hoverX.zeta = 0.72
      springs.hoverY.omega = 22
      springs.hoverY.zeta = 0.68
      PULL.reach = 3
      PULL.release = 0.2
      PULL.releaseBounce = 0.12
      GOOEY.openSpeed = 20
      GOOEY.openDamping = 0.92
      GOOEY.closeSpeed = 34
      MORPH.openSpeed = 42
    } else if (id === 'syrup') {
      PULL.on = true
      PULL.reach = 9.5
      PULL.resistance = 0.42
      PULL.release = 0.85
      PULL.releaseBounce = 0.52
      PULL.stretch = 0.72
      PULL.stretchMax = 0.26
      COHESION.on = true
      COHESION.reach = 2.1
      COHESION.light = 0.28
      springs.press.omega = 10
      springs.press.zeta = 0.36
      springs.hoverX.omega = 11
      springs.hoverX.zeta = 0.28
      springs.hoverY.omega = 9
      springs.hoverY.zeta = 0.24
      GOOEY.openSpeed = 7.5
      GOOEY.openDamping = 0.56
      GOOEY.neckSoftness = 68
      GOOEY.kick = 11
      setButtonGap(6)
    } else if (id === 'crystal') {
      sliderOptics.refraction = 58
      sliderOptics.restRefraction = 14
      sliderOptics.bevelWidth = 84
      sliderOptics.dispersion = 0.38
      sliderOptics.blurCenter = 0.1
      sliderOptics.blurEdge = 1.1
      sliderOptics.rimIntensity = 0.88
      sliderOptics.topReflection = 0.55
      sliderOptics.causticStrength = 0.24
      setPrimaryTinted(false)
      setClearTint(0.25)
      setBackdrop('stripes')
    } else if (id === 'neon') {
      LIGHT.on = true
      LIGHT.strength = 0.58
      LIGHT.press = 0.95
      GLOW.amount = 5.8
      GLOW.reach = 2.1
      GLOW.spread = 4.4
      GLOW.halo = 0.68
      setPalette(palettes[6]) // Fuchsia
      setBackdrop('mesh')
    }

    setTempo(nextTempo)
    setGlassTempo(nextTempo)
    setPreset(id)
    bump()
  }

  const randomize = () => {
    const nextTempo: GlassTempo = Math.random() > 0.5 ? 'quick' : 'default'

    setPalette(pick(palettes))
    setVolume(Math.round(rand(0, 100, 1)))
    setSpeed(pick([null, ...speedOptions.map((option) => option.value)]))
    setButtonSize(pick(buttonSizes))
    setGroupSize(pick(groupSizes))
    setSliderSize(pick(sliderSizes))
    setButtonGap(Math.round(rand(4, 20, 2)))
    setPrimaryTinted(Math.random() > 0.25)
    setGroupTinted(Math.random() > 0.3)
    setClearTint(rand(0.15, 0.9, 0.05))
    setSliderIcons(Math.random() > 0.5)
    setShowValue(Math.random() > 0.5)
    setPopoverOver(pick(['center', 'edge'] as const))
    setPopoverSide(pick(['top', 'bottom'] as const))
    setPopoverAlign(pick(['start', 'center', 'end'] as const))

    PULL.on = true
    PULL.reach = rand(2, 9, 0.5)
    PULL.resistance = rand(0.35, 0.75, 0.01)
    PULL.release = rand(0.3, 0.95, 0.05)
    PULL.releaseBounce = rand(0.15, 0.7, 0.01)
    PULL.stretch = rand(0.2, 0.8, 0.01)
    PULL.stretchMax = rand(0.06, 0.28, 0.01)

    COHESION.on = Math.random() > 0.2
    COHESION.reach = rand(0.6, 2, 0.05)
    COHESION.light = rand(0.02, 0.3, 0.01)

    LIGHT.on = true
    LIGHT.strength = rand(0.15, 0.52, 0.01)
    LIGHT.press = rand(0.55, 1, 0.01)
    LIGHT.rise = rand(0.12, 0.45, 0.01)
    LIGHT.fade = rand(0.22, 0.8, 0.01)

    GLOW.amount = rand(1.8, 5.6, 0.05)
    GLOW.reach = rand(0.9, 2.2, 0.05)
    GLOW.spread = rand(1.2, 4.2, 0.05)
    GLOW.hold = rand(0.1, 0.48, 0.01)
    GLOW.riseSpeed = rand(24, 85, 1)
    GLOW.fadeSpeed = rand(2.5, 9, 0.5)
    GLOW.halo = rand(0.08, 0.65, 0.01)

    springs.press.omega = rand(10, 24, 1)
    springs.press.zeta = rand(0.35, 0.95, 0.01)
    springs.hoverX.omega = rand(10, 24, 1)
    springs.hoverX.zeta = rand(0.25, 0.75, 0.01)
    springs.hoverY.omega = rand(8, 20, 1)
    springs.hoverY.zeta = rand(0.2, 0.7, 0.01)

    GOOEY.openSpeed = rand(6, 19, 0.5)
    GOOEY.openDamping = rand(0.55, 1.2, 0.01)
    GOOEY.closeSpeed = rand(12, 36, 0.5)
    GOOEY.neckSoftness = rand(20, 70, 1)
    GOOEY.kick = rand(2, 12, 0.5)
    MENU.open = rand(0.55, 1.35, 0.02)
    MENU.openBounce = rand(0.08, 0.35, 0.01)
    MENU.reach = rand(0.28, 0.7, 0.01)
    MENU.reachBounce = rand(0.2, 0.65, 0.01)
    MENU.size = rand(0.22, 0.55, 0.01)
    MENU.contentZoom = rand(0.08, 0.35, 0.01)
    MENU.contentBlur = rand(2, 12, 1)
    MIRROR.fade = rand(150, 1000, 50)
    MIRROR.line = rand(0.5, 1, 0.05)
    MIRROR.band = rand(0.35, 0.95, 0.05)
    MIRROR.gain = rand(1, 2.8, 0.1)
    MORPH.openSpeed = rand(15, 42, 1)
    MORPH.crossSpeed = rand(8, 25, 1)
    MORPH.drop = rand(20, 95, 1)
    MORPH.kick = rand(3, 14, 0.5)

    sliderOptics.refraction = rand(15, 58, 1)
    sliderOptics.restRefraction = rand(2, 16, 1)
    sliderOptics.bevelWidth = rand(30, 95, 1)
    sliderOptics.magnification = rand(-0.2, 0.25, 0.02)
    sliderOptics.dispersion = rand(0.02, 0.35, 0.01)
    sliderOptics.blurCenter = rand(0.15, 1.2, 0.05)
    sliderOptics.blurEdge = rand(1, 5, 0.1)
    sliderOptics.frostBlur = rand(2, 10, 0.5)
    sliderOptics.rimIntensity = rand(0.3, 0.85, 0.01)
    sliderOptics.topReflection = rand(0.1, 0.65, 0.01)
    sliderOptics.innerShading = rand(0.02, 0.35, 0.01)
    sliderOptics.causticStrength = rand(0.02, 0.25, 0.01)
    sliderOptics.shadowOpacity = rand(0.05, 0.3, 0.01)

    setTempo(nextTempo)
    setGlassTempo(nextTempo)
    setPreset('custom')
    setRandomized(true)
    if (randomizeTimer.current) window.clearTimeout(randomizeTimer.current)
    randomizeTimer.current = window.setTimeout(() => setRandomized(false), 1400)
    bump()
  }

  const diffs = {
    ...(tempo !== 'default' ? { tempo } : {}),
    ...(isGroupModified(PULL, initial.pull) ? { PULL: diffGroup(PULL, initial.pull) } : {}),
    ...(isGroupModified(COHESION, initial.cohesion)
      ? { COHESION: diffGroup(COHESION, initial.cohesion) }
      : {}),
    ...(isGroupModified(LIGHT, initial.light) ? { LIGHT: diffGroup(LIGHT, initial.light) } : {}),
    ...(isGroupModified(MIRROR, initial.mirror)
      ? { MIRROR: diffGroup(MIRROR, initial.mirror) }
      : {}),
    ...(isGroupModified(GLOW, initial.glow) ? { GLOW: diffGroup(GLOW, initial.glow) } : {}),
    ...(isGroupModified(springs.press, initial.press) ||
    isGroupModified(springs.hoverX, initial.hoverX) ||
    isGroupModified(springs.hoverY, initial.hoverY)
      ? {
          SPRINGS: {
            ...(isGroupModified(springs.press, initial.press)
              ? { press: diffGroup(springs.press, initial.press) }
              : {}),
            ...(isGroupModified(springs.hoverX, initial.hoverX)
              ? { hoverX: diffGroup(springs.hoverX, initial.hoverX) }
              : {}),
            ...(isGroupModified(springs.hoverY, initial.hoverY)
              ? { hoverY: diffGroup(springs.hoverY, initial.hoverY) }
              : {}),
          },
        }
      : {}),
    ...(isGroupModified(GOOEY, initial.gooey) ? { GOOEY: diffGroup(GOOEY, initial.gooey) } : {}),
    ...(isGroupModified(MENU, initial.menu) ? { MENU: diffGroup(MENU, initial.menu) } : {}),
    ...(isGroupModified(MORPH, initial.morph) ? { MORPH: diffGroup(MORPH, initial.morph) } : {}),
    ...(isGroupModified(sliderOptics, initial.optics)
      ? { sliderOptics: diffGroup(sliderOptics, initial.optics) }
      : {}),
  }

  const modifiedCount =
    (tempo !== 'default' ? 1 : 0) +
    Object.keys(diffGroup(PULL, initial.pull)).length +
    Object.keys(diffGroup(COHESION, initial.cohesion)).length +
    Object.keys(diffGroup(LIGHT, initial.light)).length +
    Object.keys(diffGroup(MIRROR, initial.mirror)).length +
    Object.keys(diffGroup(GLOW, initial.glow)).length +
    Object.keys(diffGroup(springs.press, initial.press)).length +
    Object.keys(diffGroup(springs.hoverX, initial.hoverX)).length +
    Object.keys(diffGroup(springs.hoverY, initial.hoverY)).length +
    Object.keys(diffGroup(GOOEY, initial.gooey)).length +
    Object.keys(diffGroup(MENU, initial.menu)).length +
    Object.keys(diffGroup(MORPH, initial.morph)).length +
    Object.keys(diffGroup(sliderOptics, initial.optics)).length

  const copyConfig = async () => {
    const payload =
      modifiedCount > 0
        ? diffs
        : {
            tempo,
            PULL: { ...PULL },
            COHESION: { ...COHESION },
            LIGHT: { ...LIGHT },
            MIRROR: { ...MIRROR },
            GLOW: { ...GLOW },
            SPRINGS: {
              press: { ...springs.press },
              hoverX: { ...springs.hoverX },
              hoverY: { ...springs.hoverY },
            },
            GOOEY: { ...GOOEY },
            MENU: { ...MENU },
            MORPH: { ...MORPH },
            sliderOptics: { ...sliderOptics },
          }

    const ok = await copyText(JSON.stringify(payload, null, 2))
    if (!ok) return
    setCopiedConfig(true)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedConfig(false), 1400)
  }

  const shareLink = async () => {
    const encoded = modifiedCount > 0 ? encodeBase64Url(JSON.stringify(diffs)) : ''
    const url = `${window.location.origin}${window.location.pathname}${
      encoded ? `#lab?c=${encoded}` : '#lab'
    }`
    const ok = await copyText(url)
    if (!ok) return
    setCopiedLink(true)
    if (shareTimer.current) window.clearTimeout(shareTimer.current)
    shareTimer.current = window.setTimeout(() => setCopiedLink(false), 1400)
  }

  const applyImport = () => {
    try {
      const parsed = JSON.parse(importText)
      restoreDefaults()
      const nextTempo = applyConfigObject(parsed) ?? 'default'
      setTempo(nextTempo)
      setPreset('custom')
      setImportError('')
      setImportOpen(false)
      setImportText('')
      bump()
    } catch {
      setImportError('Invalid JSON. Paste the object from “Copy config”.')
    }
  }

  const startCompare = () => {
    if (compareSnapshot.current) return
    compareSnapshot.current = captureSnapshot(tempo)
    restoreDefaults()
    setComparing(true)
    bump()
  }

  const endCompare = () => {
    const snap = compareSnapshot.current
    if (!snap) return
    compareSnapshot.current = null
    applySnapshot(snap)
    setComparing(false)
    bump()
  }

  useEffect(() => {
    const hash = window.location.hash
    const match = hash.match(/^#lab\?c=([A-Za-z0-9_-]+)/)
    if (match) {
      try {
        const parsed = JSON.parse(decodeBase64Url(match[1]))
        const nextTempo = applyConfigObject(parsed)
        if (nextTempo) setTempo(nextTempo)
        setPreset('custom')
        bump()
      } catch {
        // Ignore malformed shared config.
      }
    }

    return () => {
      if (randomizeTimer.current) window.clearTimeout(randomizeTimer.current)
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
      if (shareTimer.current) window.clearTimeout(shareTimer.current)
      restoreDefaults()
    }
  }, [])

  useEffect(() => {
    if (!comparing) return
    const stop = () => endCompare()
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => {
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
  }, [comparing])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [tab])

  const isLight = backdrop === 'light'
  const controlTheme = isLight ? 'light' : 'dark'

  return (
    <div className="pb-24">
      <ViewHeader
        title="Tune every spring"
        description="Pull, light, optics and stage materials, live on the bench as you drag."
        meta={
          modifiedCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-2.5 py-1 text-[12px] font-medium text-blue-300">
              <span aria-hidden className="size-1.5 rounded-full bg-blue-400" />
              {modifiedCount} modified
            </span>
          ) : undefined
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <ChromeButton
              tone="solid"
              onClick={randomize}
              aria-label="Randomize all values"
              icon={<IconDice />}
            >
              {randomized ? 'Randomized' : 'Randomize'}
            </ChromeButton>
            <ChromeButton
              onClick={copyConfig}
              icon={copiedConfig ? <IconCheck className="text-emerald-300" /> : <IconCopy />}
            >
              {copiedConfig ? 'Copied' : 'Copy config'}
            </ChromeButton>
            <ChromeButton onClick={shareLink} icon={copiedLink ? <IconCheck className="text-emerald-300" /> : undefined}>
              {copiedLink ? 'Link copied' : 'Share'}
            </ChromeButton>
            <ChromeButton
              tone={importOpen ? 'solid' : 'quiet'}
              onClick={() => {
                setImportOpen((open) => !open)
                setImportError('')
              }}
              aria-expanded={importOpen}
            >
              Import
            </ChromeButton>
            <ChromeButton onClick={reset} icon={<IconRefresh />}>
              Reset
            </ChromeButton>
          </div>
        }
      />

      {importOpen && (
        <div className="mb-6 rounded-xl border border-white/[0.09] bg-white/[0.025] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[13px] font-semibold text-white/85">Import Lab JSON config</p>
            <button
              type="button"
              onClick={() => setImportOpen(false)}
              className="text-[12px] text-white/45 transition-colors hover:text-white"
            >
              Cancel
            </button>
          </div>
          <textarea
            value={importText}
            onChange={(event) => {
              setImportText(event.target.value)
              if (importError) setImportError('')
            }}
            rows={4}
            placeholder='{"tempo": "quick", "SPRINGS": { "press": { "omega": 24 } }}'
            className="mt-2.5 w-full rounded-lg border border-white/[0.08] bg-[#0b0b0b] p-3 font-mono text-[12px] text-white/85 outline-none placeholder:text-white/30 focus:border-blue-400/40"
          />
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="text-[12px] text-rose-300/90">{importError}</p>
            <button
              type="button"
              onClick={applyImport}
              className="inline-flex h-8 items-center rounded-[8px] bg-white px-3.5 text-[12px] font-semibold text-[#0b0b0b] transition-colors hover:bg-white/90"
            >
              Apply config
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-8 xl:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-3 xl:sticky xl:top-20 xl:max-h-[calc(100dvh-6rem)] xl:overflow-hidden">
          <div className="shrink-0 rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-1.5">
            <div className="grid grid-cols-5 gap-1" role="group" aria-label="Lab section">
              {tabs.map((entry) => {
                const active = tab === entry.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTab(entry.id)}
                    className={`h-8 rounded-[6px] px-1 text-[11.5px] font-medium transition-colors ${
                      active
                        ? 'bg-white/[0.08] text-white'
                        : 'text-white/45 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {entry.label}
                  </button>
                )
              })}
            </div>
            <p className="px-1.5 pt-2 pb-0.5 text-[12px] leading-snug text-white/40">
              {tabs.find((entry) => entry.id === tab)?.hint}
            </p>
          </div>

          <div
            key={tab}
            ref={scrollRef}
            className="tab-enter flex min-h-0 flex-col gap-3 xl:overflow-y-auto xl:pr-1"
          >
            <Panel
              title="Tempo"
              caption="The page-wide timing. A component can still override it."
              hidden={tab !== 'motion'}
              modified={tempo !== 'default'}
              onReset={() => changeTempo('default')}
            >
              <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-black/20 p-1">
                {(['default', 'quick'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => changeTempo(option)}
                    className={`h-8 rounded-lg text-[12px] font-medium capitalize transition-colors ${
                      tempo === option
                        ? 'bg-white/[0.09] text-white'
                        : 'text-white/60 hover:text-white/85'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </Panel>

            <Panel
              title="Pull"
              caption="What a held pointer does to the button under it."
              hidden={tab !== 'motion'}
              modified={isGroupModified(PULL, initial.pull)}
              onReset={() => change(() => Object.assign(PULL, initial.pull))}
            >
              <Toggle
                label="Pull"
                checked={PULL.on}
                onChange={(on) => change(() => (PULL.on = on))}
              />
              <NumberControl
                label="Reach"
                value={PULL.reach}
                defaultValue={initial.pull.reach}
                min={0}
                max={12}
                step={0.5}
                suffix=" px"
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.reach = value))}
              />
              <NumberControl
                label="Resistance"
                value={PULL.resistance}
                defaultValue={initial.pull.resistance}
                min={0}
                max={1}
                step={0.01}
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.resistance = value))}
              />
              <NumberControl
                label="Release"
                value={PULL.release}
                defaultValue={initial.pull.release}
                min={0.1}
                max={1.2}
                step={0.05}
                suffix=" s"
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.release = value))}
              />
              <NumberControl
                label="Release bounce"
                value={PULL.releaseBounce}
                defaultValue={initial.pull.releaseBounce}
                min={0}
                max={0.9}
                step={0.01}
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.releaseBounce = value))}
              />
              <NumberControl
                label="Stretch"
                value={PULL.stretch}
                defaultValue={initial.pull.stretch}
                min={0}
                max={1}
                step={0.01}
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.stretch = value))}
              />
              <NumberControl
                label="Max stretch"
                value={PULL.stretchMax}
                defaultValue={initial.pull.stretchMax}
                min={0}
                max={0.5}
                step={0.01}
                disabled={!PULL.on}
                onChange={(value) => change(() => (PULL.stretchMax = value))}
              />
            </Panel>

            <Panel
              title="Cohesion"
              caption="How nearby buttons melt into one body of glass."
              hidden={tab !== 'motion'}
              modified={isGroupModified(COHESION, initial.cohesion)}
              onReset={() => change(() => Object.assign(COHESION, initial.cohesion))}
            >
              <Toggle
                label="Cohesion"
                checked={COHESION.on}
                onChange={(on) => change(() => (COHESION.on = on))}
              />
              <NumberControl
                label="Reach"
                value={COHESION.reach}
                defaultValue={initial.cohesion.reach}
                min={0}
                max={3}
                step={0.05}
                disabled={!COHESION.on}
                onChange={(value) => change(() => (COHESION.reach = value))}
              />
              <NumberControl
                label="Shared light"
                value={COHESION.light}
                defaultValue={initial.cohesion.light}
                min={0}
                max={1}
                step={0.01}
                disabled={!COHESION.on}
                onChange={(value) => change(() => (COHESION.light = value))}
              />
            </Panel>

            <Panel
              title="Light"
              caption="The white light under the pointer and under a press."
              hidden={tab !== 'light'}
              modified={isGroupModified(LIGHT, initial.light)}
              onReset={() => change(() => Object.assign(LIGHT, initial.light))}
            >
              <Toggle
                label="Pointer light"
                checked={LIGHT.on}
                onChange={(on) => change(() => (LIGHT.on = on))}
              />
              <NumberControl
                label="Strength"
                value={LIGHT.strength}
                defaultValue={initial.light.strength}
                min={0}
                max={0.8}
                step={0.01}
                disabled={!LIGHT.on}
                onChange={(value) => change(() => (LIGHT.strength = value))}
              />
              <NumberControl
                label="Press"
                value={LIGHT.press}
                defaultValue={initial.light.press}
                min={0}
                max={1}
                step={0.01}
                disabled={!LIGHT.on}
                onChange={(value) => change(() => (LIGHT.press = value))}
              />
              <NumberControl
                label="Rise"
                value={LIGHT.rise}
                defaultValue={initial.light.rise}
                min={0.05}
                max={1}
                step={0.01}
                suffix=" s"
                disabled={!LIGHT.on}
                onChange={(value) => change(() => (LIGHT.rise = value))}
              />
              <NumberControl
                label="Fade"
                value={LIGHT.fade}
                defaultValue={initial.light.fade}
                min={0.05}
                max={1.5}
                step={0.01}
                suffix=" s"
                disabled={!LIGHT.on}
                onChange={(value) => change(() => (LIGHT.fade = value))}
              />
            </Panel>

            <Panel
              title="Glow"
              caption="The press light that spreads inside the glass."
              hidden={tab !== 'light'}
              modified={isGroupModified(GLOW, initial.glow)}
              onReset={() => change(() => Object.assign(GLOW, initial.glow))}
            >
              <NumberControl
                label="Amount"
                value={GLOW.amount}
                defaultValue={initial.glow.amount}
                min={0}
                max={8}
                step={0.05}
                onChange={(value) => change(() => (GLOW.amount = value))}
              />
              <NumberControl
                label="Reach"
                value={GLOW.reach}
                defaultValue={initial.glow.reach}
                min={0}
                max={3}
                step={0.05}
                onChange={(value) => change(() => (GLOW.reach = value))}
              />
              <NumberControl
                label="Spread"
                value={GLOW.spread}
                defaultValue={initial.glow.spread}
                min={0}
                max={6}
                step={0.05}
                onChange={(value) => change(() => (GLOW.spread = value))}
              />
              <NumberControl
                label="Hold"
                value={GLOW.hold}
                defaultValue={initial.glow.hold}
                min={0}
                max={1}
                step={0.01}
                suffix=" s"
                onChange={(value) => change(() => (GLOW.hold = value))}
              />
              <NumberControl
                label="Rise speed"
                value={GLOW.riseSpeed}
                defaultValue={initial.glow.riseSpeed}
                min={5}
                max={120}
                step={1}
                onChange={(value) => change(() => (GLOW.riseSpeed = value))}
              />
              <NumberControl
                label="Fade speed"
                value={GLOW.fadeSpeed}
                defaultValue={initial.glow.fadeSpeed}
                min={0.5}
                max={20}
                step={0.5}
                onChange={(value) => change(() => (GLOW.fadeSpeed = value))}
              />
              <NumberControl
                label="Halo"
                value={GLOW.halo}
                defaultValue={initial.glow.halo}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => change(() => (GLOW.halo = value))}
              />
            </Panel>

            <Panel
              title="Rim mirror"
              caption="How clear glass mirrors nearby colours on its rim and breathes between them."
              hidden={tab !== 'light'}
              modified={isGroupModified(MIRROR, initial.mirror)}
              onReset={() => change(() => Object.assign(MIRROR, initial.mirror))}
            >
              <NumberControl
                label="Breath fade"
                value={MIRROR.fade}
                defaultValue={initial.mirror.fade}
                min={0}
                max={1500}
                step={50}
                suffix=" ms"
                onChange={(value) => change(() => (MIRROR.fade = value))}
              />
              <NumberControl
                label="Rim line"
                value={MIRROR.line}
                defaultValue={initial.mirror.line}
                min={0}
                max={1}
                step={0.05}
                onChange={(value) => change(() => (MIRROR.line = value))}
              />
              <NumberControl
                label="Inner band"
                value={MIRROR.band}
                defaultValue={initial.mirror.band}
                min={0}
                max={1}
                step={0.05}
                onChange={(value) => change(() => (MIRROR.band = value))}
              />
              <NumberControl
                label="Neighbour gain"
                value={MIRROR.gain}
                defaultValue={initial.mirror.gain}
                min={0}
                max={3.5}
                step={0.1}
                onChange={(value) => change(() => (MIRROR.gain = value))}
              />
            </Panel>

            <Panel
              title="Springs"
              caption="Speed and damping of the press and hover motions."
              hidden={tab !== 'motion'}
              modified={
                isGroupModified(springs.press, initial.press) ||
                isGroupModified(springs.hoverX, initial.hoverX) ||
                isGroupModified(springs.hoverY, initial.hoverY)
              }
              onReset={() =>
                change(() => {
                  Object.assign(springs.press, initial.press)
                  Object.assign(springs.hoverX, initial.hoverX)
                  Object.assign(springs.hoverY, initial.hoverY)
                })
              }
            >
              <SpringCurve
                press={SPRINGS.press}
                hoverX={SPRINGS.hoverX}
                hoverY={SPRINGS.hoverY}
              />
              <NumberControl
                label="Press speed"
                value={SPRINGS.press.omega}
                defaultValue={initial.press.omega}
                min={5}
                max={40}
                step={1}
                onChange={(value) => change(() => (springs.press.omega = value))}
              />
              <NumberControl
                label="Press damping"
                value={SPRINGS.press.zeta}
                defaultValue={initial.press.zeta}
                min={0.1}
                max={1.2}
                step={0.01}
                onChange={(value) => change(() => (springs.press.zeta = value))}
              />
              <NumberControl
                label="Hover X speed"
                value={SPRINGS.hoverX.omega}
                defaultValue={initial.hoverX.omega}
                min={5}
                max={40}
                step={1}
                onChange={(value) => change(() => (springs.hoverX.omega = value))}
              />
              <NumberControl
                label="Hover X damping"
                value={SPRINGS.hoverX.zeta}
                defaultValue={initial.hoverX.zeta}
                min={0.1}
                max={1.2}
                step={0.01}
                onChange={(value) => change(() => (springs.hoverX.zeta = value))}
              />
              <NumberControl
                label="Hover Y speed"
                value={SPRINGS.hoverY.omega}
                defaultValue={initial.hoverY.omega}
                min={5}
                max={40}
                step={1}
                onChange={(value) => change(() => (springs.hoverY.omega = value))}
              />
              <NumberControl
                label="Hover Y damping"
                value={SPRINGS.hoverY.zeta}
                defaultValue={initial.hoverY.zeta}
                min={0.1}
                max={1.2}
                step={0.01}
                onChange={(value) => change(() => (springs.hoverY.zeta = value))}
              />
            </Panel>

            <Panel
              title="Popup"
              caption="The opening, the neck and the morph of a surface."
              hidden={tab !== 'popups'}
              modified={
                isGroupModified(GOOEY, initial.gooey) || isGroupModified(MORPH, initial.morph)
              }
              onReset={() =>
                change(() => {
                  Object.assign(GOOEY, initial.gooey)
                  Object.assign(MORPH, initial.morph)
                })
              }
            >
              <NumberControl
                label="Open speed"
                value={GOOEY.openSpeed}
                defaultValue={initial.gooey.openSpeed}
                min={2}
                max={30}
                step={0.5}
                onChange={(value) => change(() => (GOOEY.openSpeed = value))}
              />
              <NumberControl
                label="Open damping"
                value={GOOEY.openDamping}
                defaultValue={initial.gooey.openDamping}
                min={0.2}
                max={1.5}
                step={0.01}
                onChange={(value) => change(() => (GOOEY.openDamping = value))}
              />
              <NumberControl
                label="Close speed"
                value={GOOEY.closeSpeed}
                defaultValue={initial.gooey.closeSpeed}
                min={5}
                max={50}
                step={0.5}
                onChange={(value) => change(() => (GOOEY.closeSpeed = value))}
              />
              <NumberControl
                label="Neck softness"
                value={GOOEY.neckSoftness}
                defaultValue={initial.gooey.neckSoftness}
                min={0}
                max={100}
                step={1}
                suffix=" px"
                onChange={(value) => change(() => (GOOEY.neckSoftness = value))}
              />
              <NumberControl
                label="Neck kick"
                value={GOOEY.kick}
                defaultValue={initial.gooey.kick}
                min={0}
                max={20}
                step={0.5}
                onChange={(value) => change(() => (GOOEY.kick = value))}
              />
              <NumberControl
                label="Morph open"
                value={MORPH.openSpeed}
                defaultValue={initial.morph.openSpeed}
                min={5}
                max={60}
                step={1}
                onChange={(value) => change(() => (MORPH.openSpeed = value))}
              />
              <NumberControl
                label="Morph cross"
                value={MORPH.crossSpeed}
                defaultValue={initial.morph.crossSpeed}
                min={5}
                max={40}
                step={1}
                onChange={(value) => change(() => (MORPH.crossSpeed = value))}
              />
              <NumberControl
                label="Morph drop"
                value={MORPH.drop}
                defaultValue={initial.morph.drop}
                min={0}
                max={120}
                step={1}
                suffix=" px"
                onChange={(value) => change(() => (MORPH.drop = value))}
              />
              <NumberControl
                label="Morph kick"
                value={MORPH.kick}
                defaultValue={initial.morph.kick}
                min={0}
                max={20}
                step={0.5}
                onChange={(value) => change(() => (MORPH.kick = value))}
              />
            </Panel>

            <Panel
              title="Menu (iOS 26)"
              caption="Thrown-pill opening springs for GlassMenu (test on the Interactive scene)."
              hidden={tab !== 'popups'}
              modified={isGroupModified(MENU, initial.menu)}
              onReset={() => change(() => Object.assign(MENU, initial.menu))}
            >
              <NumberControl
                label="Open period"
                value={MENU.open}
                defaultValue={initial.menu.open}
                min={0.3}
                max={1.8}
                step={0.02}
                suffix=" s"
                onChange={(value) => change(() => (MENU.open = value))}
              />
              <NumberControl
                label="Open bounce"
                value={MENU.openBounce}
                defaultValue={initial.menu.openBounce}
                min={0}
                max={0.6}
                step={0.01}
                onChange={(value) => change(() => (MENU.openBounce = value))}
              />
              <NumberControl
                label="Throw reach"
                value={MENU.reach}
                defaultValue={initial.menu.reach}
                min={0.15}
                max={1}
                step={0.01}
                suffix=" s"
                onChange={(value) => change(() => (MENU.reach = value))}
              />
              <NumberControl
                label="Reach bounce"
                value={MENU.reachBounce}
                defaultValue={initial.menu.reachBounce}
                min={0}
                max={0.8}
                step={0.01}
                onChange={(value) => change(() => (MENU.reachBounce = value))}
              />
              <NumberControl
                label="Size speed"
                value={MENU.size}
                defaultValue={initial.menu.size}
                min={0.15}
                max={0.9}
                step={0.01}
                suffix=" s"
                onChange={(value) => change(() => (MENU.size = value))}
              />
              <NumberControl
                label="Content zoom"
                value={MENU.contentZoom}
                defaultValue={initial.menu.contentZoom}
                min={0}
                max={0.5}
                step={0.01}
                onChange={(value) => change(() => (MENU.contentZoom = value))}
              />
              <NumberControl
                label="Content blur"
                value={MENU.contentBlur}
                defaultValue={initial.menu.contentBlur}
                min={0}
                max={16}
                step={1}
                suffix=" px"
                onChange={(value) => change(() => (MENU.contentBlur = value))}
              />
            </Panel>

            <Panel
              title="Control optics"
              caption="The lens inside the range slider, switch and checkbox."
              hidden={tab !== 'optics'}
              modified={isGroupModified(sliderOptics, initial.optics)}
              onReset={() => change(() => Object.assign(sliderOptics, initial.optics))}
            >
              <NumberControl
                label="Refraction"
                value={sliderOptics.refraction}
                defaultValue={initial.optics.refraction}
                min={0}
                max={80}
                step={1}
                onChange={(value) => change(() => (sliderOptics.refraction = value))}
              />
              <NumberControl
                label="Rest refraction"
                value={sliderOptics.restRefraction}
                defaultValue={initial.optics.restRefraction}
                min={0}
                max={30}
                step={1}
                onChange={(value) => change(() => (sliderOptics.restRefraction = value))}
              />
              <NumberControl
                label="Bevel width"
                value={sliderOptics.bevelWidth}
                defaultValue={initial.optics.bevelWidth}
                min={0}
                max={120}
                step={1}
                onChange={(value) => change(() => (sliderOptics.bevelWidth = value))}
              />
              <NumberControl
                label="Magnification"
                value={sliderOptics.magnification}
                defaultValue={initial.optics.magnification}
                min={-0.5}
                max={0.5}
                step={0.02}
                onChange={(value) => change(() => (sliderOptics.magnification = value))}
              />
              <NumberControl
                label="Dispersion"
                value={sliderOptics.dispersion}
                defaultValue={initial.optics.dispersion}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.dispersion = value))}
              />
              <NumberControl
                label="Blur center"
                value={sliderOptics.blurCenter}
                defaultValue={initial.optics.blurCenter}
                min={0}
                max={4}
                step={0.05}
                onChange={(value) => change(() => (sliderOptics.blurCenter = value))}
              />
              <NumberControl
                label="Blur edge"
                value={sliderOptics.blurEdge}
                defaultValue={initial.optics.blurEdge}
                min={0}
                max={8}
                step={0.1}
                onChange={(value) => change(() => (sliderOptics.blurEdge = value))}
              />
              <NumberControl
                label="Frost blur"
                value={sliderOptics.frostBlur}
                defaultValue={initial.optics.frostBlur}
                min={0}
                max={20}
                step={0.5}
                onChange={(value) => change(() => (sliderOptics.frostBlur = value))}
              />
              <NumberControl
                label="Rim intensity"
                value={sliderOptics.rimIntensity}
                defaultValue={initial.optics.rimIntensity}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.rimIntensity = value))}
              />
              <NumberControl
                label="Top reflection"
                value={sliderOptics.topReflection}
                defaultValue={initial.optics.topReflection}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.topReflection = value))}
              />
              <NumberControl
                label="Inner shading"
                value={sliderOptics.innerShading}
                defaultValue={initial.optics.innerShading}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.innerShading = value))}
              />
              <NumberControl
                label="Caustic strength"
                value={sliderOptics.causticStrength}
                defaultValue={initial.optics.causticStrength}
                min={0}
                max={0.5}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.causticStrength = value))}
              />
              <NumberControl
                label="Shadow opacity"
                value={sliderOptics.shadowOpacity}
                defaultValue={initial.optics.shadowOpacity}
                min={0}
                max={0.5}
                step={0.01}
                onChange={(value) => change(() => (sliderOptics.shadowOpacity = value))}
              />
            </Panel>

            <Panel
              title="Appearance"
              caption="Palette, backdrop and glass material on the bench."
              hidden={tab !== 'stage'}
            >
              <div>
                <p className="mb-2 text-[12.5px] font-medium text-white/75">Palette</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {palettes.map((entry) => {
                    const active = entry.name === palette.name
                    return (
                      <button
                        key={entry.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPalette(entry)}
                        className={`flex h-8 items-center gap-2 rounded-lg border px-2.5 text-[12px] font-medium transition-colors ${
                          active
                            ? 'border-blue-400/40 bg-white/[0.08] text-white'
                            : 'border-white/[0.07] bg-white/[0.02] text-white/60 hover:border-white/[0.14] hover:text-white'
                        }`}
                      >
                        <span
                          aria-hidden
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: entry.accent }}
                        />
                        <span className="truncate">{entry.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <Segmented
                label="Backdrop"
                value={backdrop}
                options={['grid', 'mesh', 'stripes', 'motion', 'light'] as const}
                onChange={setBackdrop}
              />
              <Toggle
                label="Primary tinted"
                checked={primaryTinted}
                onChange={setPrimaryTinted}
              />
              <Toggle label="Group tinted" checked={groupTinted} onChange={setGroupTinted} />
              <NumberControl
                label="Clear tint"
                value={clearTint}
                defaultValue={0.6}
                min={0.1}
                max={0.95}
                step={0.05}
                onChange={setClearTint}
              />
            </Panel>

            <Panel
              title="Sizes & controls"
              caption="Control heights, button spacing and slider chrome."
              hidden={tab !== 'stage'}
            >
              <Segmented
                label="Button size"
                value={buttonSize}
                options={buttonSizes}
                onChange={setButtonSize}
              />
              <Segmented
                label="Group size"
                value={groupSize}
                options={groupSizes}
                onChange={setGroupSize}
              />
              <Segmented
                label="Slider size"
                value={sliderSize}
                options={sliderSizes}
                onChange={setSliderSize}
              />
              <NumberControl
                label="Button gap"
                value={buttonGap}
                defaultValue={12}
                min={2}
                max={24}
                step={1}
                suffix=" px"
                hint="Bring under 6 px to watch cohesion melt the two buttons."
                onChange={setButtonGap}
              />
              <Toggle label="Slider icons" checked={sliderIcons} onChange={setSliderIcons} />
              <Toggle label="Show slider value" checked={showValue} onChange={setShowValue} />
            </Panel>

            <Panel
              title="Popover placement"
              caption="Where the morph popover opens relative to its trigger."
              hidden={tab !== 'stage'}
            >
              <Segmented
                label="Over"
                value={popoverOver}
                options={['center', 'edge'] as const}
                onChange={setPopoverOver}
              />
              <Segmented
                label="Side"
                value={popoverSide}
                options={['top', 'bottom'] as const}
                onChange={setPopoverSide}
              />
              <Segmented
                label="Align"
                value={popoverAlign}
                options={['start', 'center', 'end'] as const}
                onChange={setPopoverAlign}
              />
            </Panel>
          </div>
        </aside>

        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Presets">
              {presets.map((entry) => {
                const active = preset === entry.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={active}
                    title={entry.hint}
                    onClick={() => applyPreset(entry.id)}
                    className={`h-8 rounded-full border px-3 text-[12px] font-medium transition-colors ${
                      active
                        ? 'border-white/[0.2] bg-white/[0.08] text-white'
                        : 'border-white/[0.08] bg-white/[0.025] text-white/60 hover:border-white/[0.16] hover:text-white'
                    }`}
                  >
                    {entry.label}
                  </button>
                )
              })}
              {preset === 'custom' && (
                <span className="px-2 text-[11.5px] font-medium text-white/40">Custom</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-0.5"
                role="group"
                aria-label="Bench scene"
              >
                {scenes.map((entry) => {
                  const active = scene === entry.id
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScene(entry.id)}
                      className={`h-7 rounded-full px-2.5 text-[11.5px] font-medium transition-colors ${
                        active
                          ? 'bg-white/[0.1] text-white'
                          : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      {entry.label}
                    </button>
                  )
                })}
              </div>

              <div
                className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-0.5"
                role="group"
                aria-label="Stage backdrop"
              >
                {backdrops.map((entry) => {
                  const active = backdrop === entry.id
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBackdrop(entry.id)}
                      className={`h-7 rounded-full px-2.5 text-[11.5px] font-medium transition-colors ${
                        active
                          ? 'bg-white/[0.12] text-white'
                          : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      {entry.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <Stage
            glow={isLight ? null : palette.glow}
            innerClassName="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden px-6 py-12"
            className={`w-full ${randomized ? 'ring-1 ring-blue-400/35' : ''} ${
              isLight ? '!border-slate-300/80 !bg-[#eef2f8] !bg-none text-slate-900' : ''
            }`}
          >
            {backdrop === 'grid' && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage: `radial-gradient(circle at 20% 15%, ${hexToRgba(palette.accent, 0.28)}, transparent 38%), radial-gradient(circle at 82% 75%, ${hexToRgba(palette.secondary, 0.24)}, transparent 42%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)`,
                  backgroundSize: 'auto, auto, 44px 44px, 44px 44px',
                }}
              />
            )}

            {backdrop === 'mesh' && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 18% 22%, ${hexToRgba(palette.accent, 0.55)}, transparent 44%), radial-gradient(circle at 82% 24%, ${hexToRgba(palette.secondary, 0.5)}, transparent 45%), radial-gradient(circle at 52% 84%, ${hexToRgba(palette.accent, 0.36)}, transparent 48%), radial-gradient(circle at 22% 80%, rgba(251, 191, 36, 0.24), transparent 42%)`,
                }}
              />
            )}

            {backdrop === 'stripes' && (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-90"
                  style={{
                    backgroundImage: `repeating-linear-gradient(-35deg, ${hexToRgba(palette.accent, 0.16)} 0 18px, transparent 18px 36px, ${hexToRgba(palette.secondary, 0.14)} 36px 54px, transparent 54px 72px)`,
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden select-none"
                >
                  <span className="font-display text-[88px] leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-white/[0.08] sm:text-[120px]">
                    LIQUID GLASS
                  </span>
                  <span className="font-display text-[64px] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-white/[0.06] sm:text-[88px]">
                    REFRACTION
                  </span>
                </div>
              </>
            )}

            {backdrop === 'motion' && (
              <div
                aria-hidden
                className="lab-backdrop-motion pointer-events-none absolute -inset-16 opacity-90"
                style={{
                  backgroundImage: `radial-gradient(circle at 25% 30%, ${hexToRgba(palette.accent, 0.55)}, transparent 36%), radial-gradient(circle at 75% 68%, ${hexToRgba(palette.secondary, 0.52)}, transparent 38%), radial-gradient(circle at 60% 20%, rgba(244, 63, 94, 0.3), transparent 34%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 40px)`,
                }}
              />
            )}

            {backdrop === 'light' && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 18% 18%, ${hexToRgba(palette.accent, 0.24)}, transparent 40%), radial-gradient(circle at 82% 80%, ${hexToRgba(palette.secondary, 0.2)}, transparent 42%), linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)`,
                  backgroundSize: 'auto, auto, 40px 40px, 40px 40px',
                }}
              />
            )}

            <div
              className={`absolute top-5 left-5 flex items-center gap-2 text-[12px] ${
                isLight ? 'text-slate-600' : 'text-white/55'
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${comparing ? 'bg-amber-400' : 'bg-emerald-400'}`}
              />
              {comparing ? 'Previewing default' : 'Live engine'}
            </div>
            <div className="absolute top-4 right-5 flex items-center gap-3">
              {modifiedCount > 0 && (
                <button
                  type="button"
                  onPointerDown={startCompare}
                  onPointerUp={endCompare}
                  onPointerLeave={endCompare}
                  onKeyDown={(event) => {
                    if (event.key === ' ' || event.key === 'Enter') startCompare()
                  }}
                  onKeyUp={endCompare}
                  className={`h-7 rounded-full border px-2.5 text-[11px] font-medium transition-colors select-none ${
                    comparing
                      ? 'border-amber-300/50 bg-amber-400/20 text-amber-200'
                      : isLight
                        ? 'border-slate-300 bg-white/70 text-slate-700 hover:bg-white'
                        : 'border-white/[0.12] bg-white/[0.04] text-white/65 hover:border-white/[0.2] hover:text-white'
                  }`}
                >
                  Hold for default
                </button>
              )}
              <span className={`text-[12px] ${isLight ? 'text-slate-500' : 'text-white/40'}`}>
                Tempo <span className={isLight ? 'text-slate-900' : 'text-white/70'}>{tempo}</span>
              </span>
            </div>

            {scene === 'core' && (
              <div className="relative grid w-full max-w-2xl gap-9 pt-8 md:grid-cols-2 md:items-start">
              <div className="flex flex-col items-center gap-5">
                <DemoLabel>
                  <span className={isLight ? 'text-slate-600' : ''}>Press</span>
                </DemoLabel>

                <GlassButtonGroup
                  aria-label="Playback"
                  size={groupSize}
                  material={groupTinted ? 'tinted' : 'clear'}
                  className={groupTinted ? palette.button : ''}
                >
                  <GlassButtonGroupItem aria-label="Back">
                    <IconArrowLeft />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Play">
                    <IconPlay />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Forward">
                    <IconArrowRight />
                  </GlassButtonGroupItem>
                </GlassButtonGroup>

                <GlassButtonGroup
                  aria-label="Edit"
                  size={groupSize}
                  material={groupTinted ? 'tinted' : 'clear'}
                  className={groupTinted ? palette.button : ''}
                >
                  <GlassButtonGroupText>Edit</GlassButtonGroupText>
                  <GlassButtonGroupItem aria-label="Undo">
                    <IconUndo />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Redo">
                    <IconRedo />
                  </GlassButtonGroupItem>
                </GlassButtonGroup>

                <div
                  className="flex flex-wrap items-center justify-center"
                  style={{ gap: `${buttonGap}px` }}
                >
                  <GlassButton
                    size={buttonSize}
                    material={primaryTinted ? 'tinted' : 'clear'}
                    tint={clearTint}
                    className={primaryTinted ? palette.button : ''}
                  >
                    Press and drag
                  </GlassButton>
                  <GlassButton size={buttonSize} tint={clearTint}>
                    Press me
                  </GlassButton>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5">
                <DemoLabel>
                  <span className={isLight ? 'text-slate-600' : ''}>Control</span>
                </DemoLabel>
                <div className="w-full max-w-sm">
                  <RangeSlider
                    label="Control optics"
                    value={volume}
                    onChange={setVolume}
                    size={sliderSize}
                    color={palette.accent}
                    theme={controlTheme}
                    startIcon={sliderIcons ? 'sun' : 'none'}
                    endIcon={sliderIcons ? 'moon' : 'none'}
                    showValue={showValue}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6">
                  <Switch
                    label="Glass switch"
                    checked={switchOn}
                    onChange={setSwitchOn}
                    color={palette.accent}
                    theme={controlTheme}
                  />
                  <Checkbox
                    label="Glass check"
                    checked={checkOn}
                    onChange={setCheckOn}
                    color={palette.accent}
                    theme={controlTheme}
                  />
                </div>

                <DemoLabel>
                  <span className={isLight ? 'text-slate-600' : ''}>Popup</span>
                </DemoLabel>
                <div className="flex flex-wrap items-start justify-center gap-4">
                  <GlassSelect
                    label="Delivery"
                    value={speed}
                    onValueChange={setSpeed}
                    options={speedOptions}
                  />

                  <GlassPopover>
                    <GlassPopoverTrigger>Morph popover</GlassPopoverTrigger>
                    <GlassPopoverContent
                      over={popoverOver}
                      side={popoverSide}
                      align={popoverAlign}
                    >
                      <GlassPopoverTitle>Morph</GlassPopoverTitle>
                      <GlassPopoverDescription>
                        The control becomes the surface, then comes back.
                      </GlassPopoverDescription>
                      <GlassPopoverClose variant="solid">Close</GlassPopoverClose>
                    </GlassPopoverContent>
                  </GlassPopover>
                </div>
              </div>

              <div className="col-span-full flex flex-col items-center gap-2">
                <p
                  className={`max-w-md text-center text-[12px] font-semibold ${
                    isLight ? 'text-slate-600' : 'text-white/55'
                  }`}
                >
                  Press, drag, and open the popups. The bench follows the values on the left.
                </p>
                <p
                  className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[12px] font-semibold ${
                    isLight ? 'text-slate-500' : 'text-white/45'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{ backgroundColor: palette.accent }}
                    />
                    {palette.name}
                  </span>
                  <span>·</span>
                  <span>{backdrop}</span>
                  <span>·</span>
                  <span>button {buttonSize}</span>
                  <span>·</span>
                  <span>group {groupSize}</span>
                  <span>·</span>
                  <span>slider {sliderSize}</span>
                  <span>·</span>
                  <span>gap {buttonGap}px</span>
                  <span>·</span>
                  <span>tint {clearTint.toFixed(2)}</span>
                </p>
              </div>
            </div>
            )}

            {scene === 'interactive' && (
              <div className="relative grid w-full max-w-2xl gap-9 pt-8 md:grid-cols-2 md:items-start">
                <div className="flex flex-col items-center gap-6">
                  <DemoLabel>
                    <span className={isLight ? 'text-slate-600' : ''}>Travel &amp; merge</span>
                  </DemoLabel>
                  <GlassTabs
                    aria-label="Range"
                    value={sceneTab}
                    onValueChange={setSceneTab}
                    options={[
                      { value: 'day', label: 'Day' },
                      { value: 'week', label: 'Week' },
                      { value: 'month', label: 'Month' },
                    ]}
                  />
                  <GlassActionButton
                    size={buttonSize === 'xl' ? 'lg' : buttonSize}
                    material={primaryTinted ? 'tinted' : 'clear'}
                    className={primaryTinted ? palette.button : ''}
                    pendingLabel="Deploying"
                    successLabel="Deployed"
                    resetAfter={1800}
                    onAction={() => wait(800)}
                  >
                    Deploy release
                  </GlassActionButton>
                </div>

                <div className="flex flex-col items-center gap-6">
                  <DemoLabel>
                    <span className={isLight ? 'text-slate-600' : ''}>Drag &amp; grow</span>
                  </DemoLabel>
                  <div className="w-full max-w-xs">
                    <GlassSlideToConfirm
                      pendingLabel="Sending"
                      successLabel="Sent"
                      onConfirm={() => wait(800)}
                    >
                      Slide to confirm
                    </GlassSlideToConfirm>
                  </div>
                  <GlassMenu>
                    <GlassMenuTrigger>Open menu</GlassMenuTrigger>
                    <GlassMenuContent>
                      <GlassMenuItem>Edit item</GlassMenuItem>
                      <GlassMenuItem>Share link</GlassMenuItem>
                      <GlassMenuSeparator />
                      <GlassMenuItem destructive>Delete</GlassMenuItem>
                    </GlassMenuContent>
                  </GlassMenu>
                </div>
              </div>
            )}

            {scene === 'surfaces' && (
              <div className="relative grid w-full max-w-2xl gap-9 pt-8 md:grid-cols-2 md:items-start">
                <div className="flex flex-col items-center gap-5">
                  <DemoLabel>
                    <span className={isLight ? 'text-slate-600' : ''}>Card &amp; badge</span>
                  </DemoLabel>
                  <GlassCard
                    live={backdrop === 'motion'}
                    className="relative w-full max-w-xs p-5 text-left"
                  >
                    <GlassBadge className="absolute -top-2.5 -right-2.5" dotColor={palette.accent}>
                      Live
                    </GlassBadge>
                    <p
                      className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
                        isLight ? 'text-slate-500' : 'text-white/50'
                      }`}
                    >
                      Optical surface
                    </p>
                    <p className="mt-2 text-lg font-semibold tracking-tight">Refraction check</p>
                    <p className={`mt-1 text-sm ${isLight ? 'text-slate-600' : 'text-white/60'}`}>
                      Switch backdrop to Stripes or Motion to see live refraction.
                    </p>
                  </GlassCard>
                </div>

                <div className="flex w-full flex-col items-center gap-5">
                  <DemoLabel>
                    <span className={isLight ? 'text-slate-600' : ''}>Input &amp; accordion</span>
                  </DemoLabel>
                  <div className="w-full max-w-xs text-left">
                    <Field name="lab-email">
                      <FieldLabel>Email</FieldLabel>
                      <GlassInput type="email" placeholder="you@example.com" clearable />
                    </Field>
                  </div>
                  <div className="w-full max-w-xs text-left">
                    <GlassAccordion variant="tiles" defaultValue={['optics']}>
                      <GlassAccordionItem value="optics">
                        <GlassAccordionTrigger>Optics &amp; blur</GlassAccordionTrigger>
                        <GlassAccordionContent>
                          Frosted glass bends edges over colour and motion.
                        </GlassAccordionContent>
                      </GlassAccordionItem>
                      <GlassAccordionItem value="springs">
                        <GlassAccordionTrigger>Spring physics</GlassAccordionTrigger>
                        <GlassAccordionContent>
                          Every press and hover runs on damped springs.
                        </GlassAccordionContent>
                      </GlassAccordionItem>
                    </GlassAccordion>
                  </div>
                </div>
              </div>
            )}
          </Stage>
        </div>
      </div>
    </div>
  )
}
