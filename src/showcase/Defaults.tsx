import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArchiveIcon,
  LayoutGridIcon,
  MoreHorizontalIcon,
  Redo02Icon,
  Undo02Icon,
} from '@hugeicons/core-free-icons'
import { Field, FieldLabel } from '@ui-sdk/react/field'

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassLens,
  GlassSlideToConfirm,
  GlassTabs,
} from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { toast } from '@/components/liquid-glass/glass-toast'
import { Stage, wait, type Glow } from './ui'

function DefaultStage({
  children,
  glow = 'blue',
  className = 'max-w-sm',
  innerClassName = 'relative flex justify-center p-6',
  style,
}: {
  children: ReactNode
  glow?: Glow | null
  className?: string
  innerClassName?: string
  style?: CSSProperties
}) {
  return (
    <Stage
      glow={glow}
      className={`w-full ${className}`}
      innerClassName={innerClassName}
      style={style}
    >
      {children}
    </Stage>
  )
}

const press =
  'rounded-full transition-[transform,background-color] duration-150 ease-out active:scale-90 active:bg-white/10'

export function ButtonDefault() {
  return (
    <DefaultStage>
      <GlassButton>Button</GlassButton>
    </DefaultStage>
  )
}

export function ActionButtonDefault() {
  return (
    <DefaultStage glow="violet">
      <GlassActionButton
        onAction={() => wait(900)}
        pendingLabel="Working"
        successLabel="Done"
      >
        Action
      </GlassActionButton>
    </DefaultStage>
  )
}

export function SlideDefault() {
  return (
    <DefaultStage glow="rose" className="max-w-sm">
      <div className="w-full">
        <GlassSlideToConfirm onConfirm={() => wait(800)}>Slide to confirm</GlassSlideToConfirm>
      </div>
    </DefaultStage>
  )
}

