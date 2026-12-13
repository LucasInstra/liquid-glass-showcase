import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { IconAgent, IconCode, IconGrid, IconHome, IconLab, IconSearch } from './icons'

export type PaletteEntry = {
  id: string
  label: string
  kind: 'view' | 'component'
  group: string
  index?: string
  keywords?: string
  hint?: string
}

const viewGlyphs: Record<string, ReactNode> = {
  home: <IconHome className="size-3.5" />,
  showcase: <IconGrid className="size-3.5" />,
  code: <IconCode className="size-3.5" />,
  agents: <IconAgent className="size-3.5" />,
  lab: <IconLab className="size-3.5" />,
}

export function CommandPalette({
  open,
  entries,
  onClose,
  onSelect,
}: {
  open: boolean
  entries: PaletteEntry[]
  onClose: () => void
  onSelect: (entry: PaletteEntry) => void
}) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const sections = useMemo(() => {
    const term = query.trim().toLowerCase()
    const filtered = term
      ? entries.filter((entry) =>
          `${entry.label} ${entry.group} ${entry.keywords ?? ''}`.toLowerCase().includes(term),
        )
      : entries
    const map = new Map<string, PaletteEntry[]>()
    for (const entry of filtered) {
      const list = map.get(entry.group) ?? []
      list.push(entry)
      map.set(entry.group, list)
    }
    return [...map.entries()].map(([title, items]) => ({ title, items }))
  }, [entries, query])

  const flat = useMemo(() => sections.flatMap((section) => section.items), [sections])
  const cursor = flat.length === 0 ? 0 : Math.min(active, flat.length - 1)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const node = listRef.current?.querySelector<HTMLElement>('[data-active="true"]')
    node?.scrollIntoView({ block: 'nearest' })
  }, [open, cursor])

  if (!open) return null

  const choose = (entry: PaletteEntry | undefined) => {
    if (!entry) return
    onSelect(entry)
  }

  const move = (step: number) => {
    if (flat.length === 0) return
    setActive((value) => (value + step + flat.length) % flat.length)
  }

  let position = -1

  return (
    <div className="fixed inset-0 z-[120] px-3 pt-[12vh] pb-8 sm:pt-[16vh]">
      <div
        aria-hidden
        onClick={onClose}
        className="palette-fade fixed inset-0 bg-[#000000]/72 backdrop-blur-[7px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the reference"
        className="palette-panel relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[16px] border border-white/[0.12] bg-[#111111]/[0.97] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.07)]"
      >
        <div className="flex h-14 items-center gap-3 border-b border-white/[0.08] px-4">
          <IconSearch className="size-4 shrink-0 text-white/45" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                move(1)
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                move(-1)
              } else if (event.key === 'Enter') {
                event.preventDefault()
                choose(flat[cursor])
              } else if (event.key === 'Tab') {
                event.preventDefault()
              }
            }}
            placeholder="Search components or views"
            aria-label="Search components or views"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded
            aria-controls="palette-results"
            aria-activedescendant={flat[cursor] ? `palette-entry-${flat[cursor].id}` : undefined}
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-white/32"
          />
          <kbd className="rounded-[5px] border border-white/10 bg-white/[0.04] px-1.5 py-1 font-mono text-[9.5px] tracking-wider text-white/40">
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          id="palette-results"
          role="listbox"
          aria-label="Results"
          className="max-h-[min(50vh,400px)] overflow-y-auto p-1.5"
        >
          {sections.map((section) => (
            <div key={section.title} className="mb-1 last:mb-0">
              <p className="px-2.5 pt-2.5 pb-1.5 text-[12px] font-semibold text-white/40">
                {section.title}
              </p>
              {section.items.map((entry) => {
                position += 1
                const itemPosition = position
                const isActive = itemPosition === cursor
                return (
                  <button
                    key={`${entry.kind}-${entry.id}`}
                    id={`palette-entry-${entry.id}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-active={isActive}
                    tabIndex={-1}
                    onMouseEnter={() => setActive(itemPosition)}
                    onClick={() => choose(entry)}
                    className={`flex h-10 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors duration-100 ${
                      isActive ? 'bg-white/[0.07]' : 'hover:bg-white/[0.035]'
                    }`}
                  >
                    {entry.kind === 'component' && <span aria-hidden className="size-6 shrink-0" />}
                    {entry.kind === 'view' && (
                      <span
                        className={`grid size-6 shrink-0 place-items-center transition-colors ${
                          isActive ? 'text-blue-300' : 'text-white/40'
                        }`}
                      >
                        {viewGlyphs[entry.id]}
                      </span>
                    )}
                    <span
                      className={`min-w-0 truncate text-[14px] ${
                        isActive ? 'font-medium text-white' : 'text-white/70'
                      }`}
                    >
                      {entry.label}
                    </span>
                    {isActive ? (
                      <span aria-hidden className="ml-auto shrink-0 text-[12px] text-white/35">
                        Enter
                      </span>
                    ) : entry.hint ? (
                      <span aria-hidden className="ml-auto shrink-0 text-[11.5px] text-white/30">
                        {entry.hint}
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          ))}

          {flat.length === 0 && (
            <div className="flex flex-col items-center gap-1.5 px-4 py-10 text-center">
              <p className="text-[13px] font-medium text-white/70">No matches</p>
              <p className="text-[11.5px] text-white/35">Try a component name, or “Lab”.</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-2.5 text-[12px] font-semibold text-white/25">
          <span>
            {flat.length} {flat.length === 1 ? 'result' : 'results'}
          </span>
          <span className="hidden items-center gap-3 sm:flex">
            <span>↑↓ move</span>
            <span>↵ open</span>
            <span>esc close</span>
          </span>
        </div>
      </div>
    </div>
  )
}
