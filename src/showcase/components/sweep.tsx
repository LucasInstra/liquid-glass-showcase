import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { SweepDefault } from '../Defaults'
import { DemoLabel, Example, Section, Stage, wait } from '../ui'

function EnterProduct() {
  const [inside, setInside] = useState(false)

  const enter = (element: HTMLButtonElement) => {
    const work = wait(1200)
    const change = () => setInside(true)
    const played = sweepPage({ ...sweepFrom(element), work, change })
    if (!played) void work.then(change)
  }

  return (
    <Stage className="max-w-lg"
      glow="rose"
      innerClassName="relative flex min-h-[280px] flex-col items-center justify-center gap-7 px-6 py-12 text-center"
    >
      {inside ? (
        <>
          <DemoLabel>Page two</DemoLabel>
          <p className="max-w-md text-2xl font-semibold tracking-tight text-white">
            The trip has begun. The wave left this page behind you.
          </p>
          <GlassButton onClick={() => setInside(false)}>Back to start</GlassButton>
        </>
      ) : (
        <>
          <DemoLabel>Page one</DemoLabel>
          <p className="max-w-md text-2xl font-semibold tracking-tight text-white">
            One click that turns the page, not just a button that changes state.
          </p>
          <GlassButton
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white ring-1 ring-white/15"
            onClick={(event) => enter(event.currentTarget as HTMLButtonElement)}
          >
            Enter the product
          </GlassButton>
        </>
      )}
    </Stage>
  )
}

function RingFromCenter() {
  const [inside, setInside] = useState(false)

  const open = (element: HTMLButtonElement) => {
    const work = wait(1100)
    const change = () => setInside(true)
    const played = sweepPage({ ...sweepFrom(element, 'center'), work, change })
    if (!played) void work.then(change)
  }

  return (
    <Stage className="max-w-sm"
      glow="violet"
      innerClassName="relative flex min-h-[260px] flex-col items-center justify-center gap-6 px-6 py-12 text-center"
    >
      {inside ? (
        <>
          <DemoLabel>Page two</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            The ring left the button behind and carried the page with it.
          </p>
          <GlassButton onClick={() => setInside(false)}>Back to start</GlassButton>
        </>
      ) : (
        <>
          <DemoLabel>Page one</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            A wave that opens from the button you press, not from a side of the screen.
          </p>
          <GlassButton
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white ring-1 ring-white/15"
            onClick={(event) => open(event.currentTarget as HTMLButtonElement)}
          >
            Open the studio
          </GlassButton>
        </>
      )}
    </Stage>
  )
}

function FromTop() {
  const [inside, setInside] = useState(false)

  const start = (element: HTMLButtonElement) => {
    const work = wait(1200)
    const change = () => setInside(true)
    const played = sweepPage({
      ...sweepFrom(element, 'top'),
      colors: ['#0c1a3d', '#2563eb', '#38bdf8', '#e0f2fe'],
      work,
      change,
    })
    if (!played) void work.then(change)
  }

  return (
    <Stage className="max-w-sm"
      glow="blue"
      innerClassName="relative flex min-h-[280px] flex-col items-center justify-center gap-6 px-6 py-12 text-center"
    >
      {inside ? (
        <>
          <DemoLabel>Page two</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            The wave came down from the top edge in four blues and left the report behind.
          </p>
          <GlassButton onClick={() => setInside(false)}>Back to start</GlassButton>
        </>
      ) : (
        <>
          <DemoLabel>Page one</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            A sweep that starts at the top edge of the screen, not at the button you press.
          </p>
          <GlassButton
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white ring-1 ring-white/15"
            onClick={(event) => start(event.currentTarget as HTMLButtonElement)}
          >
            Load the report
          </GlassButton>
        </>
      )}
    </Stage>
  )
}

function OwnPalette() {
  const [inside, setInside] = useState(false)

  const turn = (element: HTMLButtonElement) => {
    const work = wait(700)
    const change = () => setInside(true)
    const played = sweepPage({
      ...sweepFrom(element),
      colors: ['#0b3d2e', '#10b981', '#6ee7b7', '#ecfdf5'],
      tune: { gather: 650, snap: 420 },
      work,
      change,
    })
    if (!played) void work.then(change)
  }

  return (
    <Stage className="max-w-sm"
      glow="emerald"
      innerClassName="relative flex min-h-[260px] flex-col items-center justify-center gap-6 px-6 py-12 text-center"
    >
      {inside ? (
        <>
          <DemoLabel>Page two</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            The wave ran through four greens, deep at the back and pale at the front.
          </p>
          <GlassButton onClick={() => setInside(false)}>Back to start</GlassButton>
        </>
      ) : (
        <>
          <DemoLabel>Page one</DemoLabel>
          <p className="max-w-xs text-xl font-semibold tracking-tight text-white">
            Colours of your own, and a turn that spends less time leaning in.
          </p>
          <GlassButton
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white ring-1 ring-white/15"
            onClick={(event) => turn(event.currentTarget as HTMLButtonElement)}
          >
            Try the palette
          </GlassButton>
        </>
      )}
    </Stage>
  )
}

export function SweepSection() {
  return (
    <Section
      id="sweep"
      index="22"
      kicker="Turn"
      title="sweepPage"
      defaultExample={<SweepDefault />}
    >
      <Example label="Ring from center" resettable>
        <RingFromCenter />
      </Example>
      <Example label="From top" resettable>
        <FromTop />
      </Example>
      <Example label="Enter product" resettable>
        <EnterProduct />
      </Example>
      <Example label="Own palette" resettable>
        <OwnPalette />
      </Example>
    </Section>
  )
}
