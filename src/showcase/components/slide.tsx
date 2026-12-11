import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { LockIcon } from '@hugeicons/core-free-icons'

import { GlassSlideToConfirm } from '@/components/liquid-glass'
import { SlideDefault } from '../Defaults'
import { Example, Section, Stage, wait } from '../ui'

function FailureDemo() {
  const [declined, setDeclined] = useState(0)
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Failure and retry"
      className="w-full max-w-md"
      onReset={() => {
        setDeclined(0)
        setGeneration((value) => value + 1)
      }}
    >
    <Stage className="max-w-md" glow="amber" innerClassName="relative flex flex-col items-center gap-4 px-6 py-10">
      <div className="relative w-full max-w-sm">
        <GlassSlideToConfirm
          key={generation}
          size="md"
          pendingLabel="Checking"
          errorLabel="Card declined, slide again"
          onConfirm={async () => {
            await wait(900)
            throw new Error('Card declined')
          }}
          onConfirmError={() => setDeclined((n) => n + 1)}
        >
          Slide to pay $18.40
        </GlassSlideToConfirm>
      </div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-white/65 uppercase">
        Declined {declined} {declined === 1 ? 'time' : 'times'}
      </p>
    </Stage>
    </Example>
  )
}

function ThresholdsExample() {
  return (
    <Example
      label="Thresholds"
      note="Release earlier, or hold almost to the end"
      className="w-full max-w-md"
      resettable
    >
      <Stage
        className="max-w-md"
        glow="cyan"
        innerClassName="relative flex flex-col gap-4 p-4 sm:p-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-24 shrink-0">
            <p className="text-[13px] font-medium text-white">Archive</p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
              threshold 0.6
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <GlassSlideToConfirm
              size="md"
              threshold={0.6}
              pendingLabel="Archiving"
              successLabel="Archived"
              onConfirm={() => wait(700)}
            >
              Slide to archive
            </GlassSlideToConfirm>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-24 shrink-0">
            <p className="text-[13px] font-medium text-white">Delete</p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
              threshold 0.9
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <GlassSlideToConfirm
              size="md"
              threshold={0.9}
              fillClassName="bg-rose-500 text-white"
              pendingLabel="Deleting"
              successLabel="Deleted"
              onConfirm={() => wait(900)}
            >
              Slide to delete
            </GlassSlideToConfirm>
          </div>
        </div>
      </Stage>
    </Example>
  )
}

export function SlideSection() {
  const [sendGeneration, setSendGeneration] = useState(0)
  const [compactGeneration, setCompactGeneration] = useState(0)

  return (
    <Section
      id="slide"
      index="03"
      kicker="Drag"
      title="GlassSlideToConfirm"
      defaultExample={<SlideDefault />}
    >
      <FailureDemo />

      <ThresholdsExample />

      <Example
        label="Send money"
        className="w-full max-w-md"
        onReset={() => setSendGeneration((value) => value + 1)}
      >
        <Stage
          key={sendGeneration}
          className="max-w-md"
          glow="rose"
          innerClassName="relative flex flex-col items-center px-6 py-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.32),rgba(168,85,247,0.12)_55%,transparent_75%)]"
          />
          <div className="relative w-full max-w-sm">
            <GlassSlideToConfirm
              size="lg"
              className="[&_[data-glass-slide=label]]:text-white"
              pendingLabel="Sending"
              successLabel="Sent"
              errorLabel="Not sent, slide again"
              resetAfter={2800}
              onConfirm={() => wait(1300)}
            >
              Slide to send $240
            </GlassSlideToConfirm>
          </div>
        </Stage>
      </Example>

      <Example
        label="Compact and hero"
        className="w-full max-w-xl"
        onReset={() => setCompactGeneration((value) => value + 1)}
      >
        <Stage
          key={compactGeneration}
          className="max-w-xl"
          glow="emerald"
          innerClassName="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8"
        >
          <div className="w-full sm:w-56">
            <GlassSlideToConfirm
              size="sm"
              mirror
              shimmer={false}
              icon={<HugeiconsIcon icon={LockIcon} />}
              pendingLabel="Locking"
              successLabel="Locked"
              onConfirm={() => wait(700)}
            >
              Slide to lock
            </GlassSlideToConfirm>
          </div>
          <div className="min-w-0 flex-1">
            <GlassSlideToConfirm
              size="xl"
              threshold={0.9}
              hint
              pendingLabel="Releasing"
              successLabel="Released"
              fillClassName="bg-emerald-500 text-white"
              onConfirm={() => wait(1600)}
            >
              Slide to release
            </GlassSlideToConfirm>
          </div>
        </Stage>
      </Example>
    </Section>
  )
}
