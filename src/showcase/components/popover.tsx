import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon, Share01Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'

import { PopoverDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

function ReminderExample() {
  const [status, setStatus] = useState('No reminder set')

  return (
    <Example
      label="Reminder"
      className="w-full max-w-sm"
      onReset={() => setStatus('No reminder set')}
    >
      <Stage
        className="max-w-sm"
        glow="rose"
        innerClassName="relative flex min-h-[280px] flex-col items-center justify-center gap-6 px-6 py-12"
      >
        <GlassPopover>
          <GlassPopoverTrigger>
            <HugeiconsIcon icon={AlarmClockIcon} />
            Remind me
          </GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>Remind me</GlassPopoverTitle>
            <GlassPopoverDescription>When should we remind you?</GlassPopoverDescription>
            <GlassPopoverClose
              variant="solid"
              onClick={() => setStatus('Reminder set for an hour from now')}
            >
              In an hour
            </GlassPopoverClose>
            <GlassPopoverClose onClick={() => setStatus('Reminder set for tomorrow morning')}>
              Tomorrow morning
            </GlassPopoverClose>
          </GlassPopoverContent>
        </GlassPopover>
        <p className="font-mono text-[11px] text-white/60">{status}</p>
      </Stage>
    </Example>
  )
}

function EdgeUpwardExample() {
  return (
    <Example label="Edge, upward" className="w-full max-w-sm" resettable>
      <Stage
        className="max-w-sm"
        glow="rose"
        innerClassName="relative flex min-h-[420px] flex-col items-center justify-between px-6 py-10"
      >
        <p className="max-w-[16rem] text-center text-sm leading-relaxed text-white/75">
          Anchored to the bottom edge, the panel unfolds upward and stays inside the frame.
        </p>
        <GlassPopover from="top">
          <GlassPopoverTrigger>Approve transfer</GlassPopoverTrigger>
          <GlassPopoverContent over="edge" side="top" align="start">
            <GlassPopoverTitle>Approve transfer</GlassPopoverTitle>
            <GlassPopoverDescription>Send $240 to the savings account ending in 0184?</GlassPopoverDescription>
            <GlassPopoverClose variant="solid">Approve</GlassPopoverClose>
            <GlassPopoverClose>Not now</GlassPopoverClose>
          </GlassPopoverContent>
        </GlassPopover>
      </Stage>
    </Example>
  )
}

function ControlledFieldExample() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('hello@studio.com')

  return (
    <Example
      label="Controlled with field"
      className="w-full max-w-sm"
      onReset={() => {
        setOpen(false)
        setEmail('hello@studio.com')
      }}
    >
      <Stage
        className="max-w-sm"
        glow="cyan"
        innerClassName="relative flex min-h-[480px] flex-col items-center justify-between px-6 py-10"
      >
        <div className="max-w-[17rem] text-center">
          <p className="text-sm font-medium text-white/85">Contact email</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">
            Opened from outside, the panel is fully controlled here.
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-4">
          <GlassPopover open={open} onOpenChange={setOpen} from="top">
            <GlassPopoverTrigger>{email}</GlassPopoverTrigger>
            <GlassPopoverContent over="edge" side="top" align="start">
              <GlassPopoverTitle>Edit contact</GlassPopoverTitle>
              <GlassPopoverDescription>Receipts and release notes go to this address.</GlassPopoverDescription>
              <GlassInput
                value={email}
                onValueChange={setEmail}
                placeholder="you@studio.com"
                aria-label="Contact email"
              />
              <GlassPopoverClose variant="solid" onClick={() => setOpen(false)}>
                Save email
              </GlassPopoverClose>
              <GlassPopoverClose onClick={() => setOpen(false)}>Cancel</GlassPopoverClose>
            </GlassPopoverContent>
          </GlassPopover>
          <GlassButton onClick={() => setOpen(true)}>Edit contact</GlassButton>
        </div>
      </Stage>
    </Example>
  )
}

function ToolbarActionsExample() {
  const [status, setStatus] = useState('Nothing shared yet')

  return (
    <Example
      label="Toolbar actions"
      className="w-full max-w-sm"
      onReset={() => setStatus('Nothing shared yet')}
    >
      <Stage
        className="max-w-sm"
        glow="emerald"
        innerClassName="relative flex min-h-[280px] flex-col items-center justify-center gap-6 px-6 py-12"
      >
        <GlassPopover tempo="quick">
          <GlassPopoverTrigger className="h-9 px-3.5 text-sm">
            <HugeiconsIcon icon={Share01Icon} />
            Share
          </GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>Share this board</GlassPopoverTitle>
            <GlassPopoverDescription>
              Anyone with the link can view it for the next seven days.
            </GlassPopoverDescription>
            <GlassPopoverClose variant="solid" onClick={() => setStatus('Link copied')}>
              Copy link
            </GlassPopoverClose>
            <GlassPopoverClose onClick={() => setStatus('Invite composer opened')}>
              Invite by email
            </GlassPopoverClose>
          </GlassPopoverContent>
        </GlassPopover>
        <p className="font-mono text-[11px] text-white/60">{status}</p>
      </Stage>
    </Example>
  )
}

export function PopoverSection() {
  return (
    <Section
      id="popover"
      index="08"
      kicker="Unfold"
      title="GlassPopover"
      defaultExample={<PopoverDefault />}
    >
      <EdgeUpwardExample />
      <ControlledFieldExample />
      <ReminderExample />
      <ToolbarActionsExample />
    </Section>
  )
}
