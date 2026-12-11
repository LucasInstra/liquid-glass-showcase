import { useState } from 'react'
import NumberFlow from '@number-flow/react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Compass01Icon,
  GridIcon,
  HardDriveIcon,
  LayoutGridIcon,
  Layers01Icon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  Notification01Icon,
  Shield01Icon,
  UserCircleIcon,
} from '@hugeicons/core-free-icons'

import { GlassTabs } from '@/components/liquid-glass'

import { TabsDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

const ranges: Record<string, number> = { day: 8.4, week: 52.1, month: 214, year: 2480 }

function StatsPeriodExample() {
  const [range, setRange] = useState('week')

  return (
    <Example label="Stats period" onReset={() => setRange('week')}>
      <Stage className="max-w-md" glow="violet" innerClassName="relative flex flex-col items-center gap-10 px-6 py-12">
        <div className="text-center">
          <p className="text-6xl font-semibold tracking-[-0.04em] text-white tabular-nums sm:text-7xl">
            <NumberFlow value={ranges[range]} locales="en-US" />
            <span className="ml-2 text-2xl font-medium text-white/65">km</span>
          </p>
          <p className="mt-2 text-sm text-white/70">
            Distance {range === 'day' ? 'today' : range === 'week' ? 'this week' : range === 'month' ? 'this month' : 'this year'}
          </p>
        </div>
        <GlassTabs
          aria-label="Period"
          size="lg"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'day', label: 'Day' },
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </Stage>
    </Example>
  )
}

const outputs = {
  airpods: 'AirPods',
  mac: 'This Mac',
  studio: 'Studio',
} as const

type Output = keyof typeof outputs

function NowPlayingExample() {
  const [output, setOutput] = useState<Output>('airpods')

  return (
    <Example label="Now playing" onReset={() => setOutput('airpods')}>
      <Stage className="max-w-md" glow="rose" innerClassName="relative flex flex-col gap-8 px-6 py-12">
        <div className="flex items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-[linear-gradient(140deg,#f43f5e_0%,#a855f7_52%,#22d3ee_100%)] text-white shadow-[0_18px_40px_-22px_rgba(244,63,94,0.9)]">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-6" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] text-white/65 uppercase">
              Now playing
            </p>
            <p className="mt-1 truncate text-3xl font-semibold tracking-[-0.03em] text-white">
              Glass Hours
            </p>
            <p className="truncate text-sm text-white/65">Ariah · Room 404</p>
          </div>
        </div>

        <GlassTabs
          aria-label="Output"
          size="lg"
          highlightClassName="bg-rose-300"
          value={output}
          onValueChange={setOutput}
          options={[
            { value: 'airpods', label: 'AirPods' },
            { value: 'mac', label: 'This Mac' },
            { value: 'studio', label: 'Studio' },
          ]}
        />

        <div className="space-y-2.5">
          <div
            role="progressbar"
            aria-label="Track progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={38}
            className="h-1.5 overflow-hidden rounded-full bg-white/10"
          >
            <div className="h-full w-[38%] rounded-full bg-rose-300" />
          </div>
          <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
            <span>1:32</span>
            <span className="truncate">Playing on {outputs[output]}</span>
            <span>3:58</span>
          </div>
        </div>
      </Stage>
    </Example>
  )
}

function IconSegmentsExample() {
  const [view, setView] = useState('grid')
  const [density, setDensity] = useState('compact')

  return (
    <Example
      label="Icon segments"
      onReset={() => {
        setView('grid')
        setDensity('compact')
      }}
    >
      <Stage glow="cyan" innerClassName="relative flex flex-col items-start gap-4 p-5 sm:p-6">
        <GlassTabs
          aria-label="View"
          size="sm"
          highlightClassName="bg-cyan-300"
          value={view}
          onValueChange={setView}
          options={[
            { value: 'grid', label: 'Grid', icon: <HugeiconsIcon icon={LayoutGridIcon} /> },
            { value: 'list', label: 'List', icon: <HugeiconsIcon icon={Layers01Icon} /> },
            { value: 'map', label: 'Map', icon: <HugeiconsIcon icon={Compass01Icon} /> },
          ]}
        />
        <GlassTabs
          aria-label="Layout"
          size="sm"
          highlightClassName="bg-cyan-300"
          value={density}
          onValueChange={setDensity}
          options={[
            { value: 'compact', label: '', icon: <HugeiconsIcon icon={LayoutGridIcon} />, 'aria-label': 'Compact' },
            { value: 'comfortable', label: '', icon: <HugeiconsIcon icon={Layers01Icon} />, 'aria-label': 'Comfortable' },
            { value: 'tiles', label: '', icon: <HugeiconsIcon icon={GridIcon} />, 'aria-label': 'Tiles' },
            { value: 'more', label: '', icon: <HugeiconsIcon icon={MoreHorizontalIcon} />, 'aria-label': 'More views' },
          ]}
        />
      </Stage>
    </Example>
  )
}

const panes = {
  profile: {
    title: 'Profile',
    copy: 'Name, handle and the photo shown on the account.',
  },
  alerts: {
    title: 'Notifications',
    copy: 'Mentions and replies arrive at once; the digest waits for Monday.',
  },
  storage: {
    title: 'Storage',
    copy: '18.4 GB of 64 GB used. Old exports are cleared after 30 days.',
  },
  access: {
    title: 'Access',
    copy: 'Two admins can edit the workspace; everyone else can view and comment.',
  },
} as const

type Pane = keyof typeof panes

function VerticalSettingsExample() {
  const [pane, setPane] = useState<Pane>('profile')
  const active = panes[pane]

  return (
    <Example label="Vertical settings" onReset={() => setPane('profile')}>
      <Stage className="max-w-lg" glow="emerald" innerClassName="relative p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <GlassTabs
            aria-label="Settings"
            orientation="vertical"
            size="sm"
            className="self-start"
            value={pane}
            onValueChange={setPane}
            options={[
              { value: 'profile', label: 'Profile', icon: <HugeiconsIcon icon={UserCircleIcon} /> },
              { value: 'alerts', label: 'Alerts', icon: <HugeiconsIcon icon={Notification01Icon} /> },
              { value: 'storage', label: 'Storage', icon: <HugeiconsIcon icon={HardDriveIcon} /> },
              { value: 'access', label: 'Access', icon: <HugeiconsIcon icon={Shield01Icon} /> },
            ]}
          />
          <div className="min-h-24 min-w-0 flex-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">{active.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">{active.copy}</p>
          </div>
        </div>
      </Stage>
    </Example>
  )
}

export function TabsSection() {
  return (
    <Section
      id="tabs"
      index="05"
      kicker="Travel"
      title="GlassTabs"
      defaultExample={<TabsDefault />}
    >
      <StatsPeriodExample />
      <NowPlayingExample />
      <IconSegmentsExample />
      <VerticalSettingsExample />
    </Section>
  )
}
