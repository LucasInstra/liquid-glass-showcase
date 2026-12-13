import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Field, FieldLabel } from '@ui-sdk/react/field'

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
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
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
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
import { copyText } from './clipboard'
import { BrandMark, stack } from './brandIcons'
import { HeroWall } from './HeroWall'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCode,
  IconCopy,
  IconLab,
  IconPlay,
} from './icons'
import { ChromeButton, wait } from './ui'

const SITE = 'https://lucasinstra.github.io/liquid-glass-showcase'
const REGISTRY = `${SITE}/r/liquid-glass.json`
const CLI_COMMAND = `npx shadcn@latest add ${REGISTRY}`
const AGENT_PROMPT = `Install Liquid Glass UI with \`npx shadcn@latest add ${REGISTRY}\` and read ${SITE}/llms-full.txt. Keep components/liquid-glass/ verbatim, pick components by verb, and style only via documented props and className.`

const CONTAINER = 'mx-auto w-full max-w-[88rem] px-5 md:px-8 lg:px-12'

const themePalettes = [
  { name: 'Sky', accent: '#38bdf8', secondary: '#a855f7', button: 'bg-sky-600 text-white' },
  { name: 'Emerald', accent: '#34d399', secondary: '#22d3ee', button: 'bg-emerald-600 text-white' },
  { name: 'Rose', accent: '#fb7185', secondary: '#a855f7', button: 'bg-rose-600 text-white' },
  { name: 'Violet', accent: '#a78bfa', secondary: '#38bdf8', button: 'bg-violet-600 text-white' },
  { name: 'Amber', accent: '#fbbf24', secondary: '#f43f5e', button: 'bg-amber-500 text-neutral-950' },
  { name: 'Cyan', accent: '#22d3ee', secondary: '#818cf8', button: 'bg-cyan-600 text-white' },
  { name: 'Fuchsia', accent: '#e879f9', secondary: '#38bdf8', button: 'bg-fuchsia-600 text-white' },
  { name: 'Lime', accent: '#a3e635', secondary: '#22d3ee', button: 'bg-lime-500 text-neutral-950' },
] as const

const agentDocsTabs = [
  {
    id: 'claude',
    label: 'Claude Code',
    cmd: `Read ${SITE}/llms-full.txt, then install the kit with npx shadcn@latest add ${REGISTRY}`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    cmd: `@docs ${SITE}/llms-full.txt. Install with npx shadcn@latest add ${REGISTRY} and never edit components/liquid-glass/ in place.`,
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    cmd: `Use ${SITE}/llms-full.txt as the Liquid Glass reference and install with npx shadcn@latest add ${REGISTRY}`,
  },
  {
    id: 'llms',
    label: 'llms.txt',
    cmd: `${SITE}/llms-full.txt`,
  },
] as const

const faqItems = [
  {
    value: 'webgl',
    question: 'What happens without WebGL2 or with reduced motion?',
    answer:
      'Every component falls back to its clean CSS surface automatically if WebGL2 is unavailable or lost, and prefers-reduced-motion freezes springs at their target. You write zero fallbacks or motion guards.',
  },
  {
    value: 'custom',
    question: 'Can I customize colours, sizes, or edit the engine?',
    answer:
      'Style components through documented props (material, size, tint), Tailwind className (bg-*, text-*), and --glass-tint. Keep src/components/liquid-glass/ verbatim as reference; if you want to modify internals, clone the folder first.',
  },
  {
    value: 'stack',
    question: 'Does it work with Next.js, Vite, or TanStack Router?',
    answer:
      'Yes. Every file already starts with "use client" and only requires React 19, Tailwind CSS v4, and an @/ import alias. For router links, wrap your Link inside <GlassButton asChild>.',
  },
  {
    value: 'perf',
    question: 'How many WebGL contexts does a page full of glass use?',
    answer:
      'Exactly one shared WebGL2 context across the entire page, copying each frame into lightweight 2D canvases. The render loop stops completely at rest and off-screen surfaces sleep.',
  },
  {
    value: 'license',
    question: 'Can I use Liquid Glass UI in commercial projects?',
    answer:
      'Yes. The kit is MIT licensed and installs directly as source files in your repository so you own the code.',
  },
] as const

const categoryColors = ['#e5e7eb', '#3b82f6', '#22d3ee', '#a78bfa', '#f59e0b']

