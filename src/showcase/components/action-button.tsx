import { useState } from 'react'
import type { CSSProperties } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CloudUploadIcon } from '@hugeicons/core-free-icons'

import { GlassActionButton } from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'

import { ActionButtonDefault } from '../Defaults'
import { Example, Section, Stage, wait } from '../ui'

// Clear glass takes its tint colour from the host's `--glass-tint`, so white over the gradient.
const gradientTint = { '--glass-tint': '#ffffff' } as CSSProperties

const sizes = ['sm', 'md', 'lg'] as const

function PublishFlowExample() {
  const [run, setRun] = useState(0)

  return (
    <Example label="Publish flow">
      <Stage
        className="max-w-sm"
        glow="violet"
        innerClassName="relative flex flex-col items-center gap-5 px-6 py-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2"
          style={{
            backgroundImage:
              'radial-gradient(circle at center, rgba(37,99,235,0.42), rgba(37,99,235,0.10) 45%, transparent 70%)',
          }}
        />
        <GlassActionButton
          resetKey={run}
          size="lg"
          material="tinted"
          className="bg-blue-600 text-white"
          pendingLabel="Publishing"
          successLabel="Published"
          resetAfter={2600}
          onAction={() => wait(1500)}
        >
          Publish release
        </GlassActionButton>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="relative flex cursor-pointer items-center gap-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
        >
          Start over
        </button>
      </Stage>
    </Example>
  )
}

function InstantAndDelayedExample() {
  return (
    <Example
      label="Instant and delayed"
      note="One settles at once, the other after 1.2 s"
      resettable
    >
      <Stage className="max-w-sm" glow="cyan" innerClassName="relative flex flex-col gap-3.5 px-6 py-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">
            Instant
          </span>
          <GlassActionButton
            size="md"
            material="tinted"
            className="bg-cyan-600 text-white"
            pendingLabel="Copying"
            successLabel="Copied"
            onAction={() => undefined}
          >
            Copy link
          </GlassActionButton>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">
            1.2 s
          </span>
          <GlassActionButton
            size="md"
            material="tinted"
            className="bg-violet-600 text-white"
            pendingLabel="Syncing"
            successLabel="Synced"
            onAction={() => wait(1200)}
          >
            Sync library
          </GlassActionButton>
        </div>
      </Stage>
    </Example>
  )
}

function ErrorPathExample() {
  return (
    <Example label="Error path" note="Rejects after 900 ms" resettable>
      <Stage
        className="max-w-sm"
        glow="rose"
        innerClassName="relative flex flex-col items-center gap-5 px-6 py-10"
      >
        <GlassActionButton
          size="md"
          pendingLabel="Sending"
          errorLabel="Retry"
          onAction={async () => {
            await wait(900)
            throw new Error('The connection dropped.')
          }}
          onActionError={(error) => {
            toast.error('Invoice not sent', {
              description:
                error instanceof Error ? error.message : 'Something went wrong. Press Retry.',
            })
          }}
        >
          Send invoice
        </GlassActionButton>
      </Stage>
    </Example>
  )
}

function IconAndSizesExample() {
  return (
    <Example label="Icon and sizes" note="Clear glass over a gradient" resettable>
      <Stage className="max-w-md" glow="amber" innerClassName="relative p-4 sm:p-6">
        <div
          className="flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(105deg,#1d4ed8_0%,#6d28d9_35%,#be185d_68%,#0f766e_100%)] p-4 sm:p-5"
          style={gradientTint}
        >
          {sizes.map((size) => (
            <GlassActionButton
              key={size}
              size={size}
              material="clear"
              tint={0.4}
              icon={<HugeiconsIcon icon={CloudUploadIcon} />}
              pendingLabel="Saving"
              successLabel="Saved"
              onAction={() => wait(1200)}
            >
              Save
            </GlassActionButton>
          ))}
        </div>
      </Stage>
    </Example>
  )
}

export function ActionButtonSection() {
  return (
    <Section
      id="action-button"
      index="02"
      kicker="Merge"
      title="GlassActionButton"
      defaultExample={<ActionButtonDefault />}
    >
      <PublishFlowExample />
      <InstantAndDelayedExample />
      <ErrorPathExample />
      <IconAndSizesExample />
    </Section>
  )
}