export function ButtonGroupDefault() {
  return (
    <DefaultStage glow="cyan" className="max-w-sm">
      <GlassButtonGroup aria-label="Edit">
        <GlassButtonGroupItem aria-label="Undo" className={press}>
          <HugeiconsIcon icon={Undo02Icon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Redo" className={press}>
          <HugeiconsIcon icon={Redo02Icon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="Archive" className={press}>
          <HugeiconsIcon icon={ArchiveIcon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </DefaultStage>
  )
}

export function TabsDefault() {
  const [value, setValue] = useState('day')

  return (
    <DefaultStage glow="violet" className="max-w-sm">
      <GlassTabs
        aria-label="View"
        value={value}
        onValueChange={setValue}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
      />
    </DefaultStage>
  )
}

export function SelectDefault() {
  return (
    <DefaultStage glow="emerald">
      <div className="w-full">
        <GlassSelect
          label="Delivery"
          defaultValue="standard"
          options={[
            { value: 'standard', label: 'Standard' },
            { value: 'express', label: 'Express' },
            { value: 'pickup', label: 'Pickup' },
          ]}
        />
      </div>
    </DefaultStage>
  )
}

export function DropdownDefault() {
  return (
    <DefaultStage
      glow="blue"
      innerClassName="relative flex min-h-[220px] justify-center p-6"
    >
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger>Menu</GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>Edit</GlassDropdownMenuItem>
          <GlassDropdownMenuItem>Duplicate</GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </DefaultStage>
  )
}

export function PopoverDefault() {
  return (
    <DefaultStage
      glow="rose"
      innerClassName="relative flex min-h-[260px] items-center justify-center p-6"
    >
      <GlassPopover>
        <GlassPopoverTrigger>Details</GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>Details</GlassPopoverTitle>
          <GlassPopoverDescription>More about this item.</GlassPopoverDescription>
          <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
        </GlassPopoverContent>
      </GlassPopover>
    </DefaultStage>
  )
}

export function MenuDefault() {
  return (
    <DefaultStage
      glow="amber"
      innerClassName="relative flex min-h-[260px] justify-center p-6"
    >
      <GlassMenu>
        <GlassMenuTrigger aria-label="More" className="w-12 px-0">
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </GlassMenuTrigger>
        <GlassMenuContent>
          <GlassMenuItem>Edit</GlassMenuItem>
          <GlassMenuItem>Share</GlassMenuItem>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>Delete</GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </DefaultStage>
  )
}

export function SearchDefault() {
  return (
    <DefaultStage
      glow="cyan"
      className="max-w-sm"
      innerClassName="relative flex flex-col items-center p-6 pb-44"
    >
      <GlassSearch
        label="Search"
        placeholder="Search"
        layers={[
          {
            value: 'apps',
            label: 'Apps',
            icon: <HugeiconsIcon icon={LayoutGridIcon} />,
            items: [
              { value: 'notes', label: 'Notes' },
              { value: 'calendar', label: 'Calendar' },
            ],
          },
        ]}
      />
    </DefaultStage>
  )
}

export function InputDefault() {
  return (
    <DefaultStage glow="cyan">
      <div className="w-full max-w-xs">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <GlassInput type="email" placeholder="you@example.com" />
        </Field>
      </div>
    </DefaultStage>
  )
}

export function SliderDefault() {
  return (
    <DefaultStage glow="emerald">
      <div className="w-full max-w-xs">
        <RangeSlider label="Volume" />
      </div>
    </DefaultStage>
  )
}

export function SwitchDefault() {
  return (
    <DefaultStage glow="violet">
      <Switch label="Notifications" />
    </DefaultStage>
  )
}

export function CheckboxDefault() {
  return (
    <DefaultStage glow="rose">
      <Checkbox label="Remember this device" />
    </DefaultStage>
  )
}

export function DateReelDefault() {
  return (
    <DefaultStage glow="amber" className="max-w-sm">
      <div className="flex w-full max-w-xs justify-center">
        <GlassDateReel aria-label="Date" defaultValue="2026-12-10T09:00" minuteStep={5} />
      </div>
    </DefaultStage>
  )
}

export function CardDefault() {
  return (
    <DefaultStage
      glow={null}
      className="max-w-sm border-white/10"
      innerClassName="relative flex min-h-[220px] items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #0b1020 0%, #1e1b4b 55%, #4c1d95 100%)',
      }}
    >
      <GlassCard className="w-full max-w-64 p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Wednesday</p>
        <p className="mt-2 text-lg font-semibold tracking-tight">Design review</p>
        <p className="text-sm text-white/55">10:00 · Studio</p>
      </GlassCard>
    </DefaultStage>
  )
}

export function BadgeDefault() {
  return (
    <DefaultStage glow="amber" innerClassName="relative flex justify-center p-8">
      <div className="relative w-full max-w-xs rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-sm font-medium">New in this release</p>
        <p className="mt-1 text-xs text-white/45">A badge on the corner.</p>
        <GlassBadge className="absolute -top-2.5 -right-2.5" dotColor="#a7f3d0">
          New
        </GlassBadge>
      </div>
    </DefaultStage>
  )
}

export function DialogDefault() {
  return (
    <DefaultStage
      glow="violet"
      innerClassName="relative flex justify-center p-8"
    >
      <GlassDialog>
        <GlassDialogTrigger>Open dialog</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Delete this item?</GlassDialogTitle>
          <GlassDialogDescription>This action cannot be undone.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="solid">Delete</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </DefaultStage>
  )
}

export function AccordionDefault() {
  return (
    <DefaultStage
      glow={null}
      className="max-w-sm border-white/10"
      innerClassName="relative flex items-center justify-center p-8"
      style={{
        background: 'linear-gradient(140deg, #101a3f 0%, #2a0f2e 100%)',
      }}
    >
      <GlassAccordion className="w-full">
        <GlassAccordionList>
          <GlassAccordionItem value="first">
            <GlassAccordionTrigger>First</GlassAccordionTrigger>
            <GlassAccordionContent>First item content.</GlassAccordionContent>
          </GlassAccordionItem>
          <GlassAccordionItem value="second">
            <GlassAccordionTrigger>Second</GlassAccordionTrigger>
            <GlassAccordionContent>Second item content.</GlassAccordionContent>
          </GlassAccordionItem>
        </GlassAccordionList>
      </GlassAccordion>
    </DefaultStage>
  )
}

export function ToasterDefault() {
  return (
    <DefaultStage glow="cyan">
      <GlassButton onClick={() => toast('Saved')}>Show toast</GlassButton>
    </DefaultStage>
  )
}

export function SweepDefault() {
  const [page, setPage] = useState('Page one')

  const turn = (element: HTMLButtonElement) => {
    const work = wait(900)
    const change = () => setPage('Page two')
    const played = sweepPage({ ...sweepFrom(element), work, change })
    if (!played) void work.then(change)
  }

  return (
    <DefaultStage glow="rose">
      <div className="flex flex-col items-center gap-4">
        <p className="font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">{page}</p>
        <GlassButton onClick={(event) => turn(event.currentTarget as HTMLButtonElement)}>
          Turn page
        </GlassButton>
      </div>
    </DefaultStage>
  )
}

export function LensDefault() {
  const [side, setSide] = useState('left')

  return (
    <DefaultStage glow="violet">
      <div
        role="radiogroup"
        aria-label="Side"
        className="relative isolate inline-flex max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-1.5"
      >
        <GlassLens value={side} />
        {['Left', 'Right'].map((label) => {
          const value = label.toLowerCase()
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={side === value}
              onClick={() => setSide(value)}
              className={`relative h-10 cursor-pointer rounded-xl px-6 text-sm font-semibold ${
                side === value
                  ? 'text-neutral-900 [[data-glass-traveling]_&]:text-white/60'
                  : 'text-white/55'
              }`}
            >
              {side === value && (
                <span
                  data-glass-highlight
                  className="absolute inset-0 rounded-xl bg-white [[data-glass-moving]_&]:opacity-0"
                />
              )}
              <span className="relative z-20">{label}</span>
            </button>
          )
        })}
      </div>
    </DefaultStage>
  )
}
