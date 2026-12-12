import { useMemo, useState, type ReactNode } from 'react'

import { agentCatalog, type AgentComponent } from './agent/catalog'
import {
  agentCustomization,
  agentDecisionRules,
  agentGuideMarkdown,
  agentLayoutRules,
  agentRules,
  agentWhyClone,
  componentMarkdown,
} from './agent/reference'
import { IconCheck, IconCopy, IconDownload, IconExternal, IconSearch } from './icons'
import { ImportLine, ViewHeader } from './ui'

const groupOrder = ['Actions', 'Navigation', 'Form', 'Surfaces', 'Motion'] as const

const totalProps = agentCatalog.reduce((count, component) => count + component.props.length, 0)

function copyText(text: string, done: () => void) {
  const finish = () => done()
  const fallback = () => {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    area.remove()
  }

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(finish).catch(() => {
      fallback()
      finish()
    })
  } else {
    fallback()
    finish()
  }
}

function downloadText(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

function ActionButton({
  children,
  icon,
  onClick,
  tone = 'quiet',
}: {
  children: string
  icon: ReactNode
  onClick: () => void
  tone?: 'quiet' | 'solid'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-9 items-center gap-1.5 rounded-[9px] border px-3 text-[12.5px] font-medium transition-colors ${
        tone === 'solid'
          ? 'border-transparent bg-white text-[#06080d] hover:bg-white/90'
          : 'border-white/[0.09] bg-white/[0.025] text-white/65 hover:border-white/[0.16] hover:bg-white/[0.05] hover:text-white'
      }`}
    >
      {icon}
      {children}
    </button>
  )
}

function CodeBlock({
  code,
  lang,
  copied,
  onCopy,
}: {
  code: string
  lang: string
  copied: boolean
  onCopy: () => void
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#06080d]">
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-3.5 py-2">
        <span className="text-[12px] text-white/40">{lang}</span>
        <button
          type="button"
          onClick={onCopy}
          className="ml-auto inline-flex h-7 items-center gap-1.5 rounded-[7px] border border-white/[0.08] px-2.5 text-[11.5px] font-medium text-white/60 transition-colors hover:border-white/[0.16] hover:text-white"
        >
          {copied ? (
            <IconCheck className="size-3.5 text-emerald-300" />
          ) : (
            <IconCopy className="size-3.5" />
          )}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="max-h-[340px] overflow-auto p-4 font-mono text-[13px] leading-[1.75] text-white/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function PropTable({ component }: { component: AgentComponent }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.07]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.07] bg-white/[0.02]">
              {['Prop', 'Type', 'Default', 'Description'].map((label) => (
                <th key={label} className="px-3.5 py-2.5 text-[12px] font-medium text-white/45">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {component.props.map((prop) => (
              <tr key={prop.name} className="border-b border-white/[0.05] last:border-b-0">
                <td className="px-3.5 py-3 align-top">
                  <code className="font-mono text-[12px] text-sky-100/85">{prop.name}</code>
                </td>
                <td className="max-w-[250px] px-3.5 py-3 align-top">
                  <code className="font-mono text-[11.5px] break-words text-violet-200/75">
                    {prop.type}
                  </code>
                </td>
                <td className="max-w-[190px] px-3.5 py-3 align-top">
                  <code className="font-mono text-[11.5px] break-words text-emerald-200/70">
                    {prop.default}
                  </code>
                </td>
                <td className="px-3.5 py-3 align-top text-[12.5px] leading-relaxed text-white/60">
                  {prop.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Agents({ onOpenDemo }: { onOpenDemo: (id: string) => void }) {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('button')
  const [mode, setMode] = useState<'reference' | 'markdown'>('reference')
  const [copied, setCopied] = useState('')

  const selected = agentCatalog.find((component) => component.id === selectedId) ?? agentCatalog[0]
  const selectedMarkdown = useMemo(() => componentMarkdown(selected), [selected])
  const catalogJson = useMemo(() => JSON.stringify(agentCatalog, null, 2), [])

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = term
      ? agentCatalog.filter((component) =>
          [
            component.name,
            component.verb,
            component.group,
            component.summary,
            ...component.props.map((prop) => prop.name),
          ]
            .join(' ')
            .toLowerCase()
            .includes(term),
        )
      : agentCatalog
    return groupOrder
      .map((group) => ({
        name: group,
        components: matches.filter((component) => component.group === group),
      }))
      .filter((group) => group.components.length > 0)
  }, [query])

  const mark = (key: string) => {
    setCopied(key)
    window.setTimeout(() => setCopied((current) => (current === key ? '' : current)), 1400)
  }

  const copy = (text: string, key: string) => copyText(text, () => mark(key))

  return (
    <div id="agent-reference" data-agent-reference="liquid-glass" className="pb-24">
      <ViewHeader
        title="Agent reference"
        description={`Context for coding agents: when to use each component, the import, all ${totalProps} props and the rules for customising it, including when to clone the kit. JSON and Markdown are embedded in this page.`}
        actions={
          <div className="flex flex-wrap gap-2">
            <ActionButton
              tone="solid"
              icon={
                copied === 'all' ? (
                  <IconCheck className="size-3.5" />
                ) : (
                  <IconCopy className="size-3.5" />
                )
              }
              onClick={() => copy(agentGuideMarkdown, 'all')}
            >
              {copied === 'all' ? 'Copied' : 'Copy all context'}
            </ActionButton>
            <ActionButton
              icon={<IconDownload className="size-3.5" />}
              onClick={() => downloadText('liquid-glass-agent-reference.md', agentGuideMarkdown, 'text/markdown')}
            >
              Markdown
            </ActionButton>
            <ActionButton
              icon={<IconDownload className="size-3.5" />}
              onClick={() => downloadText('liquid-glass-agent-catalog.json', catalogJson, 'application/json')}
            >
              JSON
            </ActionButton>
          </div>
        }
      />

      <section aria-label="Rules for an agent">
        <ol className="hidden gap-x-8 gap-y-5 sm:grid sm:grid-cols-2 xl:grid-cols-4">
          {agentRules.map((rule, index) => (
            <li key={rule.title} className="flex gap-3">
              <span className="pt-px text-[13px] font-semibold text-sky-300/80 tabular-nums">
                {index + 1}
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-white/90">{rule.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/55">{rule.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <details className="rounded-xl border border-white/[0.1] p-3.5 sm:hidden">
          <summary className="cursor-pointer text-[12px] font-medium text-white/80">
            Read the four rules
          </summary>
          <ol className="mt-2.5 space-y-2.5">
            {agentRules.map((rule) => (
              <li key={rule.title} className="text-[12px] leading-relaxed text-white/70">
                <strong className="font-medium text-white/90">{rule.title}.</strong> {rule.body}
              </li>
            ))}
          </ol>
        </details>
      </section>

      <div className="mt-5 lg:hidden">
        <label className="block">
          <span className="text-[12px] font-semibold text-white/55">
            Component
          </span>
          <select
            value={selected.id}
            onChange={(event) => {
              setSelectedId(event.target.value)
              setMode('reference')
            }}
            className="mt-1.5 h-10 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] px-3 text-[13px] text-white/85 outline-none focus:border-sky-300/40"
          >
            {groupOrder.map((group) => (
              <optgroup key={group} label={group}>
                {agentCatalog
                  .filter((component) => component.group === group)
                  .map((component) => (
                    <option key={component.id} value={component.id}>
                      {component.name} · {component.verb}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 flex max-h-[calc(100dvh-6rem)] flex-col">
            <label className="relative block">
              <span className="sr-only">Search components</span>
              <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-white/30" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search components"
                className="h-9 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] pr-3 pl-8 text-[13px] text-white/85 outline-none transition-colors placeholder:text-white/35 focus:border-sky-300/40 focus:bg-white/[0.05]"
              />
            </label>

            <div className="side-scroll mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-0.5 pb-2">
              {visible.map((group) => (
                <div key={group.name} className="mb-5 last:mb-0">
                  <p className="mb-1 px-2.5 text-[12px] font-semibold text-white/40">
                    {group.name}
                  </p>
                  <div className="flex flex-col">
                    {group.components.map((component) => {
                      const active = component.id === selected.id
                      return (
                        <button
                          key={component.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedId(component.id)
                            setMode('reference')
                          }}
                          className={`flex h-8 w-full items-center gap-2 rounded-[8px] px-2.5 text-left text-[13.5px] transition-colors ${
                            active
                              ? 'bg-sky-300/[0.1] font-medium text-sky-100'
                              : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span className="min-w-0 flex-1 truncate">{component.name}</span>
                          <span className="shrink-0 text-[11.5px] text-white/30">
                            {component.verb}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              {visible.length === 0 && (
                <p className="px-2 py-6 text-[12.5px] text-white/40">No components found.</p>
              )}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="border-b border-white/[0.07] pb-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-[26px] leading-tight font-semibold tracking-[-0.025em] text-white">
                  {selected.name}
                  <span className="text-[14px] font-normal tracking-normal text-white/40">
                    {selected.verb}
                  </span>
                  <span className="text-[13px] font-normal tracking-normal text-white/30">
                    {selected.group}
                  </span>
                </h2>
                <p className="mt-3 max-w-[60ch] text-[14.5px] leading-relaxed text-white/65">
                  {selected.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ActionButton
                  icon={
                    copied === 'component' ? (
                      <IconCheck className="size-3.5 text-emerald-300" />
                    ) : (
                      <IconCopy className="size-3.5" />
                    )
                  }
                  onClick={() => copy(selectedMarkdown, 'component')}
                >
                  {copied === 'component' ? 'Copied' : 'Copy context'}
                </ActionButton>
                <ActionButton
                  icon={<IconExternal className="size-3.5" />}
                  onClick={() => onOpenDemo(selected.id)}
                >
                  Open demo
                </ActionButton>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ImportLine name={selected.name} from={selected.importFrom} />
              <span className="text-[12.5px] text-white/40">
                Registry item{' '}
                <code className="font-mono text-[12px] text-white/60">{selected.item}</code>
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 rounded-[9px] border border-white/[0.07] bg-white/[0.02] p-1">
                {(['reference', 'markdown'] as const).map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    aria-pressed={mode === entry}
                    onClick={() => setMode(entry)}
                    className={`h-7 rounded-[6px] px-3 text-[12.5px] font-medium capitalize transition-colors ${
                      mode === entry ? 'bg-white/[0.08] text-white' : 'text-white/45 hover:text-white'
                    }`}
                  >
                    {entry}
                  </button>
                ))}
              </div>
              <span className="text-[12px] text-white/35">{selected.props.length} props</span>
            </div>
          </header>

          {mode === 'markdown' ? (
            <div className="pt-5">
              <CodeBlock
                code={selectedMarkdown}
                lang="markdown"
                copied={copied === 'markdown'}
                onCopy={() => copy(selectedMarkdown, 'markdown')}
              />
            </div>
          ) : (
            <div className="space-y-7 pt-5">
              <section>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-[13px] font-semibold text-white/55">Usage</h3>
                  <span className="text-[12px] text-white/30">exact source</span>
                </div>
                <CodeBlock
                  code={selected.usage}
                  lang="tsx"
                  copied={copied === 'usage'}
                  onCopy={() => copy(selected.usage, 'usage')}
                />
              </section>

              <div className="grid gap-6 md:grid-cols-2">
                <section>
                  <h3 className="text-[12.5px] font-semibold text-emerald-200/80">
                    Use it for
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {selected.useFor.map((item) => (
                      <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-white/65">
                        <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-emerald-300/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="text-[12.5px] font-semibold text-rose-200/80">Not for</h3>
                  <ul className="mt-2 space-y-1.5">
                    {selected.notFor.map((item) => (
                      <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-white/65">
                        <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-rose-300/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section>
                <h3 className="mb-2.5 text-[13px] font-semibold text-white/55">
                  Props and defaults
                </h3>
                <PropTable component={selected} />
              </section>

              <section>
                <h3 className="text-[13px] font-semibold text-white/55">Customize</h3>
                <ul className="mt-2.5 grid gap-2 md:grid-cols-2">
                  {agentCustomization.map((item) => (
                    <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed text-white/60">
                      <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-sky-300/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {selected.accessibility.length > 0 && (
                <section>
                  <h3 className="mb-2.5 text-[13px] font-semibold text-white/55">
                    Accessibility
                  </h3>
                  <ul className="space-y-2">
                    {selected.accessibility.map((item) => (
                      <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed text-white/60">
                        <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-white/30" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4">
                <code className="min-w-0 truncate font-mono text-[11.5px] text-white/45">
                  {selected.install}
                </code>
                <button
                  type="button"
                  onClick={() => copy(selected.install, 'install')}
                  className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[11.5px] font-medium text-white/60 transition-colors hover:border-white/[0.16] hover:text-white"
                >
                  {copied === 'install' ? (
                    <IconCheck className="size-3.5 text-emerald-300" />
                  ) : (
                    <IconCopy className="size-3.5" />
                  )}
                  {copied === 'install' ? 'Copied' : 'Copy install'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 grid items-start gap-8 border-t border-white/[0.07] pt-6 lg:grid-cols-3">
        <section>
          <h2 className="text-[13.5px] font-semibold text-white/80">Why clone before editing</h2>
          <div className="mt-3 space-y-3">
            {agentWhyClone.map((rule) => (
              <div key={rule.title}>
                <p className="text-[12.5px] font-medium text-white/75">{rule.title}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-white/50">{rule.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[13.5px] font-semibold text-white/80">Screen layout</h2>
          <ul className="mt-3 space-y-2">
            {agentLayoutRules.map((rule) => (
              <li key={rule} className="flex gap-2 text-[12.5px] leading-relaxed text-white/55">
                <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-sky-300/60" />
                {rule}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[13.5px] font-semibold text-white/80">Pick what opens</h2>
          <dl className="mt-3 divide-y divide-white/[0.05]">
            {agentDecisionRules.map(([need, use]) => (
              <div key={need} className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0">
                <dt className="text-[12.5px] leading-relaxed text-white/55">{need}</dt>
                <dd className="shrink-0 font-mono text-[11px] text-sky-100/80">{use}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  )
}
