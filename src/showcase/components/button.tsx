import { useState } from 'react'
import type { CSSProperties } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AddIcon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
  LinkSquare02Icon,
  Loading03Icon,
  SparklesIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from '@hugeicons/core-free-icons'

import { GlassButton, type GlassButtonSize } from '@/components/liquid-glass'
import { ButtonDefault } from '../Defaults'
import { DemoLabel, Example, Row, Section, Stage, wait } from '../ui'

const gridStyle = {
  backgroundImage:
    'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
  backgroundSize: '40px 40px',
}

const photoStyle = {
  background:
    'linear-gradient(155deg, #0b1224 0%, #1d4ed8 24%, #7c3aed 50%, #db2777 74%, #f59e0b 100%)',
}

const caption =
  'font-mono text-[10px] tracking-[0.2em] text-white/85 uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]'

const toolbarIcons = [
  { icon: TextBoldIcon, label: 'Bold' },
  { icon: TextItalicIcon, label: 'Italic' },
  { icon: TextUnderlineIcon, label: 'Underline' },
] as const

const toolbarSamples = [
  { size: 'sm', tint: 0.2 },
  { size: 'sm', tint: 0.7 },
  { size: 'md', tint: 0.2 },
  { size: 'md', tint: 0.7 },
  { size: 'lg', tint: 0.2 },
  { size: 'lg', tint: 0.7 },
] as const

function Toolbar({ size, tint }: { size: GlassButtonSize; tint: number }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/25 p-1">
      {toolbarIcons.map(({ icon, label }) => (
        <GlassButton
          key={label}
          size={size}
          material="clear"
          tint={tint}
          aria-label={label}
          className={size === 'sm' ? 'w-8 px-0!' : 'w-10 px-0!'}
        >
          <HugeiconsIcon icon={icon} />
        </GlassButton>
      ))}
    </div>
  )
}

