import { useEffect, useReducer, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

import {
  GLOW,
  COHESION,
  GOOEY,
  LIGHT,
  MORPH,
  PULL,
  SPRINGS,
  glassTempo,
  setGlassTempo,
  type GlassTempo,
} from '@/components/liquid-glass/engine'
import { sliderOptics } from '@/components/liquid-glass/controls/glass/physics'
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupText,
  type GlassButtonGroupSize,
  type GlassButtonSize,
} from '@/components/liquid-glass'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { DemoLabel, Stage, ViewHeader, type Glow } from './ui'
import {
  IconArrowLeft,
  IconArrowRight,
  IconDice,
  IconPlay,
  IconRedo,
  IconRefresh,
  IconUndo,
} from './icons'

type SpringKnobs = { omega: number; zeta: number }
type LabTab = 'motion' | 'light' | 'popups' | 'optics'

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
  { id: 'optics', label: 'Optics', hint: 'The lens inside the controls' },
]

const rand = (min: number, max: number, step = 0.01) => {
  const value = min + Math.random() * (max - min)
  return Number((Math.round(value / step) * step).toFixed(2))
}

const initial = {
  glow: { ...GLOW },
  light: { ...LIGHT },
  pull: { ...PULL },
  cohesion: { ...COHESION },
  gooey: { ...GOOEY },
  morph: { ...MORPH },
  press: { ...SPRINGS.press },
  hoverX: { ...SPRINGS.hoverX },
  hoverY: { ...SPRINGS.hoverY },
  optics: { ...sliderOptics },
}

function restoreDefaults() {
  Object.assign(GLOW, initial.glow)
  Object.assign(LIGHT, initial.light)
  Object.assign(PULL, initial.pull)
  Object.assign(COHESION, initial.cohesion)
  Object.assign(GOOEY, initial.gooey)
  Object.assign(MORPH, initial.morph)
  Object.assign(springs.press, initial.press)
  Object.assign(springs.hoverX, initial.hoverX)
  Object.assign(springs.hoverY, initial.hoverY)
  Object.assign(sliderOptics, initial.optics)
  setGlassTempo('default')
}