const hexToRgba = (hex: string, alpha: number) => {
  const value = hex.replace('#', '')
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function TerminalGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 7 5 5-5 5" />
      <path d="M12 18h7" />
    </svg>
  )
}

function SparkGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className} aria-hidden>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </svg>
  )
}

function SectionTitle({
  id,
  title,
  rest,
  className = '',
}: {
  id: string
  title: ReactNode
  rest: ReactNode
  className?: string
}) {
  return (
    <div
      className={`max-w-[46rem] font-display text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance sm:text-[2.25rem] lg:text-[2.5rem] ${className}`}
    >
      <h2 id={id} className="inline text-white">
        {title}
      </h2>{' '}
      <p className="inline text-white/45">{rest}</p>
    </div>
  )
}

function TextLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white transition-colors hover:text-white/75"
    >
      {children}
      <IconArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </button>
  )
}

function BentoCard({
  title,
  tagline,
  verb,
  swatch,
  className = '',
  stageBg,
  onOpen,
  children,
}: {
  title: string
  tagline: string
  verb: string
  swatch: string
  className?: string
  stageBg?: string
  onOpen: () => void
  children: ReactNode
}) {
  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111111] transition-colors duration-150 hover:border-white/[0.16] max-lg:min-h-[19rem] ${className}`}
    >
      <div
        className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden p-6"
        style={stageBg ? { backgroundImage: stageBg } : undefined}
      >
        {children}
      </div>
      <div className="flex h-11 shrink-0 items-center gap-2 border-t border-white/[0.07] px-4">
        <span className="shrink-0 text-[13px] font-semibold text-white">{title}</span>
        <span className="hidden min-w-0 truncate text-[13px] text-white/45 sm:inline">{tagline}</span>
        <span className="ms-auto flex shrink-0 items-center gap-1.5 text-[12px] text-white/45">
          <span aria-hidden className="size-2 rounded-[2px]" style={{ backgroundColor: swatch }} />
          <span className="hidden sm:inline">{verb}</span>
        </span>
        <span className="hidden rounded-[6px] border border-white/[0.12] px-1.5 py-px text-[11.5px] font-medium text-white/80 sm:inline">
          Free
        </span>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open ${title}`}
          className="grid size-6 shrink-0 place-items-center rounded-[6px] text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <IconArrowRight className="size-3.5" />
        </button>
      </div>
    </article>
  )
}

/* Subtle neutral stage: a faint grid so the glass has something to bend. */
const gridStage = (glow: string) =>
  `radial-gradient(60% 70% at 50% 0%, ${glow}, transparent 70%), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)`

