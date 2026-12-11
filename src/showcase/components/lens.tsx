import { useState } from 'react'
import NumberFlow from '@number-flow/react'

import { GlassLens } from '@/components/liquid-glass'
import { LensDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

const plans = {
  Monthly: { price: 12, note: 'per month, cancel anytime' },
  Yearly: { price: 96, note: 'per year, four months free' },
}
type Plan = keyof typeof plans

const usd = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const

const sorts = {
  Newest: 'Showing newest first',
  Oldest: 'Showing oldest first',
  'Top rated': 'Showing highest rated first',
}
type Sort = keyof typeof sorts

const regions = ['Auto', 'EU', 'US']

const periods = {
  Day: 'Showing the last 24 hours',
  Week: 'Showing the last 7 days',
  Month: 'Showing the last 30 days',
}
type Period = keyof typeof periods

export function LensSection() {
  const [plan, setPlan] = useState<Plan>('Yearly')
  const [sort, setSort] = useState<Sort>('Newest')
  const [period, setPeriod] = useState<Period>('Week')

  return (
    <Section
      id="lens"
      index="21"
      kicker="Building block"
      title="GlassLens"
      defaultExample={<LensDefault />}
    >
      <Example label="Billing toggle" onReset={() => setPlan('Yearly')}>
        <Stage className="max-w-sm" glow="violet" innerClassName="relative flex flex-col items-center gap-8 px-6 py-14">
          <div className="text-center">
            <p className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">
              <NumberFlow value={plans[plan].price} locales="en-US" format={usd} />
            </p>
            <p className="mt-2 text-sm text-white/70">{plans[plan].note}</p>
          </div>
          <div
            role="radiogroup"
            aria-label="Billing"
            className="relative isolate inline-flex gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-1.5"
          >
            <GlassLens value={plan} />
            {(Object.keys(plans) as Plan[]).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={p === plan}
                onClick={() => setPlan(p)}
                className={`relative h-11 cursor-pointer rounded-xl px-7 text-[15px] font-semibold ${
                  p === plan ? 'text-neutral-900 [[data-glass-traveling]_&]:text-white/80' : 'text-white/75'
                }`}
              >
                {p === plan && (
                  <span
                    data-glass-highlight
                    className="absolute inset-0 rounded-xl bg-white [[data-glass-moving]_&]:opacity-0"
                  />
                )}
                <span className="relative z-20">{p}</span>
              </button>
            ))}
          </div>
        </Stage>
      </Example>

      <Example label="Three options" onReset={() => setPeriod('Week')}>
        <Stage
          className="w-full max-w-sm"
          glow="emerald"
          innerClassName="relative flex min-h-[300px] flex-col items-center justify-center gap-7 px-6 py-12"
        >
          <div
            role="radiogroup"
            aria-label="Reporting period"
            className="relative isolate flex w-full gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-1.5"
          >
            <GlassLens value={period} />
            {(Object.keys(periods) as Period[]).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={p === period}
                onClick={() => setPeriod(p)}
                className={`relative h-11 flex-1 cursor-pointer rounded-xl px-4 text-[15px] font-semibold ${
                  p === period ? 'text-neutral-900 [[data-glass-traveling]_&]:text-white/80' : 'text-white/75'
                }`}
              >
                {p === period && (
                  <span
                    data-glass-highlight
                    className="absolute inset-0 rounded-xl bg-white [[data-glass-moving]_&]:opacity-0"
                  />
                )}
                <span className="relative z-20">{p}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-white/70">{periods[period]}</p>
        </Stage>
      </Example>

      <Example label="Vertical" onReset={() => setSort('Newest')}>
        <Stage
          className="w-full max-w-xs"
          glow="cyan"
          innerClassName="relative flex flex-col items-start gap-5 px-6 py-8"
        >
          <div
            role="radiogroup"
            aria-label="Sort order"
            aria-orientation="vertical"
            className="relative isolate flex w-full flex-col gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-1.5"
          >
            <GlassLens value={sort} orientation="vertical" />
            {(Object.keys(sorts) as Sort[]).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={s === sort}
                onClick={() => setSort(s)}
                className={`relative flex h-10 w-full cursor-pointer items-center rounded-xl px-4 text-left text-sm font-semibold ${
                  s === sort ? 'text-neutral-900 [[data-glass-traveling]_&]:text-white/80' : 'text-white/75'
                }`}
              >
                {s === sort && (
                  <span
                    data-glass-highlight
                    className="absolute inset-0 rounded-xl bg-white [[data-glass-moving]_&]:opacity-0"
                  />
                )}
                <span className="relative z-20">{s}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-white/70">{sorts[sort]}</p>
        </Stage>
      </Example>

      <Example label="Disabled">
        <Stage
          className="w-full max-w-xs"
          glow="amber"
          innerClassName="relative flex flex-col gap-4 px-6 py-8"
        >
          <div
            role="radiogroup"
            aria-label="Data region"
            className="relative isolate flex w-full gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-1.5 opacity-60"
          >
            <GlassLens value="Auto" disabled />
            {regions.map((region) => {
              const selected = region === 'Auto'
              return (
                <button
                  key={region}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled
                  className={`relative h-10 flex-1 cursor-not-allowed rounded-xl px-4 text-sm font-semibold ${
                    selected ? 'text-neutral-900' : 'text-white/65'
                  }`}
                >
                  {selected && (
                    <span data-glass-highlight className="absolute inset-0 rounded-xl bg-white" />
                  )}
                  <span className="relative z-20">{region}</span>
                </button>
              )
            })}
          </div>
          <p className="text-xs leading-relaxed text-white/70">
            The region is fixed for this workspace. The control is shown disabled, and every option
            is locked with it.
          </p>
        </Stage>
      </Example>
    </Section>
  )
}
