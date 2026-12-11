import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArchiveIcon,
  InboxIcon,
  Note01Icon,
  Notification01Icon,
  Notification03Icon,
} from '@hugeicons/core-free-icons'

import { GlassBadge } from '@/components/liquid-glass'
import { BadgeDefault } from '../Defaults'
import { DemoLabel, Example, Section, Stage } from '../ui'

const navRows = [
  { label: 'Inbox', icon: InboxIcon, status: '12', background: 'bg-sky-600', dot: '#bae6fd' },
  { label: 'Mentions', icon: Notification03Icon, status: '3', background: 'bg-fuchsia-600', dot: '#f5d0fe' },
  { label: 'Drafts', icon: Note01Icon, status: '4', background: 'bg-amber-600', dot: '#fde68a' },
  { label: 'Updates', icon: Notification01Icon, status: 'New', background: 'bg-emerald-600', dot: '#a7f3d0' },
  { label: 'Archive', icon: ArchiveIcon, status: 'Paused', background: 'bg-neutral-600', dot: '#e5e5e5' },
]

const statusRows = [
  { name: 'Ingest pipeline', status: 'Live', background: 'bg-emerald-600', dot: '#a7f3d0' },
  { name: 'Edge cache', status: 'Beta', background: 'bg-amber-600', dot: '#fde68a' },
  { name: 'Nightly export', status: 'Paused', background: 'bg-neutral-600', dot: '#e5e5e5' },
]

export function BadgeSection() {
  return (
    <Section
      id="badge"
      index="17"
      kicker="Flow"
      title="GlassBadge"
      defaultExample={<BadgeDefault />}
    >
      <Example label="Product tile" className="w-full max-w-md">
        <Stage className="max-w-md" glow="amber" innerClassName="relative flex justify-center px-6 py-14">
          <div className="relative w-full max-w-xs">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#0b1020_0%,#1e1b4b_45%,#4c1d95_72%,#9f1239_100%)]">
              <span
                aria-hidden
                className="absolute -top-16 left-1/2 h-48 w-[150%] -translate-x-1/2 rotate-[-16deg] bg-[linear-gradient(90deg,rgba(34,211,238,0.75),rgba(168,85,247,0.45),transparent_70%)]"
              />
              <span className="absolute top-8 right-10 size-10 rounded-full bg-white/90" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent,#05060c)]" />
              <div className="absolute bottom-5 left-5">
                <p className="font-mono text-[9px] tracking-[0.28em] text-white/80 uppercase">
                  Tromsø · 2026
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
              <p className="text-[17px] font-semibold tracking-tight">Aurora print</p>
              <p className="text-[15px] text-white/70 tabular-nums">
                <s>$48</s> <span className="font-semibold text-white">$36</span>
              </p>
            </div>
            <GlassBadge className="absolute -top-2.5 -right-2.5 bg-emerald-600" dotColor="#a7f3d0">
              New
            </GlassBadge>
          </div>
        </Stage>
      </Example>

      <Example label="On navigation" note="Badges on dock items" className="w-full max-w-sm">
        <Stage
          className="w-full"
          glow="violet"
          innerClassName="relative flex min-h-[330px] flex-col justify-center px-5 py-6"
        >
          <nav
            aria-label="Workspace navigation"
            className="flex flex-col gap-0.5 rounded-2xl border border-white/10 bg-white/[0.03] p-2"
          >
            <p className="px-3 pt-2 pb-2 font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
              Workspace
            </p>
            {navRows.map((row, index) => (
              <div
                key={row.label}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                  index === 0 ? 'bg-white/[0.07]' : ''
                }`}
              >
                <HugeiconsIcon
                  icon={row.icon}
                  className={`size-4 ${index === 0 ? 'text-white' : 'text-white/65'}`}
                />
                <span
                  className={`flex-1 text-[13px] font-medium ${
                    index === 0 ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {row.label}
                </span>
                <GlassBadge className={`shrink-0 ${row.background}`} dotColor={row.dot} speed={0.3}>
                  {row.status}
                </GlassBadge>
              </div>
            ))}
          </nav>
        </Stage>
      </Example>

      <Example label="Status list" className="w-full max-w-sm">
        <Stage className="w-full" glow="emerald" innerClassName="relative px-5 py-6">
          <ul className="divide-y divide-white/[0.07] rounded-2xl border border-white/10 bg-white/[0.03]">
            {statusRows.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="truncate text-[13px] font-medium">{row.name}</span>
                <GlassBadge className={`shrink-0 ${row.background}`} dotColor={row.dot} speed={0.3}>
                  {row.status}
                </GlassBadge>
              </li>
            ))}
          </ul>
        </Stage>
      </Example>

      <Example label="Speed and tint" className="w-full max-w-md">
        <Stage className="w-full" glow="cyan" innerClassName="relative flex flex-col gap-4 px-5 py-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <DemoLabel>Speed</DemoLabel>
            <div className="flex flex-wrap items-center gap-2">
              <GlassBadge speed={0.2} dotColor="#a7f3d0">
                0.2x
              </GlassBadge>
              <GlassBadge speed={0.4} dotColor="#fde68a">
                0.4x
              </GlassBadge>
              <GlassBadge speed={1} dotColor="#fca5a5">
                1x
              </GlassBadge>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[linear-gradient(120deg,#0b1020_0%,#1e1b4b_55%,#4c1d95_100%)] p-4">
            <DemoLabel>Tint</DemoLabel>
            <div className="flex flex-wrap items-center gap-2">
              <GlassBadge tint={0.5} dotColor="#a7f3d0">
                50%
              </GlassBadge>
              <GlassBadge tint={0.95} dotColor="#a7f3d0">
                95%
              </GlassBadge>
            </div>
          </div>
        </Stage>
      </Example>
    </Section>
  )
}