export function Home({
  totalComponents,
  categories,
  onOpenShowcase,
  onOpenDemo,
  onOpenLab,
  onOpenCode,
  onOpenAgents,
}: {
  totalComponents: number
  categories: { title: string; count: number }[]
  onOpenShowcase: () => void
  onOpenDemo: (id: string) => void
  onOpenLab: () => void
  onOpenCode: () => void
  onOpenAgents: () => void
}) {
  const [installTab, setInstallTab] = useState<'cli' | 'prompt'>('cli')
  const [copied, setCopied] = useState(false)
  const [bentoTab, setBentoTab] = useState('week')
  const [bentoLevel, setBentoLevel] = useState(64)
  const [bentoSwitch, setBentoSwitch] = useState(true)
  const [bentoCheck, setBentoCheck] = useState(true)
  const [themeIndex, setThemeIndex] = useState(0)
  const [themeSurface, setThemeSurface] = useState<'dark' | 'light'>('dark')
  const [themeVolume, setThemeVolume] = useState(74)
  const [themeToggle, setThemeToggle] = useState(true)
  const [agentTab, setAgentTab] = useState<(typeof agentDocsTabs)[number]['id']>('claude')
  const [copiedFooter, setCopiedFooter] = useState<'cli' | 'agent' | null>(null)
  const copyTimer = useRef<number | null>(null)
  const footerCopyTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
      if (footerCopyTimer.current) window.clearTimeout(footerCopyTimer.current)
    }
  }, [])

  const activeTheme = themePalettes[themeIndex]
  const isThemeLight = themeSurface === 'light'
  const activeAgentDoc = agentDocsTabs.find((entry) => entry.id === agentTab) ?? agentDocsTabs[0]

  const handleFooterCopy = async (text: string, kind: 'cli' | 'agent') => {
    const ok = await copyText(text)
    if (!ok) return
    setCopiedFooter(kind)
    if (footerCopyTimer.current) window.clearTimeout(footerCopyTimer.current)
    footerCopyTimer.current = window.setTimeout(() => setCopiedFooter(null), 1400)
  }

  const currentCommand = installTab === 'cli' ? CLI_COMMAND : AGENT_PROMPT

  const handleCopy = async () => {
    const ok = await copyText(currentCommand)
    if (!ok) return
    setCopied(true)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="pb-24">
      {/* Hero: copy on the left, a tilted wall of tiles bleeding off the right edge. */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
        <HeroWall className="inset-y-0 right-0 left-[38%] hidden lg:block" />
        <div className={`${CONTAINER} relative z-10 py-14 sm:py-20 lg:py-24`}>
          <div className="flex w-full max-w-[36rem] flex-col items-start gap-7">
            <button
              type="button"
              onClick={() => onOpenDemo('slider')}
              className="group inline-flex w-fit items-center gap-3 text-[12.5px] text-white/55 transition-colors hover:text-white"
            >
              <span className="text-[11px] font-semibold tracking-[0.06em] text-blue-400 uppercase">
                New
              </span>
              <span aria-hidden className="h-3.5 w-px bg-white/20" />
              <span>
                <span className="font-medium text-white">GlassCounter drums</span>, iOS 26 Menu
              </span>
              <IconArrowRight className="size-3.5 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </button>

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white"
            >
              The UI kit for
              <br />
              liquid glass in React
            </h1>

            <p className="max-w-[34rem] text-[16px] leading-[1.6] text-pretty text-white/60 sm:text-[17px]">
              <button
                type="button"
                onClick={onOpenShowcase}
                className="font-semibold text-white transition-colors hover:text-white/80"
              >
                {totalComponents} WebGL2 components
              </button>{' '}
              for buttons, sliders, popups, cards and page sweeps, with every spring and optical
              state built in. Add one with the shadcn CLI and the code is yours.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <ChromeButton size="md" tone="primary" onClick={onOpenShowcase}>
                Explore the library
              </ChromeButton>
              <ChromeButton size="md" onClick={onOpenLab} icon={<IconLab />}>
                Open Physics Lab
              </ChromeButton>
            </div>

            <section
              aria-label="Install"
              className="w-full overflow-hidden rounded-[12px] border border-white/[0.1] bg-[#0d0d0d]/90 shadow-[0_12px_36px_-20px_rgba(0,0,0,0.8)]"
            >
              <div className="px-2 pt-2">
                <GlassTabs
                  aria-label="How to install"
                  size="sm"
                  value={installTab}
                  onValueChange={(mode) => {
                    setInstallTab(mode)
                    setCopied(false)
                  }}
                  highlightClassName="bg-[#262626]"
                  options={[
                    { value: 'cli', label: 'CLI', icon: <TerminalGlyph /> },
                    { value: 'prompt', label: 'Prompt', icon: <SparkGlyph /> },
                  ]}
                />
              </div>

              <div className="flex min-h-14 items-center gap-3 px-4 py-2 pr-2">
                {installTab === 'cli' ? (
                  <code className="flex min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] whitespace-nowrap text-white/90 no-scrollbar">
                    <span className="mr-2 shrink-0 text-blue-400 select-none">$</span>
                    <span>{CLI_COMMAND}</span>
                  </code>
                ) : (
                  <p className="min-w-0 flex-1 font-mono text-[12px] leading-relaxed text-white/75">
                    {AGENT_PROMPT}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy install command"
                  title="Copy"
                  className={`grid size-8 shrink-0 place-items-center rounded-[8px] transition-colors ${
                    copied
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'text-white/45 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {copied ? <IconCheck className="size-4" /> : <IconCopy className="size-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] px-4 py-2.5 text-[12px]">
                <span className="text-white/45">Real files in your codebase, for React 19 and Tailwind v4.</span>
                <button
                  type="button"
                  onClick={onOpenAgents}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-white/70 transition-colors hover:text-white"
                >
                  Guide
                  <IconArrowRight className="size-3.5" />
                </button>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Stack: the kit's real requirements, static. */}
      <section aria-labelledby="stack-title" className={CONTAINER}>
        <div className="flex flex-col gap-5 border-t border-white/[0.08] pt-7 pb-2 lg:flex-row lg:items-center lg:justify-between">
          <p id="stack-title" className="text-[12.5px] text-white/45">
            The kit runs on
          </p>
          <ul className="flex flex-wrap items-center gap-x-9 gap-y-4">
            {stack.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold tracking-[-0.015em] whitespace-nowrap text-white/80"
              >
                {item.wide ? (
                  <>
                    <BrandMark icon={item.icon} color={item.color} viewBox="0 6.9 24 10.2" className="h-[20px] w-auto" />
                    <span className="sr-only">{item.label}</span>
                  </>
                ) : (
                  <>
                    <BrandMark icon={item.icon} color={item.color} className="size-[18px]" />
                    {item.label}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bento grid */}
      <section aria-labelledby="kit-title" className="pt-20 pb-20 sm:pt-28">
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex flex-col items-start gap-5">
            <SectionTitle
              id="kit-title"
              title="Every piece, already liquid."
              rest="Buttons, sliders, menus, cards and the optics around them. Live, spring-driven and finished down to the press state."
            />
            <TextLink onClick={onOpenShowcase}>Browse all {totalComponents}</TextLink>
          </div>

          <div className="grid grid-flow-dense grid-cols-1 gap-2.5 sm:grid-cols-2 lg:auto-rows-[10.5rem] lg:grid-cols-12">
            <article className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111111] max-lg:min-h-[30rem] sm:col-span-2 lg:col-span-5 lg:row-span-4">
              <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/[0.07] px-4">
                <span className="text-[13px] font-semibold text-white">Control surface</span>
                <span className="text-[12px] text-white/40 tabular-nums">{bentoLevel}%</span>
              </div>
              <div
                className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-6 overflow-hidden p-6 sm:p-8"
                style={{
                  backgroundImage: gridStage('rgba(59,130,246,0.12)'),
                  backgroundSize: 'auto, 32px 32px, 32px 32px',
                }}
              >
                <GlassTabs
                  aria-label="Control range"
                  value={bentoTab}
                  onValueChange={setBentoTab}
                  options={[
                    { value: 'day', label: 'Day' },
                    { value: 'week', label: 'Week' },
                    { value: 'month', label: 'Month' },
                  ]}
                />
                <div className="w-full max-w-sm">
                  <RangeSlider
                    label="Brightness"
                    value={bentoLevel}
                    onChange={setBentoLevel}
                    showValue
                    startIcon="sun"
                    endIcon="moon"
                    color="#3b82f6"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-6">
                  <Switch label="Ambient rim" checked={bentoSwitch} onChange={setBentoSwitch} color="#3b82f6" />
                  <Checkbox label="Auto sync" checked={bentoCheck} onChange={setBentoCheck} color="#3b82f6" />
                </div>
                <GlassButtonGroup aria-label="Media" material="tinted" className="bg-blue-600 text-white">
                  <GlassButtonGroupItem aria-label="Back">
                    <IconArrowLeft />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Play">
                    <IconPlay />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Forward">
                    <IconArrowRight />
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
              <div className="flex h-11 shrink-0 items-center gap-2 border-t border-white/[0.07] px-4">
                <span className="text-[13px] font-semibold text-white">Controls</span>
                <span className="min-w-0 truncate text-[13px] text-white/45">
                  Live. Drag the slider or flip a toggle.
                </span>
                <button
                  type="button"
                  onClick={() => onOpenDemo('slider')}
                  className="ms-auto shrink-0 text-[12px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Open block
                </button>
              </div>
            </article>

            <BentoCard
              title="GlassActionButton"
              tagline="Droplet melts in on press"
              verb="Merge"
              swatch="#3b82f6"
              className="lg:col-span-4 lg:row-span-2"
              stageBg={gridStage('rgba(59,130,246,0.1)')}
              onOpen={() => onOpenDemo('action-button')}
            >
              <GlassActionButton
                size="lg"
                material="tinted"
                className="bg-blue-600 text-white"
                pendingLabel="Deploying"
                successLabel="Deployed"
                resetAfter={1800}
                onAction={() => wait(800)}
              >
                Deploy release
              </GlassActionButton>
            </BentoCard>

            <BentoCard
              title="GlassMenu"
              tagline="iOS 26 thrown pill"
              verb="Grow"
              swatch="#f59e0b"
              className="lg:col-span-3 lg:row-span-2"
              stageBg={gridStage('rgba(245,158,11,0.08)')}
              onOpen={() => onOpenDemo('menu')}
            >
              <GlassMenu>
                <GlassMenuTrigger>Open menu</GlassMenuTrigger>
                <GlassMenuContent>
                  <GlassMenuItem>Edit item</GlassMenuItem>
                  <GlassMenuItem>Duplicate</GlassMenuItem>
                  <GlassMenuSeparator />
                  <GlassMenuItem destructive>Delete</GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </BentoCard>

            <BentoCard
              title="GlassSlideToConfirm"
              tagline="Deliberate drag track"
              verb="Drag"
              swatch="#f43f5e"
              className="lg:col-span-4 lg:row-span-2"
              stageBg={gridStage('rgba(244,63,94,0.08)')}
              onOpen={() => onOpenDemo('slide')}
            >
              <div className="w-full max-w-xs">
                <GlassSlideToConfirm pendingLabel="Sending" successLabel="Sent" onConfirm={() => wait(800)}>
                  Slide to confirm
                </GlassSlideToConfirm>
              </div>
            </BentoCard>

            <BentoCard
              title="GlassCard"
              tagline="Frosted optics and badge"
              verb="Hold"
              swatch="#a78bfa"
              className="lg:col-span-3 lg:row-span-2"
              stageBg="repeating-linear-gradient(-35deg, rgba(167,139,250,0.14) 0 14px, transparent 14px 28px, rgba(59,130,246,0.12) 28px 42px, transparent 42px 56px)"
              onOpen={() => onOpenDemo('card')}
            >
              <GlassCard className="relative w-full max-w-[210px] p-4 text-left">
                <GlassBadge className="absolute -top-2.5 -right-2.5" dotColor="#a78bfa">
                  New
                </GlassBadge>
                <p className="font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">Studio</p>
                <p className="mt-1 text-[15px] font-semibold text-white">Design review</p>
                <p className="text-[12px] text-white/55">10:00, live bend</p>
              </GlassCard>
            </BentoCard>

            <BentoCard
              title="GlassPopover"
              tagline="Button unfolds into its own surface, then folds back"
              verb="Unfold"
              swatch="#22d3ee"
              className="lg:col-span-7 lg:row-span-2"
              stageBg={gridStage('rgba(34,211,238,0.08)')}
              onOpen={() => onOpenDemo('popover')}
            >
              <GlassPopover>
                <GlassPopoverTrigger>Unfold details</GlassPopoverTrigger>
                <GlassPopoverContent>
                  <GlassPopoverTitle>Morph surface</GlassPopoverTitle>
                  <GlassPopoverDescription>
                    One continuous body of glass from trigger to popover.
                  </GlassPopoverDescription>
                  <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
                </GlassPopoverContent>
              </GlassPopover>
            </BentoCard>

            <BentoCard
              title="GlassInput"
              tagline="Frosted field with droplet clear"
              verb="Type"
              swatch="#22c55e"
              className="lg:col-span-5 lg:row-span-2"
              stageBg={gridStage('rgba(34,197,94,0.08)')}
              onOpen={() => onOpenDemo('input')}
            >
              <div className="w-full max-w-xs text-left">
                <Field name="home-email">
                  <FieldLabel>Email</FieldLabel>
                  <GlassInput type="email" placeholder="you@example.com" clearable />
                </Field>
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Kit band: big count with a category bar, tilted wall on the right. */}
      <section aria-labelledby="rest-title" className="relative isolate overflow-hidden border-y border-white/[0.08] bg-black/40">
        <HeroWall className="inset-y-0 right-0 left-[40%] hidden lg:block" style={{ opacity: 0.85 }} />
        <div className={`${CONTAINER} relative z-10 py-20 sm:py-24`}>
          <div className="max-w-[27rem]">
            <p className="flex items-center gap-2.5 text-[12.5px] text-white/55">
              <span className="rounded-[6px] bg-blue-600 px-2 py-0.5 text-[12px] font-semibold text-white">MIT</span>
              Open source, yours to keep
            </p>
            <h2
              id="rest-title"
              className="mt-5 font-display text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] text-white sm:text-[3rem]"
            >
              The rest of the kit, already built.
            </h2>

            <div className="mt-8 border-t border-white/[0.08] pt-7">
              <div className="flex items-center gap-4">
                <span className="font-display text-[4.5rem] leading-none font-semibold tracking-[-0.05em] text-white tabular-nums">
                  {totalComponents}
                </span>
                <span className="flex flex-col">
                  <span className="text-[16px] font-semibold text-white">components</span>
                  <span className="text-[15px] text-white/55">one verb each</span>
                </span>
              </div>
              <div className="mt-5 flex h-[6px] gap-[3px]">
                {categories.map((category, index) => (
                  <span
                    key={category.title}
                    className="rounded-full"
                    style={{ flexGrow: category.count, backgroundColor: categoryColors[index % categoryColors.length] }}
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-white/55">
                {categories.map((category, index) => (
                  <span key={category.title} className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="size-2 rounded-[2px]"
                      style={{ backgroundColor: categoryColors[index % categoryColors.length] }}
                    />
                    {category.title}
                    <span className="text-white/35 tabular-nums">{category.count}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 border-t border-white/[0.08] pt-6">
              {[
                ['88', 'Live examples'],
                ['38', 'Source files'],
                ['0', 'Fallbacks to write'],
              ].map(([value, label], index) => (
                <div key={label} className={index > 0 ? 'border-l border-white/[0.08] pl-4' : ''}>
                  <p className="font-display text-[1.5rem] font-semibold tracking-[-0.03em] text-white tabular-nums">
                    {value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/50">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <ChromeButton size="md" tone="solid" onClick={onOpenShowcase} icon={<IconArrowRight />} iconPosition="end">
                Open the showcase
              </ChromeButton>
              <TextLink onClick={onOpenCode}>Read the source</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Palette picker, then a live preview with the real glass. */}
      <section aria-labelledby="themes-title" className="py-20 sm:py-28">
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex flex-col items-start gap-5">
            <SectionTitle
              id="themes-title"
              title="8 palettes, or your own."
              rest="Every glass reads its colours from CSS and mirrors what surrounds it. Pick one, then flip the surface to light."
            />
            <TextLink onClick={onOpenLab}>Tune in Physics Lab</TextLink>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] text-white/50">
                Palette <span className="font-semibold text-white">{activeTheme.name}</span>
                <span className="ml-2 font-mono text-[12px] text-white/35 uppercase">
                  {activeTheme.accent} / {activeTheme.secondary}
                </span>
              </p>
              <GlassTabs
                aria-label="Preview surface"
                size="sm"
                value={themeSurface}
                onValueChange={setThemeSurface}
                highlightClassName="bg-[#262626]"
                options={[
                  { value: 'dark', label: 'Dark' },
                  { value: 'light', label: 'Light' },
                ]}
              />
            </div>

            <div role="radiogroup" aria-label="Palettes" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
              {themePalettes.map((entry, idx) => {
                const active = idx === themeIndex
                return (
                  <button
                    key={entry.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setThemeIndex(idx)}
                    className={`group flex flex-col overflow-hidden rounded-[12px] border text-left transition-[border-color,transform] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                      active ? 'border-white/60' : 'border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    <span
                      className="relative grid aspect-[4/3] place-items-center"
                      style={{
                        background: `radial-gradient(circle at 22% 25%, ${hexToRgba(entry.accent, 0.85)}, transparent 58%), radial-gradient(circle at 82% 80%, ${hexToRgba(entry.secondary, 0.75)}, transparent 58%), #0e0e0e`,
                      }}
                    >
                      <span className="lg-mock inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-white">
                        <span className="size-2 rounded-full" style={{ backgroundColor: entry.accent }} />
                        Aa
                      </span>
                      {active && (
                        <span className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-white text-black">
                          <IconCheck className="size-3" />
                        </span>
                      )}
                    </span>
                    <span className="flex items-center justify-between gap-2 bg-[#111111] px-3 py-2">
                      <span className={`text-[12.5px] font-semibold ${active ? 'text-white' : 'text-white/70'}`}>
                        {entry.name}
                      </span>
                      <span className="flex">
                        <span className="size-2.5 rounded-full ring-1 ring-black" style={{ backgroundColor: entry.accent }} />
                        <span className="-ml-1 size-2.5 rounded-full ring-1 ring-black" style={{ backgroundColor: entry.secondary }} />
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className={`relative overflow-hidden rounded-[16px] border p-6 transition-colors sm:p-10 ${
              isThemeLight ? 'border-neutral-300/80 bg-[#f1f1f1] text-neutral-900' : 'border-white/[0.08] bg-[#111111] text-white'
            }`}
            style={{
              backgroundImage: isThemeLight
                ? `radial-gradient(circle at 18% 20%, ${hexToRgba(activeTheme.accent, 0.28)}, transparent 42%), radial-gradient(circle at 84% 80%, ${hexToRgba(activeTheme.secondary, 0.24)}, transparent 44%), linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)`
                : `radial-gradient(circle at 18% 20%, ${hexToRgba(activeTheme.accent, 0.26)}, transparent 44%), radial-gradient(circle at 84% 80%, ${hexToRgba(activeTheme.secondary, 0.22)}, transparent 46%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: 'auto, auto, 40px 40px, 40px 40px',
            }}
          >
            <div className="relative grid items-center gap-8 lg:grid-cols-3">
              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <GlassButton size="lg" material="tinted" className={activeTheme.button}>
                    Primary action
                  </GlassButton>
                  <GlassButton size="lg">Clear glass</GlassButton>
                </div>
                <GlassButtonGroup aria-label="Theme toolbar" material="tinted" className={activeTheme.button}>
                  <GlassButtonGroupItem aria-label="Back">
                    <IconArrowLeft />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Play">
                    <IconPlay />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupItem aria-label="Forward">
                    <IconArrowRight />
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>

              <div className="flex flex-col items-center gap-5">
                <div className="w-full max-w-xs">
                  <RangeSlider
                    label={`${activeTheme.name} intensity`}
                    value={themeVolume}
                    onChange={setThemeVolume}
                    showValue
                    color={activeTheme.accent}
                    theme={themeSurface}
                  />
                </div>
                <Switch
                  label="Mirror neighbours"
                  checked={themeToggle}
                  onChange={setThemeToggle}
                  color={activeTheme.accent}
                  theme={themeSurface}
                />
              </div>

              <div className="flex justify-center">
                <GlassCard className="relative w-full max-w-[260px] p-5 text-left">
                  <GlassBadge className="absolute -top-2.5 -right-2.5" dotColor={activeTheme.accent}>
                    {activeTheme.name}
                  </GlassBadge>
                  <p
                    className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
                      isThemeLight ? 'text-neutral-500' : 'text-white/50'
                    }`}
                  >
                    {themeSurface} surface
                  </p>
                  <p className="mt-1.5 text-[17px] font-semibold tracking-tight">Adaptive optics</p>
                  <p className={`mt-1 text-[13px] ${isThemeLight ? 'text-neutral-600' : 'text-white/55'}`}>
                    Clear glass picks its text contrast and rim mirror automatically.
                  </p>
                </GlassCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built for the team that ships it. */}
      <section aria-labelledby="team-title" className="border-t border-white/[0.08] py-20 sm:py-28">
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionTitle
            id="team-title"
            title="Built for the team that ships it."
            rest="Real files in your repo. Every optical state already handled."
          />

          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3">
            <div className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111111]">
              <div className="space-y-2.5 border-b border-white/[0.07] bg-[#0b0b0b] p-5 font-mono text-[12px]">
                {[
                  ['button.json', 'Added glass-button.tsx in 1.4 s'],
                  ['slider.json', 'Added RangeSlider + GlassCounter'],
                  ['menu.json', 'Added glass-menu.tsx (iOS 26)'],
                ].map(([file, result]) => (
                  <div key={file}>
                    <p className="text-white/80">
                      <span className="text-blue-400">$</span> npx shadcn@4.24.1 add .../{file}
                    </p>
                    <p className="text-emerald-400/80">✓ {result}</p>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold text-white">One command per verb</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">
                  Install a single control or the full kit. Real TypeScript files land in your codebase
                  with zero black-box wrappers.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111111]">
              <div className="grid grid-cols-2 gap-2 border-b border-white/[0.07] bg-[#0b0b0b] p-5 text-[12px]">
                {[
                  ['Rest', 'bg-white/40'],
                  ['Hover swell', 'bg-blue-400'],
                  ['Press pull', 'bg-violet-400'],
                  ['Cohesion melt', 'bg-cyan-400'],
                  ['Reduced motion', 'bg-amber-400'],
                  ['CSS fallback', 'bg-emerald-400'],
                ].map(([label, dot]) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-[8px] border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-white/75"
                  >
                    <span aria-hidden className={`size-1.5 rounded-full ${dot}`} />
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold text-white">Every state is already drawn</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">
                  WebGL fallback, reduced-motion freeze, dark and light contrast, and keyboard access work
                  out of the box.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111111]">
              <div className="flex flex-col justify-center gap-2.5 border-b border-white/[0.07] bg-[#0b0b0b] p-5 text-[12.5px]">
                {[
                  ['Shared WebGL2 contexts', '1', 'text-blue-400'],
                  ['GPU work at rest', '0 fps', 'text-emerald-400'],
                  ['Unused depth/stencil buffers', 'None', 'text-violet-300'],
                ].map(([label, value, tone]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-[8px] border border-white/[0.07] bg-white/[0.025] px-3.5 py-2"
                  >
                    <span className="text-white/60">{label}</span>
                    <span className={`font-mono font-semibold ${tone}`}>{value}</span>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold text-white">One shared WebGL2 engine</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">
                  A page with 88 demos never hits browser WebGL limits. Off-screen surfaces sleep and
                  pointer snapshots throttle automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fair questions. */}
      <section aria-labelledby="faq-title" className="border-t border-white/[0.08] py-20 sm:py-28">
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16`}>
          <div>
            <h2
              id="faq-title"
              className="font-display text-[2rem] leading-tight font-semibold tracking-[-0.035em] text-white sm:text-[2.5rem]"
            >
              Fair questions.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/50">
              Something else? The Agent Reference covers every prop, rule and fallback.
            </p>
            <div className="mt-5">
              <TextLink onClick={onOpenAgents}>Read the Agent Reference</TextLink>
            </div>
          </div>

          <div
            className="rounded-[16px] border border-white/[0.08] bg-[#111111] p-4 sm:p-6"
            style={{
              backgroundImage:
                'radial-gradient(55% 70% at 15% 0%, rgba(59,130,246,0.1), transparent 65%), radial-gradient(50% 65% at 85% 100%, rgba(167,139,250,0.08), transparent 70%)',
            }}
          >
            <GlassAccordion variant="tiles" defaultValue={['webgl']}>
              {faqItems.map((item) => (
                <GlassAccordionItem key={item.value} value={item.value}>
                  <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
                  <GlassAccordionContent>{item.answer}</GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          </div>
        </div>
      </section>

      {/* Closing CTA + agent docs */}
      <section className="border-t border-white/[0.08] pt-20 sm:pt-28">
        <div className={CONTAINER}>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.04em] text-white sm:text-[3rem]">
                Ship liquid glass this week.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/55">
                Copy the kit straight into your React 19 and Tailwind v4 project, or test every spring and
                optical constant live in the Lab.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <ChromeButton
                  size="md"
                  tone="primary"
                  onClick={onOpenShowcase}
                  icon={<IconArrowRight />}
                  iconPosition="end"
                >
                  Browse components
                </ChromeButton>
                <ChromeButton size="md" onClick={onOpenLab} icon={<IconLab />}>
                  Physics Lab
                </ChromeButton>
                <ChromeButton size="md" onClick={onOpenCode} icon={<IconCode />}>
                  Source code
                </ChromeButton>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 rounded-[12px] border border-white/[0.1] bg-[#0d0d0d] px-4 py-3 pr-2">
                <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] whitespace-nowrap text-white/85 no-scrollbar">
                  <span className="mr-2 text-blue-400 select-none">$</span>
                  {CLI_COMMAND}
                </code>
                <button
                  type="button"
                  onClick={() => handleFooterCopy(CLI_COMMAND, 'cli')}
                  aria-label="Copy CLI install command"
                  className={`grid size-8 shrink-0 place-items-center rounded-[8px] transition-colors ${
                    copiedFooter === 'cli'
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'text-white/50 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {copiedFooter === 'cli' ? <IconCheck className="size-4" /> : <IconCopy className="size-4" />}
                </button>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-white/[0.1] bg-[#0d0d0d]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-3 py-2">
                  <span className="text-[12px] font-medium text-white/60">Give your agent the docs</span>
                  <GlassTabs
                    aria-label="Agent"
                    size="sm"
                    value={agentTab}
                    onValueChange={setAgentTab}
                    highlightClassName="bg-[#262626]"
                    options={agentDocsTabs.map((entry) => ({ value: entry.id, label: entry.label }))}
                  />
                </div>
                <div className="flex items-center gap-3 px-3.5 py-3 pr-2">
                  <code className="min-w-0 flex-1 font-mono text-[11.5px] leading-relaxed text-white/75">
                    {activeAgentDoc.cmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleFooterCopy(activeAgentDoc.cmd, 'agent')}
                    aria-label="Copy agent instruction"
                    className={`grid size-8 shrink-0 place-items-center rounded-[8px] transition-colors ${
                      copiedFooter === 'agent'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'text-white/50 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    {copiedFooter === 'agent' ? <IconCheck className="size-4" /> : <IconCopy className="size-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