function AnatomyExample() {
  return (
    <Example label="Anatomy">
      <Stage className="max-w-xl" glow="blue" innerClassName="relative p-6 sm:p-9">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={gridStyle} />
        <div className="relative space-y-8">
          <Row label="material">
            <GlassButton size="lg">Clear</GlassButton>
            <GlassButton size="lg" material="tinted" className="bg-blue-600 text-white">
              Save
            </GlassButton>
            <GlassButton size="lg" material="tinted" className="bg-rose-600 text-white">
              Delete
            </GlassButton>
            <GlassButton size="lg" material="tinted" className="border border-black/15 bg-white text-neutral-900">
              Share
            </GlassButton>
          </Row>

          <Row label="size">
            <GlassButton size="sm" material="tinted" className="bg-emerald-600 text-white">
              sm
            </GlassButton>
            <GlassButton size="md" material="tinted" className="bg-emerald-600 text-white">
              md
            </GlassButton>
            <GlassButton size="lg" material="tinted" className="bg-emerald-600 text-white">
              lg
            </GlassButton>
            <GlassButton size="xl" material="tinted" className="bg-emerald-600 text-white">
              xl
            </GlassButton>
          </Row>

          <Row label="tint">
            <div
              className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(105deg,#1d4ed8_0%,#6d28d9_35%,#be185d_68%,#0f766e_100%)] p-3"
              style={{ '--glass-tint': '#ffffff' } as CSSProperties}
            >
              <div className="relative flex flex-wrap items-center gap-2.5">
                {[0, 0.3, 0.6, 1].map((tint) => (
                  <GlassButton key={tint} size="lg" tint={tint} className="w-20 px-0">
                    {tint}
                  </GlassButton>
                ))}
              </div>
            </div>
          </Row>

          <Row label="icon">
            <GlassButton
              size="lg"
              icon={<HugeiconsIcon icon={ArrowLeft02Icon} />}
              iconPosition="start"
            >
              Back
            </GlassButton>
            <GlassButton
              size="lg"
              material="tinted"
              className="bg-violet-600 text-white"
              icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
            >
              Next
            </GlassButton>
            <GlassButton
              size="lg"
              material="tinted"
              aria-label="Add"
              className="w-12 bg-amber-500 !px-0 text-neutral-950"
            >
              <HugeiconsIcon icon={AddIcon} />
            </GlassButton>
          </Row>

          <Row label="asChild">
            <GlassButton
              asChild
              size="lg"
              material="tinted"
              className="bg-sky-600 text-white"
              icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
            >
              <a href="#tabs">Jump to tabs</a>
            </GlassButton>
            <GlassButton size="lg" pull={false}>
              No pull
            </GlassButton>
          </Row>
        </div>
      </Stage>
    </Example>
  )
}

function PendingButton() {
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle')

  return (
    <GlassButton
      size="md"
      material="tinted"
      className="bg-emerald-600 text-white"
      icon={
        state === 'saved' ? (
          <HugeiconsIcon icon={CheckmarkCircle02Icon} />
        ) : state === 'saving' ? (
          <HugeiconsIcon icon={Loading03Icon} className="animate-spin" />
        ) : undefined
      }
      onClick={async () => {
        setState('saving')
        await wait(1200)
        setState('saved')
      }}
    >
      {state === 'saving' ? 'Saving' : state === 'saved' ? 'Saved' : 'Save changes'}
    </GlassButton>
  )
}

function StatesExample() {
  return (
    <Example label="States" note="Press Save changes: it runs for 1.2 s" resettable>
      <Stage className="max-w-xl" glow="emerald" innerClassName="relative space-y-8 p-6 sm:p-9">
        <Row label="pending">
          <PendingButton />
          <span className="font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
            async result
          </span>
        </Row>

        <Row label="disabled">
          <GlassButton size="md" disabled>
            Preview
          </GlassButton>
          <GlassButton size="md" material="tinted" className="bg-blue-600 text-white" disabled>
            Publish
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            aria-label="Add"
            className="w-10 bg-amber-500 !px-0 text-neutral-950"
            disabled
          >
            <HugeiconsIcon icon={AddIcon} />
          </GlassButton>
        </Row>

        <Row label="icons">
          <GlassButton size="md" aria-label="Add" className="w-10 px-0!">
            <HugeiconsIcon icon={AddIcon} />
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            aria-label="Sparkle"
            className="w-10 bg-violet-600 px-0! text-white"
          >
            <HugeiconsIcon icon={SparklesIcon} />
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            aria-label="Next"
            className="w-10 bg-sky-600 px-0! text-white"
          >
            <HugeiconsIcon icon={ArrowRight02Icon} />
          </GlassButton>
        </Row>

        <Row label="tinted">
          <GlassButton size="md" material="tinted" className="bg-blue-600 text-white">
            Save
          </GlassButton>
          <GlassButton size="md" material="tinted" className="bg-rose-600 text-white">
            Delete
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            className="border border-black/15 bg-white text-neutral-900"
          >
            Share
          </GlassButton>
        </Row>

        <Row label="link">
          <GlassButton
            asChild
            size="md"
            icon={<HugeiconsIcon icon={LinkSquare02Icon} />}
            iconPosition="start"
          >
            <a href="#tabs">Read the docs</a>
          </GlassButton>
          <GlassButton size="md" pull={false}>
            No pull
          </GlassButton>
        </Row>
      </Stage>
    </Example>
  )
}

function ToolbarExample() {
  return (
    <Example label="Toolbar over imagery" note="clear glass at tint 0.2 and 0.7">
      <Stage
        glow={null}
        className="border-white/10"
        innerClassName="relative p-6"
        style={photoStyle}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(45% 55% at 78% 18%, rgba(255,255,255,0.55), transparent 62%)',
          }}
        />
        <div className="relative flex flex-wrap items-start gap-x-6 gap-y-5">
          {toolbarSamples.map(({ size, tint }) => (
            <div key={`${size}-${tint}`} className="flex flex-col items-start gap-2">
              <span className={caption}>
                {size} · tint {tint}
              </span>
              <Toolbar size={size} tint={tint} />
            </div>
          ))}
        </div>
      </Stage>
    </Example>
  )
}

function DisabledTempoExample() {
  const [saved, setSaved] = useState(false)
  const swapLabel = () => setSaved((value) => !value)

  return (
    <Example
      label="Disabled and tempo"
      note="Press either button: both labels swap, at different speeds"
      onReset={() => setSaved(false)}
    >
      <Stage glow="blue" innerClassName="relative space-y-8 p-6 sm:p-9">
        <Row label="tempo">
          <div className="flex flex-wrap items-start gap-3">
            {(['default', 'quick'] as const).map((tempo) => (
              <div key={tempo} className="flex flex-col items-start gap-2">
                <DemoLabel>{tempo}</DemoLabel>
                <GlassButton size="lg" tempo={tempo} onClick={swapLabel}>
                  {saved ? 'Saved' : 'Save'}
                </GlassButton>
              </div>
            ))}
          </div>
        </Row>

        <Row label="disabled">
          <GlassButton size="lg" material="tinted" className="bg-blue-600 text-white" disabled>
            Publish
          </GlassButton>
        </Row>

        <Row label="xl">
          <GlassButton
            size="xl"
            material="tinted"
            className="bg-blue-600 text-white"
            icon={<HugeiconsIcon icon={SparklesIcon} />}
            iconPosition="start"
          >
            Start
          </GlassButton>
        </Row>
      </Stage>
    </Example>
  )
}

export function ButtonSection() {
  return (
    <Section
      id="button"
      index="01"
      kicker="Press"
      title="GlassButton"
      defaultExample={<ButtonDefault />}
    >
      <AnatomyExample />
      <StatesExample />
      <ToolbarExample />
      <DisabledTempoExample />
    </Section>
  )
}
