import { createContext, Fragment, useContext, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

import { GlassButton, type GlassButtonProps } from '@/components/liquid-glass'
import { GlassLayer } from '@/components/liquid-glass/glass-layer'
import { agentCatalog } from './agent/catalog'
import { copyText } from './clipboard'
import { IconAgent, IconCheck, IconCode, IconCopy, IconLab, IconRefresh } from './icons'

export const ShowcaseNavContext = createContext<{
  openCode?: (id: string) => void
  openAgent?: (id: string) => void
  openLab?: () => void
}>({})

const chromeTones = {
  primary: 'bg-blue-600 text-white',
  solid: 'bg-white text-neutral-950',
  quiet: 'bg-[#1c1c1c] text-white',
} as const

/* Site chrome button: the kit's own GlassButton, tinted so it reads on flat dark panels. */
export function ChromeButton({
  tone = 'quiet',
  size = 'sm',
  className = '',
  ...props
}: Omit<GlassButtonProps, 'material'> & { tone?: keyof typeof chromeTones }) {
  return <GlassButton material="tinted" size={size} iconPosition="start" className={`${chromeTones[tone]} ${className}`} {...props} />
}

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export const press =
  'rounded-full transition-[transform,background-color] duration-150 ease-out active:scale-90 active:bg-white/10'

const glows = {
  blue: 'radial-gradient(55% 70% at 18% 0%, rgba(59,130,246,0.30), transparent 70%)',
  violet: 'radial-gradient(50% 65% at 85% 12%, rgba(168,85,247,0.28), transparent 72%)',
  rose: 'radial-gradient(55% 70% at 70% 100%, rgba(244,63,94,0.26), transparent 70%)',
  emerald: 'radial-gradient(50% 70% at 15% 90%, rgba(16,185,129,0.24), transparent 70%)',
  amber: 'radial-gradient(55% 75% at 85% 90%, rgba(245,158,11,0.22), transparent 70%)',
  cyan: 'radial-gradient(55% 70% at 50% 0%, rgba(34,211,238,0.24), transparent 70%)',
} as const

export type Glow = keyof typeof glows

const agentById = new Map(agentCatalog.map((agent) => [agent.id, agent]))

export function Section({
  id,
  index,
  kicker,
  title,
  defaultExample,
  children,
}: {
  id: string
  index: string
  kicker: string
  title: string
  defaultExample: ReactNode
  children: ReactNode
}) {
  const agent = agentById.get(id)
  const { openCode, openAgent, openLab } = useContext(ShowcaseNavContext)

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-component={agent?.name}
      data-verb={agent?.verb}
      data-item={agent?.item}
      data-import={agent?.importFrom}
      data-docs={agent?.docs}
      data-index={index}
      className="content-section scroll-mt-20 border-t border-white/[0.07] py-12 first:border-t-0 first:pt-6"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
        <h3
          id={`${id}-title`}
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-display text-[26px] leading-tight font-semibold tracking-[-0.025em] text-white md:col-start-1 md:row-start-1 sm:text-[28px]"
        >
          <span className="font-mono text-[12px] font-medium tracking-normal text-white/30 tabular-nums">
            {index}
          </span>
          <span>{title}</span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium tracking-normal text-white/60">
            {kicker}
          </span>
        </h3>
        {agent && (
          <>
            <p className="max-w-[48ch] text-[14.5px] leading-relaxed text-white/65 md:col-start-1 md:row-start-2">
              {agent.summary}
            </p>
            <p className="sr-only">
              Use for: {agent.useFor.join(' ')} Not for: {agent.notFor.join(' ')}
            </p>
            <div className="flex min-w-0 flex-wrap items-center gap-2 md:col-start-1 md:row-start-3 md:self-end">
              <ImportLine name={agent.name} from={agent.importFrom} className="min-w-0 flex-1" />
              {openCode && (
                <button
                  type="button"
                  onClick={() => openCode(id)}
                  aria-label={`Open ${agent.name} source code`}
                  title="View source in Code"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/55 transition-colors hover:border-white/[0.16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <IconCode className="size-3.5" />
                  <span>Code</span>
                </button>
              )}
              {openAgent && (
                <button
                  type="button"
                  onClick={() => openAgent(id)}
                  aria-label={`Open ${agent.name} docs in Agents`}
                  title="View props & docs in Agents"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/55 transition-colors hover:border-white/[0.16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <IconAgent className="size-3.5" />
                  <span>Docs</span>
                </button>
              )}
              {openLab && (
                <button
                  type="button"
                  onClick={openLab}
                  aria-label="Open Lab"
                  title="Tune engine in Lab"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/55 transition-colors hover:border-white/[0.16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <IconLab className="size-3.5" />
                  <span>Lab</span>
                </button>
              )}
            </div>
          </>
        )}
        <div
          className="default-example min-w-0 md:col-start-2 md:row-span-2 md:row-start-2"
          aria-label={`${title}, default`}
          role="group"
        >
          {defaultExample}
        </div>
      </div>
      <div className="example-grid mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {children}
      </div>
    </section>
  )
}

export function ImportLine({
  name,
  from,
  className = '',
}: {
  name: string
  from: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const line = `import { ${name} } from '${from}'`

  const copy = async () => {
    const ok = await copyText(line)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className={`flex min-w-0 items-center gap-2 ${className}`}>
      <code className="min-w-0 truncate rounded-[8px] border border-white/[0.08] bg-white/[0.025] px-3 py-2 font-mono text-[12px] text-white/60">
        <span className="text-white/35">import</span> {'{ '}
        <span className="text-blue-300/90">{name}</span>
        {' }'} <span className="text-white/35">from</span>{' '}
        <span className="text-emerald-200/70">'{from}'</span>
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy import for ${name}`}
        title="Copy import"
        className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-white/[0.08] text-white/50 transition-colors hover:border-white/[0.16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        {copied ? <IconCheck className="size-4 text-emerald-300" /> : <IconCopy className="size-4" />}
      </button>
    </div>
  )
}

export function Example({
  label,
  note,
  onReset,
  resettable = false,
  className = '',
  children,
}: {
  label: string
  note?: string
  onReset?: () => void
  resettable?: boolean
  className?: string
  children: ReactNode
}) {
  const [generation, setGeneration] = useState(0)
  const reset = onReset ?? (resettable ? () => setGeneration((value) => value + 1) : undefined)

  return (
    <figure
      data-example={label}
      data-note={note}
      className={`relative min-w-0 max-w-full ${className}`}
    >
      <figcaption
        className={`mb-3 flex min-h-7 items-center gap-x-2.5 ${reset ? 'pr-9' : ''}`}
      >
        <span className="shrink-0 text-[13.5px] font-semibold text-white/90">{label}</span>
        {note && (
          <span title={note} className="min-w-0 truncate text-[13px] text-white/45">
            {note}
          </span>
        )}
        {reset && (
          <button
            type="button"
            onClick={reset}
            aria-label={`Reset ${label} example`}
            title="Reset example"
            className="absolute top-0 right-0 grid size-7 place-items-center rounded-[7px] text-white/45 transition-[color,background-color,transform] duration-150 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-90"
          >
            <IconRefresh className="size-3.5" />
          </button>
        )}
      </figcaption>
      <Fragment key={generation}>{children}</Fragment>
    </figure>
  )
}

export function GlassSurface({
  children,
  className = '',
  innerClassName = '',
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  return (
    <div data-glass-host className={`relative isolate bg-[#151515] ${className}`}>
      <GlassLayer material="tinted" swell={false} pull={false} />
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  )
}

export function Stage({
  children,
  className = '',
  innerClassName = 'relative p-6 sm:p-8',
  glow = 'blue',
  style,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  glow?: Glow | null
  style?: CSSProperties
}) {
  return (
    <div
      className={`relative isolate flex flex-col justify-center overflow-hidden rounded-[16px] border border-white/[0.09] bg-[linear-gradient(145deg,rgba(26,26,26,0.96),rgba(14,14,14,0.98))] shadow-[0_20px_60px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.06)] ${className}`}
      style={style}
    >
      {glow && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: glows[glow] }}
        />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className={innerClassName}>{children}</div>
    </div>
  )
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <span className="w-20 shrink-0 text-[12.5px] font-medium text-white/55 first-letter:uppercase">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export function DemoLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-[12.5px] font-medium text-white/60 first-letter:uppercase">
      {children}
    </span>
  )
}

export function Category({
  id,
  index,
  title,
  description,
  count,
  children,
}: {
  id: string
  index: string
  title: string
  description?: string
  count?: number
  children: ReactNode
}) {
  return (
    <section id={id} data-index={index} className="scroll-mt-20 pt-10 first:pt-0">
      <div className="relative overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#111111] px-4 py-3.5 sm:px-5">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-[11.5px] font-semibold text-white/35 tabular-nums">
              {index}
            </span>
            <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-white">
              {title}
            </h2>
            {description && <p className="text-[13.5px] text-white/50">{description}</p>}
          </div>
          {count !== undefined && (
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium text-white/50 tabular-nums">
              {count} {count === 1 ? 'component' : 'components'}
            </span>
          )}
        </div>
      </div>
      <div>{children}</div>
    </section>
  )
}

export function ViewHeader({
  title,
  description,
  meta,
  actions,
}: {
  title: string
  description: string
  meta?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-white/[0.08] pb-8">
      <div className="max-w-[46rem] font-display text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance sm:text-[2.25rem]">
        <h1 className="inline text-white">{title}.</h1>{' '}
        <p className="inline text-white/45">{description}</p>
      </div>
      {(meta || actions) && (
        <div className="flex flex-wrap items-center gap-4">
          {meta && <div className="flex items-center gap-4 text-[13px] text-white/45">{meta}</div>}
          {actions}
        </div>
      )}
    </header>
  )
}
