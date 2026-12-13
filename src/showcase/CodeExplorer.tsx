import { useEffect, useMemo, useRef, useState } from 'react'
import { Highlight, type PrismTheme } from 'prism-react-renderer'

import { copyText } from './clipboard'
import { codeGuides, type CodeGuide, type CodeGuideKind } from './codeGuides'
import { componentIdByFile } from './componentFiles'
import { IconAgent, IconCheck, IconClose, IconCopy, IconExternal, IconSearch } from './icons'
import { ViewHeader } from './ui'

const rawSources = import.meta.glob('/src/components/liquid-glass/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

type SourceFile = {
  path: string
  rel: string
  name: string
  group: string
  code: string
  guide?: CodeGuide
}

const kindLabels: Record<CodeGuideKind, string> = {
  overview: 'Overview',
  component: 'Component',
  control: 'Control',
  primitive: 'Primitive',
  engine: 'Engine',
  vendor: 'Vendor',
}

const groupOrder = ['Overview', 'Components', 'Controls', 'Engine'] as const

const engineFiles = new Set([
  'engine.ts',
  'dom-snapshot.ts',
  'glass-gather.ts',
  'glass-layer.tsx',
  'glass-popup.tsx',
  'glass-sweep.ts',
  'glass-wave-model.ts',
  'glass-wave-renderer.ts',
])

function groupOf(rel: string) {
  if (rel === 'index.ts') return 'Overview'
  if (rel.startsWith('controls/glass/')) return 'Engine'
  if (rel.startsWith('controls/')) return 'Controls'
  if (engineFiles.has(rel)) return 'Engine'
  return 'Components'
}

const files: SourceFile[] = Object.entries(rawSources)
  .map(([path, code]) => {
    const rel = path.replace('/src/components/liquid-glass/', '')
    return {
      path,
      rel,
      name: rel.split('/').pop() ?? rel,
      group: groupOf(rel),
      code,
      guide: codeGuides[rel],
    }
  })
  .sort((a, b) => a.rel.localeCompare(b.rel))

const groups = groupOrder
  .map((name) => ({ name, files: files.filter((file) => file.group === name) }))
  .filter((group) => group.files.length > 0)

const totalLines = files.reduce((count, entry) => count + entry.code.split('\n').length, 0)

const theme: PrismTheme = {
  plain: { color: '#dbe4ff', backgroundColor: 'transparent' },
  styles: [
    { types: ['comment'], style: { color: '#8494b5', fontStyle: 'italic' } },
    { types: ['keyword', 'boolean', 'operator'], style: { color: '#c4b5fd' } },
    { types: ['string', 'char', 'attr-value', 'template-string'], style: { color: '#7dd3fc' } },
    { types: ['function', 'class-name', 'maybe-class-name'], style: { color: '#93c5fd' } },
    { types: ['number', 'unit'], style: { color: '#fbbf24' } },
    { types: ['tag', 'selector', 'builtin'], style: { color: '#f9a8d4' } },
    { types: ['attr-name', 'property'], style: { color: '#a7f3d0' } },
    { types: ['punctuation'], style: { color: '#8391b3' } },
  ],
}

export function CodeExplorer({
  selectedFile,
  onSelectFile,
  onOpenDemo,
  onOpenAgent,
}: {
  selectedFile?: string
  onSelectFile?: (rel: string) => void
  onOpenDemo?: (id: string) => void
  onOpenAgent?: (id: string) => void
} = {}) {
  const [query, setQuery] = useState('')
  const [internalSelected, setInternalSelected] = useState('index.ts')
  const [copied, setCopied] = useState(false)
  const [findQuery, setFindQuery] = useState('')
  const [matchIndex, setMatchIndex] = useState(0)
  const [wrapLines, setWrapLines] = useState(false)
  const codeScrollRef = useRef<HTMLDivElement>(null)

  const selected = selectedFile ?? internalSelected
  const setSelected = (rel: string) => {
    setInternalSelected(rel)
    onSelectFile?.(rel)
  }

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return groups
    return groups
      .map((group) => ({
        ...group,
        files: group.files.filter((file) =>
          [file.rel, file.guide?.what ?? '', file.guide?.use ?? ''].join(' ').toLowerCase().includes(term),
        ),
      }))
      .filter((group) => group.files.length > 0)
  }, [query])

  const file = files.find((entry) => entry.rel === selected) ?? files[0]
  const language = file.rel.endsWith('.tsx') ? 'tsx' : file.rel.endsWith('.ts') ? 'ts' : 'markup'
  const lines = file.code.split('\n').length
  const size = (file.code.length / 1024).toFixed(1)
  const guide = file.guide
  const kind = guide?.kind ?? 'engine'
  const componentId = componentIdByFile[file.rel]

  const matchingLines = useMemo(() => {
    const term = findQuery.trim().toLowerCase()
    if (!term) return []
    const hits: number[] = []
    const sourceLines = file.code.split('\n')
    for (let i = 0; i < sourceLines.length; i++) {
      if (sourceLines[i].toLowerCase().includes(term)) hits.push(i)
    }
    return hits
  }, [file.code, findQuery])

  const matchingLineSet = useMemo(() => new Set(matchingLines), [matchingLines])
  const activeMatchLine =
    matchingLines.length > 0 ? matchingLines[matchIndex % matchingLines.length] : -1

  useEffect(() => {
    setFindQuery('')
    setMatchIndex(0)
  }, [file.rel])

  useEffect(() => {
    setMatchIndex(0)
  }, [findQuery])

  useEffect(() => {
    if (activeMatchLine < 0) return
    const node = codeScrollRef.current?.querySelector<HTMLElement>(
      `[data-line-index="${activeMatchLine}"]`,
    )
    node?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [activeMatchLine, matchIndex])

  const stepMatch = (delta: number) => {
    if (matchingLines.length === 0) return
    setMatchIndex((current) => (current + delta + matchingLines.length) % matchingLines.length)
  }

  const copy = async () => {
    const ok = await copyText(file.code)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="pb-24">
      <ViewHeader
        title="Every file, as it ships"
        description={`${files.length} files, ${totalLines.toLocaleString('en-US')} lines. Pick one or search by name or purpose.`}
      />

      <div className="mb-5 lg:hidden">
        <label className="block">
          <span className="text-[12px] font-semibold text-white/55">File</span>
          <select
            value={file.rel}
            onChange={(event) => setSelected(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] px-3 text-[13px] text-white/85 outline-none focus:border-blue-400/40"
          >
            {groups.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.files.map((entry) => (
                  <option key={entry.rel} value={entry.rel}>
                    {entry.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 flex max-h-[calc(100dvh-6rem)] flex-col">
            <label className="relative block">
              <span className="sr-only">Search files</span>
              <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-white/30" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search files or purpose"
                className="h-9 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] pr-3 pl-8 text-[13px] text-white/90 outline-none transition-colors placeholder:text-white/35 focus:border-blue-400/40 focus:bg-white/[0.05]"
              />
            </label>

            <div className="side-scroll mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-0.5 pb-2">
              {visible.map((group) => (
                <div key={group.name} className="mb-5 last:mb-0">
                  <p className="mb-1 px-2.5 text-[12px] font-semibold text-white/40">
                    {group.name}
                  </p>
                  <div className="flex flex-col">
                    {group.files.map((entry) => {
                      const active = entry.rel === file.rel
                      return (
                        <button
                          key={entry.rel}
                          type="button"
                          title={entry.guide ? `${entry.guide.what} ${entry.guide.use}` : entry.name}
                          aria-pressed={active}
                          onClick={() => setSelected(entry.rel)}
                          className={`flex h-8 w-full items-center rounded-[8px] px-2.5 text-left text-[13.5px] transition-colors ${
                            active
                              ? 'bg-white/[0.07] font-medium text-white'
                              : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span className="truncate">{entry.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              {visible.length === 0 && (
                <p className="px-2 py-6 text-[12.5px] text-white/40">No files found.</p>
              )}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold text-white">{file.name}</p>
              <p className="mt-1 truncate font-mono text-[12px] text-white/40">
                src/components/liquid-glass/{file.rel}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden pr-1 text-[12.5px] text-white/40 sm:inline">
                {lines.toLocaleString('en-US')} lines · {size} kB
              </span>
              {componentId && onOpenDemo && (
                <button
                  type="button"
                  onClick={() => onOpenDemo(componentId)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/60 transition-colors hover:border-white/[0.16] hover:text-white"
                >
                  <IconExternal className="size-3.5" />
                  Open demo
                </button>
              )}
              {componentId && onOpenAgent && (
                <button
                  type="button"
                  onClick={() => onOpenAgent(componentId)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/60 transition-colors hover:border-white/[0.16] hover:text-white"
                >
                  <IconAgent className="size-3.5" />
                  Docs
                </button>
              )}
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/[0.08] px-2.5 text-[12px] font-medium text-white/60 transition-colors hover:border-white/[0.16] hover:text-white"
              >
                {copied ? (
                  <IconCheck className="size-3.5 text-emerald-300" />
                ) : (
                  <IconCopy className="size-3.5" />
                )}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {guide && (
            <div className="border-b border-white/[0.07] py-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[12.5px] font-medium text-blue-300/80">
                  {kindLabels[kind]}
                </span>
                <span className="truncate font-mono text-[11.5px] text-white/30">
                  src/components/liquid-glass/{file.rel}
                </span>
              </div>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-[12.5px] font-semibold text-white/50">What it is</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-white/70">{guide.what}</p>
                </div>
                <div>
                  <p className="text-[12.5px] font-semibold text-white/50">
                    What it&apos;s for
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-white/70">{guide.use}</p>
                </div>
              </div>
              {guide.note && (
                <p className="mt-3 border-l-2 border-amber-300/35 pl-3 text-[12.5px] leading-relaxed text-amber-100/70">
                  {guide.note}
                </p>
              )}
            </div>
          )}

          <div
            key={file.rel}
            className="code-enter mt-4 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0b0b0b]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.015] px-3 py-2">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="relative min-w-0 flex-1 sm:max-w-xs">
                  <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-white/30" />
                  <input
                    value={findQuery}
                    onChange={(event) => setFindQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        stepMatch(event.shiftKey ? -1 : 1)
                      }
                    }}
                    placeholder="Find in file"
                    aria-label="Find in file"
                    className="h-7 w-full rounded-[7px] border border-white/[0.08] bg-white/[0.03] pr-7 pl-8 text-[12px] text-white/85 outline-none placeholder:text-white/35 focus:border-blue-400/40"
                  />
                  {findQuery && (
                    <button
                      type="button"
                      onClick={() => setFindQuery('')}
                      aria-label="Clear search in file"
                      className="absolute top-1/2 right-1 grid size-5 -translate-y-1/2 place-items-center rounded text-white/40 hover:text-white"
                    >
                      <IconClose className="size-3" />
                    </button>
                  )}
                </div>
                {findQuery.trim() && (
                  <div className="flex items-center gap-1 text-[11.5px] tabular-nums text-white/45">
                    <span>
                      {matchingLines.length === 0
                        ? '0 matches'
                        : `${(matchIndex % matchingLines.length) + 1} / ${matchingLines.length}`}
                    </span>
                    <button
                      type="button"
                      disabled={matchingLines.length === 0}
                      onClick={() => stepMatch(-1)}
                      aria-label="Previous match"
                      className="h-6 rounded border border-white/[0.08] px-1.5 text-white/60 transition-colors hover:border-white/[0.16] hover:text-white disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={matchingLines.length === 0}
                      onClick={() => stepMatch(1)}
                      aria-label="Next match"
                      className="h-6 rounded border border-white/[0.08] px-1.5 text-white/60 transition-colors hover:border-white/[0.16] hover:text-white disabled:opacity-30"
                    >
                      ↓
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-pressed={wrapLines}
                onClick={() => setWrapLines((wrap) => !wrap)}
                className={`h-7 rounded-[7px] border px-2.5 text-[11.5px] font-medium transition-colors ${
                  wrapLines
                    ? 'border-white/[0.2] bg-white/[0.08] text-white'
                    : 'border-white/[0.08] text-white/50 hover:border-white/[0.16] hover:text-white'
                }`}
              >
                Wrap
              </button>
            </div>

            <div ref={codeScrollRef} className="max-h-[calc(100dvh-21rem)] min-h-[420px] overflow-auto">
              <Highlight theme={theme} code={file.code} language={language}>
                {({ tokens, getLineProps, getTokenProps }) => (
                  <pre
                    className={`${wrapLines ? 'w-full' : 'w-max min-w-full'} py-4 font-mono text-[13px] leading-[1.7]`}
                  >
                    {tokens.map((line, index) => {
                      const isMatch = matchingLineSet.has(index)
                      const isActiveMatch = index === activeMatchLine
                      return (
                        <div
                          key={index}
                          data-line-index={index}
                          {...getLineProps({ line })}
                          className={`group flex min-w-full pr-6 ${
                            isActiveMatch
                              ? 'bg-blue-400/[0.18]'
                              : isMatch
                                ? 'bg-blue-400/[0.08]'
                                : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <span className="w-12 shrink-0 pr-4 text-right text-white/35 tabular-nums select-none">
                            {index + 1}
                          </span>
                          <span className={wrapLines ? 'min-w-0 flex-1 whitespace-pre-wrap break-all' : 'whitespace-pre'}>
                            {line.map((token, tokenIndex) => (
                              <span key={tokenIndex} {...getTokenProps({ token })} />
                            ))}
                          </span>
                        </div>
                      )
                    })}
                  </pre>
                )}
              </Highlight>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
