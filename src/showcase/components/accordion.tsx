import { useState } from 'react'

import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { AccordionDefault } from '../Defaults'
import { DemoLabel, Example, Section, Stage } from '../ui'

const picks = [
  { value: 'lineup', label: 'Lineup' },
  { value: 'schedule', label: 'Schedule' },
  { value: 'travel', label: 'Travel' },
] as const

const notes = {
  lineup: 'Nine acts across two stages, from 19:00 to 01:00.',
  schedule: 'Doors 18:00. Stage A opens first; the courtyard set closes the night.',
  travel: 'The last tram leaves at 00:40, ten minutes from the north gate.',
} as const

export function AccordionSection() {
  const [open, setOpen] = useState<string[]>(['lineup'])

  return (
    <Section
      id="accordion"
      index="19"
      kicker="Expand"
      title="GlassAccordion"
      defaultExample={<AccordionDefault />}
    >
      <Example label="Programme" className="w-full max-w-lg" resettable>
        <Stage
          glow={null}
          className="w-full max-w-lg border-white/10"
          innerClassName="relative flex min-h-[440px] items-center justify-center overflow-hidden px-6 py-16"
          style={{
            background: 'linear-gradient(140deg, #101a3f 0%, #2a0f2e 55%, #3d0d1f 100%)',
          }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <span className="absolute -top-20 right-10 size-72 rounded-full bg-[#22d3ee]/25" />
            <span className="absolute -bottom-24 -left-16 size-96 rounded-full bg-[#f43f5e]/25" />
            <span className="absolute top-1/3 left-1/2 size-40 rounded-full bg-[#a855f7]/20" />
            <p className="absolute bottom-7 left-7 font-mono text-[10px] tracking-[0.32em] text-white/50 uppercase">
              Aurora Festival · Programme
            </p>
          </div>

          <GlassAccordion className="relative w-full max-w-2xl" defaultValue={['glass']}>
            <GlassAccordionList>
              <GlassAccordionItem value="glass">
                <GlassAccordionTrigger>Glass</GlassAccordionTrigger>
                <GlassAccordionContent>
                  Every piece is drawn by its own WebGL2 engine. Refraction, light and the gel that
                  joins two buttons are not CSS.
                </GlassAccordionContent>
              </GlassAccordionItem>
              <GlassAccordionItem value="motion">
                <GlassAccordionTrigger>Motion</GlassAccordionTrigger>
                <GlassAccordionContent>
                  The surface follows the pointer, the droplet merges into the body and the lens travels
                  with your finger. Reduce motion in the system and the animations freeze.
                </GlassAccordionContent>
              </GlassAccordionItem>
              <GlassAccordionItem value="access">
                <GlassAccordionTrigger>Access</GlassAccordionTrigger>
                <GlassAccordionContent>
                  Focus, keyboard and screen readers come from UI SDK. Dialog answers follow
                  Apple's alert order: cancel first, the main action last.
                </GlassAccordionContent>
              </GlassAccordionItem>
            </GlassAccordionList>
            <div className="mt-6 flex items-center justify-center gap-2">
              <GlassAccordionPrevious />
              <GlassAccordionNext />
              <GlassAccordionClose />
            </div>
          </GlassAccordion>
        </Stage>
      </Example>

      <Example label="Controlled" className="w-full max-w-lg" onReset={() => setOpen(['lineup'])}>
        <Stage
          glow="cyan"
          className="w-full max-w-lg"
          innerClassName="relative flex flex-col items-center gap-6 px-4 py-10 sm:px-8"
          style={{
            background: 'linear-gradient(150deg, #0f172a 0%, #172554 55%, #312e81 100%)',
          }}
        >
          <div className="flex flex-col items-center gap-2.5">
            <DemoLabel>Open from outside</DemoLabel>
            <div className="flex max-w-full flex-wrap justify-center gap-2">
              {picks.map((pick) => {
                const active = open.includes(pick.value)
                return (
                  <button
                    key={pick.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setOpen((current) => (current.includes(pick.value) ? [] : [pick.value]))
                    }
                    className={`h-8 cursor-pointer rounded-full border px-3.5 text-[12px] font-medium transition-colors duration-150 ${
                      active
                        ? 'border-cyan-300/50 bg-cyan-400/20 text-cyan-50'
                        : 'border-white/15 bg-white/[0.04] text-white/75 hover:text-white'
                    }`}
                  >
                    {pick.label}
                  </button>
                )
              })}
            </div>
          </div>

          <GlassAccordion
            value={open}
            onValueChange={setOpen}
            tint={0.45}
            optics={{ tintColor: '#a5f3fc', dark: { tintColor: '#155e75' } }}
            className="relative w-full max-w-md"
          >
            <GlassAccordionList>
              {picks.map((pick) => (
                <GlassAccordionItem key={pick.value} value={pick.value}>
                  <GlassAccordionTrigger>{pick.label}</GlassAccordionTrigger>
                  <GlassAccordionContent>{notes[pick.value]}</GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordionList>
            <div className="mt-6 flex items-center justify-center gap-2">
              <GlassAccordionPrevious />
              <GlassAccordionNext />
              <GlassAccordionClose />
            </div>
          </GlassAccordion>
        </Stage>
      </Example>

      <Example label="Tiles" className="w-full max-w-lg" resettable>
        <Stage
          glow="violet"
          className="w-full max-w-lg"
          innerClassName="relative flex items-center justify-center px-4 py-12 sm:px-8"
          style={{
            background: 'linear-gradient(160deg, #0b1b33 0%, #1b1035 55%, #2b0e24 100%)',
          }}
        >
          <GlassAccordion
            variant="tiles"
            bounce={false}
            tempo="quick"
            defaultValue={['doors']}
            className="relative w-full max-w-md"
          >
            <GlassAccordionItem value="doors">
              <GlassAccordionTrigger>When do doors open?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Doors 18:00, first set 19:00. The courtyard stays open until 01:00.
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="access">
              <GlassAccordionTrigger>Is the venue step-free?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Yes. The north gate has a ramp and a lift to the balcony.
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="camera">
              <GlassAccordionTrigger>Can I bring a camera?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Pocket cameras are fine. Tripods and drones stay outside.
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </Stage>
      </Example>

      <Example label="Single open" className="w-full max-w-lg" resettable>
        <Stage
          glow="emerald"
          className="w-full max-w-lg"
          innerClassName="relative flex min-h-[300px] items-center justify-center px-6 py-8"
          style={{
            background: 'linear-gradient(150deg, #081c22 0%, #0f2c2b 55%, #1b3a2e 100%)',
          }}
        >
          <GlassAccordion defaultValue={['plan']} tempo="quick" className="relative w-full max-w-md">
            <GlassAccordionItem value="plan">
              <GlassAccordionTrigger>Can I change my plan?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Yes. Switch at any time; the change is prorated on your next bill.
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="refund">
              <GlassAccordionTrigger>How do refunds work?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Ask within 14 days of a payment and we refund it in full.
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="team">
              <GlassAccordionTrigger>Is there a team price?</GlassAccordionTrigger>
              <GlassAccordionContent>
                Teams of five or more save 20% on every plan.
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </Stage>
      </Example>
    </Section>
  )
}
