import { useState } from 'react'

import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { CheckboxDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

const channels = ['Product updates', 'Design notes', 'Release digest'] as const

const shapes = [
  { shape: 'rounded', label: 'Rounded', color: '#38bdf8', swell: 1.12 },
  { shape: 'circle', label: 'Circle', color: '#f472b6', swell: 1.32 },
] as const

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const

function PreferencesDemo() {
  const [newsletter, setNewsletter] = useState(true)
  const [remember, setRemember] = useState(false)
  const [terms, setTerms] = useState(false)

  return (
    <Stage className="max-w-xs" glow="rose" innerClassName="relative flex flex-col items-center px-6 py-12">
      <div className="flex w-full max-w-md flex-col gap-7">
        <Checkbox
          label="Product updates"
          description="One email a week, no noise"
          checked={newsletter}
          onChange={setNewsletter}
        />
        <Checkbox
          label="Remember this device"
          description="Skips verification for 30 days"
          checked={remember}
          onChange={setRemember}
          shape="circle"
          color="#34d399"
        />
        <Checkbox
          label="Accept terms"
          description="Required to continue"
          checked={terms}
          onChange={setTerms}
          disabled
        />
      </div>
    </Stage>
  )
}

function ShapeStatesDemo() {
  const [reminders, setReminders] = useState(false)
  const [digest, setDigest] = useState(true)

  return (
    <Stage
      className="w-full max-w-xs"
      glow="emerald"
      innerClassName="relative flex min-h-[215px] flex-col justify-center px-6 py-8"
    >
      <div className="flex flex-col gap-6">
        <Checkbox
          label="Reminders"
          description="A nudge at 9:00"
          shape="circle"
          color="#f472b6"
          checked={reminders}
          onChange={setReminders}
        />
        <Checkbox
          label="Weekly digest"
          description="Every Friday morning"
          shape="rounded"
          color="#38bdf8"
          checked={digest}
          onChange={setDigest}
        />
        <Checkbox
          label="Beta channels"
          description="Not available on this plan"
          shape="circle"
          checked
          disabled
        />
      </div>
    </Stage>
  )
}

function SelectAllDemo() {
  const [selected, setSelected] = useState([true, true, false])
  const count = selected.filter(Boolean).length
  const all = selected.every(Boolean)

  const setAll = (next: boolean) => setSelected(channels.map(() => next))
  const setOne = (index: number, next: boolean) =>
    setSelected((current) => current.map((value, at) => (at === index ? next : value)))

  return (
    <Stage className="w-full max-w-[300px]" glow="cyan" innerClassName="relative flex flex-col gap-5 px-6 py-10">
      <Checkbox
        label="All channels"
        description={all ? 'Every channel is active' : `${count} of ${channels.length} active`}
        checked={all}
        onChange={setAll}
        color="#22d3ee"
      />
      <div className="ml-2 flex flex-col gap-4 border-l border-white/10 pl-5">
        {channels.map((label, index) => (
          <Checkbox
            key={label}
            label={label}
            checked={selected[index]}
            onChange={(next) => setOne(index, next)}
          />
        ))}
      </div>
    </Stage>
  )
}

function SizesDemo() {
  const [on, setOn] = useState<Set<string>>(
    () => new Set<string>(['rounded-sm', 'rounded-lg', 'circle-sm', 'circle-md']),
  )

  const toggle = (key: string) => (next: boolean) =>
    setOn((current) => {
      const draft = new Set(current)
      if (next) draft.add(key)
      else draft.delete(key)
      return draft
    })

  return (
    <Stage className="w-full max-w-[320px]" glow="violet" innerClassName="relative flex flex-col gap-7 px-6 py-9">
      {shapes.map(({ shape, label, color, swell }) => (
        <div key={shape} className="flex flex-col gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">{label}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
            {sizes.map(({ size, label: sizeLabel }) => {
              const key = `${shape}-${size}`
              return (
                <Checkbox
                  key={key}
                  label={sizeLabel}
                  size={size}
                  shape={shape}
                  color={color}
                  swell={swell}
                  checked={on.has(key)}
                  onChange={toggle(key)}
                />
              )
            })}
          </div>
        </div>
      ))}
    </Stage>
  )
}

export function CheckboxSection() {
  return (
    <Section
      id="checkbox"
      index="14"
      kicker="Tick"
      title="Checkbox"
      defaultExample={<CheckboxDefault />}
    >
      <Example label="Preferences" className="w-full max-w-xs" resettable>
        <PreferencesDemo />
      </Example>
      <Example
        label="Disabled and circle"
        note="Mixed shapes, one locked"
        className="w-full max-w-xs"
        resettable
      >
        <ShapeStatesDemo />
      </Example>
      <Example label="Select all" className="w-full max-w-[300px]" resettable>
        <SelectAllDemo />
      </Example>
      <Example
        label="Sizes and shapes"
        note="Press to feel the swell"
        className="w-full max-w-[320px]"
        resettable
      >
        <SizesDemo />
      </Example>
    </Section>
  )
}
