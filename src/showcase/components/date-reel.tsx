import { useState } from 'react'
import { createDateInputController } from '@ui-sdk/react/date-input'
import { createTimeInputController } from '@ui-sdk/react/time-input'

import { GlassButton } from '@/components/liquid-glass'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { DateReelDefault } from '../Defaults'
import { DemoLabel, Example, Section, Stage } from '../ui'

const WEEKENDS = { weekday: [0, 6] } as const

const TIME_PRESETS = [
  { label: '9:00 AM', value: '09:00', tone: 'bg-white text-neutral-900 border border-black/15' },
  { label: '12:30 PM', value: '12:30', tone: 'bg-violet-600 text-white' },
  { label: '6:45 PM', value: '18:45', tone: 'bg-orange-500 text-white' },
] as const

const clock = (value: string | null) => {
  if (!value) return 'No time'
  const [hour, minute = 0] = value.split(':').map(Number)
  const h = hour % 12 || 12
  return `${h}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

const longDate = (value: string | null) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })
    : 'No date'

function ScheduledSend() {
  const [sentAt, setSentAt] = useState<string | null>('2026-12-10T09:00')
  const [controller] = useState(() => createDateInputController())

  const pretty = sentAt
    ? `${new Date(sentAt).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })} at ${new Date(sentAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    : 'No date'

  const setPreset = (kind: 'hour' | 'tomorrow' | 'monday') => {
    const date = new Date()
    if (kind === 'hour') date.setHours(date.getHours() + 1)
    if (kind === 'tomorrow') {
      date.setDate(date.getDate() + 1)
      date.setHours(9, 0, 0, 0)
    }
    if (kind === 'monday') {
      const delta = (8 - date.getDay()) % 7 || 7
      date.setDate(date.getDate() + delta)
      date.setHours(9, 0, 0, 0)
    }
    const pad = (n: number) => String(n).padStart(2, '0')
    const value = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
    setSentAt(value)
    controller.setValue(value)
  }

  return (
    <Example
      label="Scheduled send"
      onReset={() => {
        const initial = '2026-12-10T09:00'
        setSentAt(initial)
        controller.setValue(initial)
      }}
    >
      <Stage className="max-w-md" glow="amber" innerClassName="relative flex flex-col items-center gap-7 px-6 py-12">
        <DemoLabel>Send at</DemoLabel>
        <div className="flex w-full max-w-sm justify-center">
          <GlassDateReel
            aria-label="Send at"
            defaultValue={sentAt ?? undefined}
            controller={controller}
            intro={false}
            minuteStep={5}
            onValueChange={(value: string | null) => setSentAt(value)}
          />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <GlassButton
            size="md"
            material="tinted"
            className="bg-orange-500 text-white"
            onClick={() => setPreset('hour')}
          >
            In an hour
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            className="border border-black/15 bg-white text-neutral-900"
            onClick={() => setPreset('tomorrow')}
          >
            Tomorrow, 9:00
          </GlassButton>
          <GlassButton
            size="md"
            material="tinted"
            className="bg-violet-600 text-white"
            onClick={() => setPreset('monday')}
          >
            Monday, 9:00
          </GlassButton>
        </div>
        <p className="text-sm text-white/70">{pretty}</p>
      </Stage>
    </Example>
  )
}

function DateOnly() {
  const [day, setDay] = useState<string | null>('2026-12-10')
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Date only"
      note="Weekends unavailable"
      onReset={() => {
        setDay('2026-12-10')
        setGeneration((value) => value + 1)
      }}
    >
      <Stage className="max-w-md" glow="cyan" innerClassName="relative flex flex-col items-center gap-6 px-6 py-10">
        <DemoLabel>Book a day</DemoLabel>
        <GlassDateReel
          key={generation}
          aria-label="Book a day"
          mode="date"
          defaultValue={day ?? undefined}
          min="2026-12-01"
          max="2027-12-31"
          unavailable={WEEKENDS}
          intro={false}
          onValueChange={(value: string | null) => setDay(value)}
        />
        <p className="text-sm text-white/70">{longDate(day)}</p>
      </Stage>
    </Example>
  )
}

function DateInForm() {
  const initial = '2026-12-14'
  const [day, setDay] = useState<string | null>(initial)
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Date in a form"
      note="Panel and status line"
      onReset={() => {
        setDay(initial)
        setGeneration((value) => value + 1)
      }}
    >
      <Stage
        className="max-w-md"
        glow="emerald"
        innerClassName="relative flex justify-center px-4 py-3.5"
      >
        <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex flex-col items-center gap-2">
            <DemoLabel>Departure date</DemoLabel>
            <GlassDateReel
              key={generation}
              aria-label="Departure date"
              mode="date"
              defaultValue={day ?? undefined}
              min="2026-12-01"
              max="2027-12-31"
              intro={false}
              onValueChange={(value: string | null) => setDay(value)}
            />
            <p className="w-full border-t border-white/[0.07] pt-2.5 text-center text-[13px] text-white/70">
              {day ? `Departing ${longDate(day)}` : 'Pick a date to continue'}
            </p>
          </div>
        </div>
      </Stage>
    </Example>
  )
}

function TimeOnly() {
  const [time, setTime] = useState<string | null>('09:30')
  const [controller] = useState(() => createTimeInputController())

  const setPreset = (value: string) => {
    setTime(value)
    controller.setValue(value)
  }

  return (
    <Example
      label="Time only, 12h"
      note="15-minute steps"
      onReset={() => {
        setTime('09:30')
        controller.setValue('09:30')
      }}
    >
      <Stage className="max-w-sm" glow="violet" innerClassName="relative flex flex-col items-center gap-6 px-6 py-10">
        <DemoLabel>Reminder</DemoLabel>
        <GlassDateReel
          aria-label="Reminder time"
          mode="time"
          hourCycle={12}
          minuteStep={15}
          defaultValue={time ?? undefined}
          controller={controller}
          intro={false}
          onValueChange={(value: string | null) => setTime(value)}
        />
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TIME_PRESETS.map((preset) => (
            <GlassButton
              key={preset.value}
              size="md"
              material="tinted"
              className={preset.tone}
              onClick={() => setPreset(preset.value)}
            >
              {preset.label}
            </GlassButton>
          ))}
        </div>
        <p className="text-sm text-white/70">{clock(time)}</p>
      </Stage>
    </Example>
  )
}

export function DateReelSection() {
  return (
    <Section
      id="date-reel"
      index="15"
      kicker="Spin"
      title="GlassDateReel"
      defaultExample={<DateReelDefault />}
    >
      <DateOnly />
      <DateInForm />
      <ScheduledSend />
      <TimeOnly />
    </Section>
  )
}