function Panel({
  title,
  caption,
  hidden = false,
  children,
}: {
  title: string
  caption: string
  hidden?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 ${
        hidden ? 'hidden' : ''
      }`}
    >
      <div className="mb-3">
        <h2 className="text-[13.5px] font-semibold text-white/80">{title}</h2>
        <p className="mt-1 text-[12.5px] leading-snug text-white/45">{caption}</p>
      </div>
      <div className="space-y-3.5">{children}</div>
    </div>
  )
}

function NumberControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix = '',
  hint,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  suffix?: string
  hint?: string
}) {
  const decimals = step >= 1 ? 0 : step >= 0.1 ? 1 : 2
  const pct = ((value - min) / (max - min)) * 100

  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[12.5px] font-medium text-white/75">{label}</span>
        <span className="text-[11.5px] tabular-nums text-white/50">
          {value.toFixed(decimals)}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="lab-range mt-2 w-full"
        style={{ '--pct': `${pct}%` } as CSSProperties}
      />
      {hint && <span className="mt-1 block text-[12px] leading-snug text-white/45">{hint}</span>}
    </label>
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
          checked ? 'border-sky-400/40 bg-sky-500/50' : 'border-white/10 bg-white/[0.06]'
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

export function Lab() {
  const [, bump] = useReducer((n: number) => n + 1, 0)
  const [tempo, setTempo] = useState<GlassTempo>(glassTempo())
  const [tab, setTab] = useState<LabTab>('motion')
  const [volume, setVolume] = useState(62)
  const [speed, setSpeed] = useState<string | null>('standard')
  const [palette, setPalette] = useState<LabPalette>(palettes[0])
  const [buttonSize, setButtonSize] = useState<GlassButtonSize>('lg')
  const [groupSize, setGroupSize] = useState<GlassButtonGroupSize>('lg')
  const [sliderSize, setSliderSize] = useState<(typeof sliderSizes)[number]>('lg')
  const [primaryTinted, setPrimaryTinted] = useState(true)
  const [groupTinted, setGroupTinted] = useState(true)
  const [clearTint, setClearTint] = useState(0.6)
  const [sliderIcons, setSliderIcons] = useState(true)
  const [showValue, setShowValue] = useState(false)
  const [popoverOver, setPopoverOver] = useState<'center' | 'edge'>('center')
  const [popoverSide, setPopoverSide] = useState<'top' | 'bottom'>('bottom')
  const [popoverAlign, setPopoverAlign] = useState<'start' | 'center' | 'end'>('center')
  const [randomized, setRandomized] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const change = (fn: () => void) => {
    fn()
    bump()
  }

  const changeTempo = (next: GlassTempo) => {
    setTempo(next)
    setGlassTempo(next)
    bump()
  }

  const reset = () => {
    restoreDefaults()
    setTempo('default')
    setVolume(62)
    setSpeed('standard')
    setPalette(palettes[0])
    setButtonSize('lg')
    setGroupSize('lg')
    setSliderSize('lg')
    setPrimaryTinted(true)
    setGroupTinted(true)
    setClearTint(0.6)
    setSliderIcons(true)
    setShowValue(false)
    setPopoverOver('center')
    setPopoverSide('bottom')
    setPopoverAlign('center')
    setRandomized(false)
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
    MORPH.openSpeed = rand(15, 42, 1)
    MORPH.crossSpeed = rand(8, 25, 1)
    MORPH.drop = rand(20, 95, 1)
    MORPH.kick = rand(3, 14, 0.5)

    sliderOptics.refraction = rand(15, 58, 1)
    sliderOptics.restRefraction = rand(2, 16, 1)
    sliderOptics.bevelWidth = rand(30, 95, 1)
    sliderOptics.dispersion = rand(0.02, 0.35, 0.01)
    sliderOptics.blurCenter = rand(0.15, 1.2, 0.05)
    sliderOptics.blurEdge = rand(1, 5, 0.1)
    sliderOptics.frostBlur = rand(2, 10, 0.5)
    sliderOptics.rimIntensity = rand(0.3, 0.85, 0.01)
    sliderOptics.shadowOpacity = rand(0.05, 0.3, 0.01)

    setTempo(nextTempo)
    setGlassTempo(nextTempo)
    setRandomized(true)
    window.setTimeout(() => setRandomized(false), 1400)
    bump()
  }

  useEffect(() => restoreDefaults, [])
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [tab])

  return (
    <div className="pb-24">
      <ViewHeader
        title="Lab"
        description="Tune springs, pull, light and optics. Every change is live on the bench."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={randomize}
              aria-label="Randomize all values"
              className="group inline-flex h-10 min-w-[128px] items-center justify-center gap-2 rounded-[9px] bg-white px-4 text-[12.5px] font-semibold text-[#06080d] transition-[background-color,transform] duration-200 hover:bg-white/90 active:scale-[0.98]"
            >
              <IconDice
                className="size-4 transition-transform duration-200 group-active:rotate-12"
              />
              {randomized ? 'Randomized' : 'Randomize'}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-10 items-center gap-2 rounded-[9px] border border-white/[0.1] bg-white/[0.025] px-4 text-[12.5px] font-medium text-white/65 transition-colors hover:border-white/[0.16] hover:bg-white/[0.05] hover:text-white"
            >
              <IconRefresh className="size-3.5" />
              Reset
            </button>
          </div>
        }
      />

      <div className="grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-3 xl:sticky xl:top-20 xl:max-h-[calc(100dvh-6rem)] xl:overflow-hidden">
          <div className="shrink-0 rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-1.5">
            <div className="grid grid-cols-4 gap-1" role="group" aria-label="Lab section">
              {tabs.map((entry) => {
                const active = tab === entry.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTab(entry.id)}
                    className={`h-8 rounded-[6px] text-[12.5px] font-medium transition-colors ${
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
          >
            <Toggle label="Pull" checked={PULL.on} onChange={(on) => change(() => (PULL.on = on))} />
            <NumberControl
              label="Reach"
              value={PULL.reach}
              min={0}
              max={12}
              step={0.5}
              suffix=" px"
              onChange={(value) => change(() => (PULL.reach = value))}
            />
            <NumberControl
              label="Resistance"
              value={PULL.resistance}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (PULL.resistance = value))}
            />
            <NumberControl
              label="Release"
              value={PULL.release}
              min={0.1}
              max={1.2}
              step={0.05}
              suffix=" s"
              onChange={(value) => change(() => (PULL.release = value))}
            />
            <NumberControl
              label="Release bounce"
              value={PULL.releaseBounce}
              min={0}
              max={0.9}
              step={0.01}
              onChange={(value) => change(() => (PULL.releaseBounce = value))}
            />
            <NumberControl
              label="Stretch"
              value={PULL.stretch}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (PULL.stretch = value))}
            />
            <NumberControl
              label="Max stretch"
              value={PULL.stretchMax}
              min={0}
              max={0.5}
              step={0.01}
              onChange={(value) => change(() => (PULL.stretchMax = value))}
            />
          </Panel>

          <Panel
            title="Cohesion"
            caption="How nearby buttons melt into one body of glass."
            hidden={tab !== 'motion'}
          >
            <Toggle
              label="Cohesion"
              checked={COHESION.on}
              onChange={(on) => change(() => (COHESION.on = on))}
            />
            <NumberControl
              label="Reach"
              value={COHESION.reach}
              min={0}
              max={3}
              step={0.05}
              onChange={(value) => change(() => (COHESION.reach = value))}
            />
            <NumberControl
              label="Shared light"
              value={COHESION.light}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (COHESION.light = value))}
            />
          </Panel>

          <Panel
            title="Light"
            caption="The white light under the pointer and under a press."
            hidden={tab !== 'light'}
          >
            <Toggle
              label="Pointer light"
              checked={LIGHT.on}
              onChange={(on) => change(() => (LIGHT.on = on))}
            />
            <NumberControl
              label="Strength"
              value={LIGHT.strength}
              min={0}
              max={0.8}
              step={0.01}
              onChange={(value) => change(() => (LIGHT.strength = value))}
            />
            <NumberControl
              label="Press"
              value={LIGHT.press}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (LIGHT.press = value))}
            />
            <NumberControl
              label="Rise"
              value={LIGHT.rise}
              min={0.05}
              max={1}
              step={0.01}
              suffix=" s"
              onChange={(value) => change(() => (LIGHT.rise = value))}
            />
            <NumberControl
              label="Fade"
              value={LIGHT.fade}
              min={0.05}
              max={1.5}
              step={0.01}
              suffix=" s"
              onChange={(value) => change(() => (LIGHT.fade = value))}
            />
          </Panel>

          <Panel
            title="Glow"
            caption="The press light that spreads inside the glass."
            hidden={tab !== 'light'}
          >
            <NumberControl
              label="Amount"
              value={GLOW.amount}
              min={0}
              max={8}
              step={0.05}
              onChange={(value) => change(() => (GLOW.amount = value))}
            />
            <NumberControl
              label="Reach"
              value={GLOW.reach}
              min={0}
              max={3}
              step={0.05}
              onChange={(value) => change(() => (GLOW.reach = value))}
            />
            <NumberControl
              label="Spread"
              value={GLOW.spread}
              min={0}
              max={6}
              step={0.05}
              onChange={(value) => change(() => (GLOW.spread = value))}
            />
            <NumberControl
              label="Hold"
              value={GLOW.hold}
              min={0}
              max={1}
              step={0.01}
              suffix=" s"
              onChange={(value) => change(() => (GLOW.hold = value))}
            />
            <NumberControl
              label="Rise speed"
              value={GLOW.riseSpeed}
              min={5}
              max={120}
              step={1}
              onChange={(value) => change(() => (GLOW.riseSpeed = value))}
            />
            <NumberControl
              label="Fade speed"
              value={GLOW.fadeSpeed}
              min={0.5}
              max={20}
              step={0.5}
              onChange={(value) => change(() => (GLOW.fadeSpeed = value))}
            />
            <NumberControl
              label="Halo"
              value={GLOW.halo}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (GLOW.halo = value))}
            />
          </Panel>

          <Panel
            title="Springs"
            caption="Speed and damping of the press and hover motions."
            hidden={tab !== 'motion'}
          >
            <NumberControl
              label="Press speed"
              value={SPRINGS.press.omega}
              min={5}
              max={40}
              step={1}
              onChange={(value) => change(() => (springs.press.omega = value))}
            />
            <NumberControl
              label="Press damping"
              value={SPRINGS.press.zeta}
              min={0.1}
              max={1.2}
              step={0.01}
              onChange={(value) => change(() => (springs.press.zeta = value))}
            />
            <NumberControl
              label="Hover X speed"
              value={SPRINGS.hoverX.omega}
              min={5}
              max={40}
              step={1}
              onChange={(value) => change(() => (springs.hoverX.omega = value))}
            />
            <NumberControl
              label="Hover X damping"
              value={SPRINGS.hoverX.zeta}
              min={0.1}
              max={1.2}
              step={0.01}
              onChange={(value) => change(() => (springs.hoverX.zeta = value))}
            />
            <NumberControl
              label="Hover Y speed"
              value={SPRINGS.hoverY.omega}
              min={5}
              max={40}
              step={1}
              onChange={(value) => change(() => (springs.hoverY.omega = value))}
            />
            <NumberControl
              label="Hover Y damping"
              value={SPRINGS.hoverY.zeta}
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
          >
            <NumberControl
              label="Open speed"
              value={GOOEY.openSpeed}
              min={2}
              max={30}
              step={0.5}
              onChange={(value) => change(() => (GOOEY.openSpeed = value))}
            />
            <NumberControl
              label="Open damping"
              value={GOOEY.openDamping}
              min={0.2}
              max={1.5}
              step={0.01}
              onChange={(value) => change(() => (GOOEY.openDamping = value))}
            />
            <NumberControl
              label="Close speed"
              value={GOOEY.closeSpeed}
              min={5}
              max={50}
              step={0.5}
              onChange={(value) => change(() => (GOOEY.closeSpeed = value))}
            />
            <NumberControl
              label="Neck softness"
              value={GOOEY.neckSoftness}
              min={0}
              max={100}
              step={1}
              suffix=" px"
              onChange={(value) => change(() => (GOOEY.neckSoftness = value))}
            />
            <NumberControl
              label="Neck kick"
              value={GOOEY.kick}
              min={0}
              max={20}
              step={0.5}
              onChange={(value) => change(() => (GOOEY.kick = value))}
            />
            <NumberControl
              label="Morph open"
              value={MORPH.openSpeed}
              min={5}
              max={60}
              step={1}
              onChange={(value) => change(() => (MORPH.openSpeed = value))}
            />
            <NumberControl
              label="Morph cross"
              value={MORPH.crossSpeed}
              min={5}
              max={40}
              step={1}
              onChange={(value) => change(() => (MORPH.crossSpeed = value))}
            />
            <NumberControl
              label="Morph drop"
              value={MORPH.drop}
              min={0}
              max={120}
              step={1}
              suffix=" px"
              onChange={(value) => change(() => (MORPH.drop = value))}
            />
            <NumberControl
              label="Morph kick"
              value={MORPH.kick}
              min={0}
              max={20}
              step={0.5}
              onChange={(value) => change(() => (MORPH.kick = value))}
            />
          </Panel>

          <Panel
            title="Control optics"
            caption="The lens inside the range slider, switch and checkbox."
            hidden={tab !== 'optics'}
          >
            <NumberControl
              label="Refraction"
              value={sliderOptics.refraction}
              min={0}
              max={80}
              step={1}
              onChange={(value) => change(() => (sliderOptics.refraction = value))}
            />
            <NumberControl
              label="Rest refraction"
              value={sliderOptics.restRefraction}
              min={0}
              max={30}
              step={1}
              onChange={(value) => change(() => (sliderOptics.restRefraction = value))}
            />
            <NumberControl
              label="Bevel width"
              value={sliderOptics.bevelWidth}
              min={0}
              max={120}
              step={1}
              onChange={(value) => change(() => (sliderOptics.bevelWidth = value))}
            />
            <NumberControl
              label="Dispersion"
              value={sliderOptics.dispersion}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (sliderOptics.dispersion = value))}
            />
            <NumberControl
              label="Blur center"
              value={sliderOptics.blurCenter}
              min={0}
              max={4}
              step={0.05}
              onChange={(value) => change(() => (sliderOptics.blurCenter = value))}
            />
            <NumberControl
              label="Blur edge"
              value={sliderOptics.blurEdge}
              min={0}
              max={8}
              step={0.1}
              onChange={(value) => change(() => (sliderOptics.blurEdge = value))}
            />
            <NumberControl
              label="Frost blur"
              value={sliderOptics.frostBlur}
              min={0}
              max={20}
              step={0.5}
              onChange={(value) => change(() => (sliderOptics.frostBlur = value))}
            />
            <NumberControl
              label="Rim intensity"
              value={sliderOptics.rimIntensity}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => change(() => (sliderOptics.rimIntensity = value))}
            />
            <NumberControl
              label="Shadow opacity"
              value={sliderOptics.shadowOpacity}
              min={0}
              max={0.5}
              step={0.01}
              onChange={(value) => change(() => (sliderOptics.shadowOpacity = value))}
            />
          </Panel>
          </div>
        </aside>

        <div className="min-w-0">
          <Stage
            glow={palette.glow}
            innerClassName="relative flex min-h-[540px] flex-col items-center justify-center overflow-hidden px-6 py-12"
            className={`w-full ${randomized ? 'ring-1 ring-sky-300/35' : ''}`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 15%, ${hexToRgba(palette.accent, 0.28)}, transparent 38%), radial-gradient(circle at 82% 75%, ${hexToRgba(palette.secondary, 0.24)}, transparent 42%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)`,
                backgroundSize: 'auto, auto, 44px 44px, 44px 44px',
              }}
            />

            <div className="absolute top-5 left-5 flex items-center gap-2 text-[12px] text-white/55">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Live engine
            </div>
            <div className="absolute top-5 right-5 text-[12px] text-white/40">
              Tempo <span className="text-white/70">{tempo}</span>
            </div>

            <div className="relative grid w-full max-w-2xl gap-9 pt-8 md:grid-cols-2 md:items-start">
              <div className="flex flex-col items-center gap-5">
                <DemoLabel>Press</DemoLabel>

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

                <div className="flex flex-wrap items-center justify-center gap-3">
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
                <DemoLabel>Control</DemoLabel>
                <div className="w-full max-w-sm">
                  <RangeSlider
                    label="Control optics"
                    value={volume}
                    onChange={setVolume}
                    size={sliderSize}
                    color={palette.accent}
                    startIcon={sliderIcons ? 'sun' : 'none'}
                    endIcon={sliderIcons ? 'moon' : 'none'}
                    showValue={showValue}
                  />
                </div>

                <DemoLabel>Popup</DemoLabel>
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
                <p className="max-w-md text-center text-[12px] font-semibold text-white/55">
                  Press, drag, and open the popups. The bench follows the values on the left.
                </p>
                <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[12px] font-semibold text-white/45">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{ backgroundColor: palette.accent }}
                    />
                    {palette.name}
                  </span>
                  <span>·</span>
                  <span>button {buttonSize}</span>
                  <span>·</span>
                  <span>group {groupSize}</span>
                  <span>·</span>
                  <span>slider {sliderSize}</span>
                  <span>·</span>
                  <span>tint {clearTint.toFixed(2)}</span>
                  <span>·</span>
                  <span>glow {palette.glow}</span>
                </p>
              </div>
            </div>
          </Stage>
        </div>
      </div>
    </div>
  )
}
