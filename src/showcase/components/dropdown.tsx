import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MoreHorizontalIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

import { DropdownDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

export function DropdownSection() {
  const [status, setStatus] = useState('No item selected')
  const [edgeStatus, setEdgeStatus] = useState('No option chosen')
  const [publishStatus, setPublishStatus] = useState('Nothing published yet')
  const [billingStatus, setBillingStatus] = useState('No billing action chosen')
  const [centerKey, setCenterKey] = useState(0)
  const [edgeKey, setEdgeKey] = useState(0)
  const [publishKey, setPublishKey] = useState(0)
  const [billingKey, setBillingKey] = useState(0)

  return (
    <Section
      id="dropdown"
      index="07"
      kicker="Open"
      title="GlassDropdownMenu"
      defaultExample={<DropdownDefault />}
    >
      <Example
        label="Over center and neck"
        className="w-full max-w-sm"
        onReset={() => {
          setStatus('No item selected')
          setCenterKey((value) => value + 1)
        }}
      >
        <Stage
          key={centerKey}
          className="max-w-sm"
          glow="blue"
          innerClassName="relative flex min-h-[300px] flex-wrap items-start justify-center gap-16 px-6 pt-16 pb-12"
        >
          <GlassDropdownMenu over="center">
            <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem onSelect={() => setStatus('Rename')}>Rename</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => setStatus('Duplicate')}>Duplicate</GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem destructive onSelect={() => setStatus('Delete')}>
                Delete
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger aria-label="More actions">
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent align="end">
              <GlassDropdownMenuItem onSelect={() => setStatus('Pin to top')}>Pin to top</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => setStatus('Move to…')}>Move to…</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => setStatus('Export')}>Export</GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          <p className="absolute inset-x-0 bottom-5 text-center font-mono text-[11px] text-white/60">{status}</p>
        </Stage>
      </Example>

      <Example
        label="Edge, from bottom"
        className="w-full max-w-sm"
        onReset={() => {
          setEdgeStatus('No option chosen')
          setEdgeKey((value) => value + 1)
        }}
      >
        <Stage
          key={edgeKey}
          className="max-w-sm"
          glow="violet"
          innerClassName="relative flex min-h-[320px] flex-col items-center justify-end gap-4 px-6 pt-16 pb-10"
        >
          <GlassDropdownMenu over="edge" from="bottom">
            <GlassDropdownMenuTrigger>Open menu</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent align="start" side="top">
              <GlassDropdownMenuItem onSelect={() => setEdgeStatus('Copy link')}>Copy link</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => setEdgeStatus('Send to a teammate')}>Send to a teammate</GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem onSelect={() => setEdgeStatus('Archive')}>Archive</GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          <p className="font-mono text-[11px] text-white/60">{edgeStatus}</p>
        </Stage>
      </Example>

      <Example
        label="Custom trigger"
        className="w-full max-w-sm"
        onReset={() => {
          setPublishStatus('Nothing published yet')
          setPublishKey((value) => value + 1)
        }}
      >
        <Stage
          key={publishKey}
          className="max-w-sm"
          glow="violet"
          innerClassName="relative flex min-h-[300px] flex-col items-center justify-start gap-6 px-6 pt-12 pb-24"
        >
          <GlassDropdownMenu tempo="quick">
            <GlassDropdownMenuTrigger asChild>
              <GlassButton material="tinted" className="bg-violet-600 text-white">
                Publish
              </GlassButton>
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem onSelect={() => setPublishStatus('Publishing now')}>Publish now</GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => setPublishStatus('Scheduled for tomorrow')}>Schedule for tomorrow</GlassDropdownMenuItem>
              <GlassDropdownMenuItem disabled>Save as draft</GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem destructive onSelect={() => setPublishStatus('Changes discarded')}>
                Discard changes
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          <p className="font-mono text-[11px] text-white/60">{publishStatus}</p>
        </Stage>
      </Example>

      <Example
        label="Disabled and danger"
        className="w-full max-w-sm"
        onReset={() => {
          setBillingStatus('No billing action chosen')
          setBillingKey((value) => value + 1)
        }}
      >
        <Stage
          key={billingKey}
          className="max-w-sm"
          glow="amber"
          innerClassName="relative flex min-h-[300px] flex-col items-center justify-start gap-6 px-6 pt-12 pb-24"
        >
          <GlassDropdownMenu tempo="quick">
            <GlassDropdownMenuTrigger>Billing</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem onSelect={() => setBillingStatus('Invoice downloaded')}>
                Download invoice
              </GlassDropdownMenuItem>
              <GlassDropdownMenuItem disabled>Update payment method</GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem
                destructive
                onSelect={() => setBillingStatus('Subscription cancellation started')}
              >
                Cancel subscription
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          <p className="font-mono text-[11px] text-white/60">{billingStatus}</p>
        </Stage>
      </Example>
    </Section>
  )
}
