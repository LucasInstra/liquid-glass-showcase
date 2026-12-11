import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

import { SelectDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

function DeliveryFormatExample() {
  const [speed, setSpeed] = useState<string | null>(null)
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Delivery and format"
      onReset={() => {
        setSpeed(null)
        setGeneration((value) => value + 1)
      }}
    >
      <Stage key={generation} className="max-w-[600px]"
        glow="emerald"
        innerClassName="relative flex min-h-[300px] flex-wrap items-start justify-center gap-6 px-6 py-12"
      >
        <div className="flex flex-col gap-3">
          <GlassSelect
            label="Delivery"
            placeholder="Choose a speed"
            value={speed}
            onValueChange={setSpeed}
            options={[
              { value: 'standard', label: 'Standard, 3-5 days' },
              { value: 'express', label: 'Express, tomorrow' },
              { value: 'pickup', label: 'Pickup in store', disabled: true },
            ]}
          />
          <p className="text-xs text-white/60">
            {speed ? `Selected: ${speed}` : 'Nothing selected yet'}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <GlassSelect
            label="Format"
            defaultValue="square"
            options={[
              { value: 'square', label: 'Square' },
              { value: 'wide', label: 'Widescreen' },
              { value: 'story', label: 'Story' },
            ]}
          />

        </div>
      </Stage>
    </Example>
  )
}

const tables = [
  { value: 'window', name: 'Window seat', price: '$24' },
  { value: 'counter', name: "Chef's counter", price: '$48' },
  { value: 'garden', name: 'Garden table', price: '$32' },
]

function RichOptionsExample() {
  return (
    <Example label="Rich options" resettable>
      <Stage glow="emerald" innerClassName="relative flex flex-col gap-3 p-5 sm:p-6">
        <GlassSelect
          tempo="quick"
          label={
            <span className="flex flex-wrap items-baseline gap-x-2">
              Table
              <span className="font-mono text-[10px] font-normal tracking-[0.18em] text-white/65 uppercase">
                Tonight
              </span>
            </span>
          }
          defaultValue="window"
          options={tables.map((table) => ({
            value: table.value,
            label: (
              <span className="flex w-full items-baseline justify-between gap-4">
                <span>{table.name}</span>
                <span className="font-mono text-[11px] tabular-nums text-white/65">{table.price}</span>
              </span>
            ),
          }))}
        />
        <p className="text-xs text-white/60">Prices include service.</p>
      </Stage>
    </Example>
  )
}

function InFormExample() {
  const [sent, setSent] = useState<string | null>(null)
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="In a form"
      onReset={() => {
        setSent(null)
        setGeneration((value) => value + 1)
      }}
    >
      <Stage glow="emerald" innerClassName="relative flex min-h-[320px] flex-col gap-3 p-5 sm:p-6">
        <form
          key={generation}
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            const entries = [...new FormData(event.currentTarget)]
              .map(([key, value]) => `${key}=${String(value)}`)
              .join(' · ')
            setSent(entries ? `FormData: ${entries}` : 'FormData: empty')
          }}
        >
          <GlassSelect
            label="Plan"
            name="plan"
            defaultValue="team"
            options={[
              { value: 'starter', label: 'Starter' },
              { value: 'team', label: 'Team' },
              { value: 'scale', label: 'Scale' },
            ]}
          />
          <GlassSelect
            label="Region"
            name="region"
            defaultValue="eu"
            disabled
            options={[
              { value: 'eu', label: 'Europe' },
              { value: 'us', label: 'Americas' },
              { value: 'apac', label: 'Asia Pacific' },
            ]}
          />
          <GlassButton
            type="submit"
            material="tinted"
            className="mt-1 self-start bg-emerald-600 text-white"
          >
            Submit
          </GlassButton>
        </form>
        <p role="status" className="font-mono text-[11px] leading-relaxed text-white/60">
          {sent ?? 'Submit to read FormData'}
        </p>
      </Stage>
    </Example>
  )
}

function DisabledAndGroupedExample() {
  return (
    <Example
      label="Disabled and grouped"
      note="A sold-out option, and a field that cannot change"
      resettable
    >
      <Stage
        glow="emerald"
        innerClassName="relative flex flex-wrap items-start justify-center gap-5 p-5 sm:p-6"
      >
        <GlassSelect
          label="Seat"
          defaultValue="balcony"
          options={[
            { value: 'stalls', label: 'Stalls' },
            { value: 'balcony', label: 'Balcony' },
            { value: 'front', label: 'Front row, sold out', disabled: true },
          ]}
        />
        <GlassSelect
          label="Ticket type"
          defaultValue="member"
          disabled
          options={[
            { value: 'guest', label: 'Guest' },
            { value: 'member', label: 'Member' },
            { value: 'staff', label: 'Staff' },
          ]}
        />
        <p className="w-full text-center text-xs text-white/60">
          Front row is sold out; the ticket type comes from your pass.
        </p>
      </Stage>
    </Example>
  )
}

export function SelectSection() {
  return (
    <Section
      id="select"
      index="06"
      kicker="Stretch"
      title="GlassSelect"
      defaultExample={<SelectDefault />}
    >
      <DeliveryFormatExample />
      <InFormExample />
      <RichOptionsExample />
      <DisabledAndGroupedExample />
    </Section>
  )
}
