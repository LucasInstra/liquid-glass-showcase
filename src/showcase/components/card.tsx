import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, CloudIcon } from '@hugeicons/core-free-icons'

import { GlassBadge, GlassCard } from '@/components/liquid-glass'
import { CardDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

const rowTop = [
  'h-11 w-28 bg-sky-500',
  'h-11 w-24 bg-orange-500',
  'h-11 w-32 bg-emerald-500',
  'h-11 w-24 bg-violet-500',
  'h-11 w-28 bg-fuchsia-500',
  'h-11 w-32 bg-amber-400',
  'h-11 w-24 bg-rose-500',
  'h-11 w-28 bg-cyan-500',
]

const rowBottom = [
  'h-11 w-24 bg-yellow-400',
  'h-11 w-32 bg-indigo-500',
  'h-11 w-28 bg-rose-400',
  'h-11 w-24 bg-emerald-400',
  'h-11 w-32 bg-blue-500',
  'h-11 w-24 bg-fuchsia-500',
  'h-11 w-28 bg-orange-400',
  'h-11 w-32 bg-teal-400',
]

const ladder = [
  { tint: 0, blur: 0 },
  { tint: 0.3, blur: 8 },
  { tint: 0.6, blur: 0 },
  { tint: 0.9, blur: 8 },
]

export function CardSection() {
  return (
    <Section
      id="card"
      index="16"
      kicker="Hold"
      title="GlassCard"
      defaultExample={<CardDefault />}
    >
      <Example label="Live widgets" className="w-[36rem]">
        <Stage
          glow={null}
          className="max-w-xl border-white/10"
          innerClassName="relative min-h-[300px] overflow-hidden p-6 sm:p-10"
          style={{
            background:
              'linear-gradient(135deg, #080b18 0%, #0d1226 55%, #140b20 100%)',
          }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute top-[35%] left-0 flex w-max gap-3 opacity-90 will-change-transform [animation:card-row-left_26s_linear_infinite]">
              {[...rowTop, ...rowTop].map((cls, i) => (
                <span key={i} className={`${cls} shrink-0 rounded-full`} />
              ))}
            </div>
            <div className="absolute top-[57%] left-0 flex w-max gap-3 opacity-80 will-change-transform [animation:card-row-right_26s_linear_infinite]">
              {[...rowBottom, ...rowBottom].map((cls, i) => (
                <span key={i} className={`${cls} shrink-0 rounded-full`} />
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[220px] flex-wrap items-center justify-center gap-6">
            <GlassCard live tint={0.55} blur={5} className="w-52 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold tracking-tight">Istanbul</p>
                <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5 text-white/80" />
              </div>
              <p className="mt-2 text-5xl font-semibold tracking-[-0.05em] tabular-nums">16°</p>
              <div className="mt-3 flex items-center gap-2 text-[13px] text-white/80">
                <HugeiconsIcon icon={CloudIcon} className="size-4" />
                Cloudy
              </div>
              <p className="mt-1 text-[11px] text-white/70">H:19° L:15°</p>
            </GlassCard>

            <GlassCard live tint={0.55} blur={5} className="w-60 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[15px] font-semibold tracking-tight">Wednesday</p>
                <p className="text-3xl leading-none font-semibold tracking-[-0.04em] tabular-nums">9</p>
              </div>
              <div className="mt-3 flex flex-col gap-2.5">
                <div className="border-l-2 border-sky-400 pl-2.5">
                  <p className="text-[12px] leading-tight font-medium">Design review</p>
                  <p className="mt-0.5 text-[10px] text-white/70">10:00 · Studio</p>
                </div>
                <div className="border-l-2 border-rose-400 pl-2.5">
                  <p className="text-[12px] leading-tight font-medium">Team standup</p>
                  <p className="mt-0.5 text-[10px] text-white/70">14:30 · Room 4</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </Stage>
      </Example>

      <Example label="Tinted and optics" className="w-[36rem]">
        <Stage
          glow={null}
          className="border-white/10"
          innerClassName="relative flex min-h-[260px] items-center justify-center overflow-hidden p-5 sm:p-6"
          style={{
            background: 'linear-gradient(125deg, #0b1020 0%, #1d4ed8 55%, #9d174d 100%)',
          }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <span className="absolute -top-12 left-8 size-44 rounded-full bg-cyan-300/35 blur-2xl" />
            <span className="absolute -right-10 bottom-0 size-52 rounded-full bg-fuchsia-400/30 blur-2xl" />
            <span className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200/30 blur-2xl" />
          </div>

          <div className="relative flex flex-wrap items-center justify-center gap-4">
            <GlassCard
              material="tinted"
              className="w-full max-w-[15rem] bg-sky-600 p-5 text-white"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/85 uppercase">Tinted</p>
              <p className="mt-2 text-lg font-semibold tracking-tight">Blue by design</p>
              <p className="mt-1 text-sm leading-snug text-white/90">
                The card keeps the colour you give it and lights its own rim.
              </p>
            </GlassCard>

            <GlassCard
              blur={0}
              tint={0.2}
              optics={{
                borderColor: '#ffffff',
                borderAlpha: 0.55,
                borderWidth: 1.5,
                refraction: 1.8,
                dispersion: 0.5,
              }}
              className="w-full max-w-[15rem] p-5"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/80 uppercase">Optics</p>
              <p className="mt-2 text-lg font-semibold tracking-tight">Edge in focus</p>
              <p className="mt-1 text-sm leading-snug text-white/80">
                A white rim line and a stronger bend at the edge.
              </p>
            </GlassCard>
          </div>
        </Stage>
      </Example>

      <Example label="Tint and blur ladder" className="w-[36rem]">
        <Stage
          glow={null}
          className="border-white/10"
          innerClassName="relative overflow-hidden p-5 sm:p-6"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(115deg, #1d4ed8 0 26px, #f97316 26px 52px, #059669 52px 78px, #be123c 78px 104px)',
            }}
          />
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ladder.map((step) => (
              <div key={step.tint} className="flex min-w-0 flex-col gap-2">
                <GlassCard
                  tint={step.tint}
                  blur={step.blur}
                  className="flex min-h-24 items-center justify-center p-3"
                >
                  <span className="text-xl font-semibold tracking-tight text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]">
                    Aa
                  </span>
                </GlassCard>
                <span className="text-center font-mono text-[9px] tracking-[0.14em] text-white/75 uppercase">
                  tint {step.tint} · blur {step.blur}
                </span>
              </div>
            ))}
          </div>
        </Stage>
      </Example>

      <Example label="Badge on card" className="w-[36rem]">
        <Stage
          glow={null}
          className="border-white/10"
          innerClassName="relative flex min-h-[120px] items-center justify-center overflow-hidden p-5"
          style={{
            background: 'linear-gradient(130deg, #0b1020 0%, #1e1b4b 55%, #115e59 100%)',
          }}
        >
          <div className="relative">
            <GlassCard tint={0.55} blur={6} className="w-56 p-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">Workspace</p>
              <p className="mt-1.5 text-[15px] font-semibold tracking-tight">Aurora board</p>
              <p className="mt-1 text-[12px] text-white/70">12 members · updated 2h ago</p>
            </GlassCard>
            <GlassBadge
              className="absolute -top-2.5 -right-2.5 bg-emerald-600"
              dotColor="#a7f3d0"
              speed={0.3}
            >
              Live
            </GlassBadge>
          </div>
        </Stage>
      </Example>
    </Section>
  )
}
