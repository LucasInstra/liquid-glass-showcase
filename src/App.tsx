import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'

import { GlassTabs } from '@/components/liquid-glass'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { AccordionSection } from './showcase/components/accordion'
import { ActionButtonSection } from './showcase/components/action-button'
import { BadgeSection } from './showcase/components/badge'
import { ButtonSection } from './showcase/components/button'
import { CardSection } from './showcase/components/card'
import { ButtonGroupSection } from './showcase/components/button-group'
import { CheckboxSection } from './showcase/components/checkbox'
import { DateReelSection } from './showcase/components/date-reel'
import { DialogSection } from './showcase/components/dialog'
import { DropdownSection } from './showcase/components/dropdown'
import { InputSection } from './showcase/components/input'
import { LensSection } from './showcase/components/lens'
import { MenuSection } from './showcase/components/menu'
import { PopoverSection } from './showcase/components/popover'
import { SearchSection } from './showcase/components/search'
import { SelectSection } from './showcase/components/select'
import { SlideSection } from './showcase/components/slide'
import { SliderSection } from './showcase/components/slider'
import { SweepSection } from './showcase/components/sweep'
import { SwitchSection } from './showcase/components/switch'
import { TabsSection } from './showcase/components/tabs'
import { ToasterSection } from './showcase/components/toaster'
import { Agents } from './showcase/Agents'
import { CodeExplorer } from './showcase/CodeExplorer'
import { CommandPalette, type PaletteEntry } from './showcase/CommandPalette'
import { Home } from './showcase/Home'
import { Lab } from './showcase/Lab'
import { componentFileById } from './showcase/componentFiles'
import { Category, ChromeButton, ShowcaseNavContext } from './showcase/ui'
import {
  IconAgent,
  IconArrowUp,
  IconClose,
  IconCode,
  IconGrid,
  IconHome,
  IconLab,
  IconSearch,
} from './showcase/icons'
import { agentCatalog } from './showcase/agent/catalog'
import { agentGuideMarkdown } from './showcase/agent/reference'
import { codeGuides } from './showcase/codeGuides'

const groups = [
  {
    key: 'actions',
    title: 'Actions',
    description: 'Buttons, confirms and grouped choices.',
    links: [
      ['button', 'GlassButton'],
      ['action-button', 'GlassActionButton'],
      ['slide', 'GlassSlideToConfirm'],
      ['button-group', 'GlassButtonGroup'],
    ],
  },
  {
    key: 'navigation',
    title: 'Navigation',
    description: 'Tabs, selects, menus and search surfaces.',
    links: [
      ['tabs', 'GlassTabs'],
      ['select', 'GlassSelect'],
      ['dropdown', 'GlassDropdownMenu'],
      ['popover', 'GlassPopover'],
      ['menu', 'GlassMenu'],
      ['search', 'GlassSearch'],
    ],
  },
  {
    key: 'form',
    title: 'Form',
    description: 'Inputs, sliders and toggles for one value.',
    links: [
      ['input', 'GlassInput'],
      ['slider', 'RangeSlider'],
      ['switch', 'Switch'],
      ['checkbox', 'Checkbox'],
      ['date-reel', 'GlassDateReel'],
    ],
  },
  {
    key: 'surfaces',
    title: 'Surfaces',
    description: 'Cards, badges, dialogs and disclosures.',
    links: [
      ['card', 'GlassCard'],
      ['badge', 'GlassBadge'],
      ['dialog', 'GlassDialog'],
      ['accordion', 'GlassAccordion'],
      ['toaster', 'GlassToaster'],
    ],
  },
  {
    key: 'motion',
    title: 'Motion',
    description: 'An optical lens and a page-wide sweep.',
    links: [
      ['lens', 'GlassLens'],
      ['sweep', 'sweepPage'],
    ],
  },
] as const

const totalComponents = groups.reduce((count, group) => count + group.links.length, 0)

const flatIndex = new Map<string, string>()
let sequence = 0
for (const group of groups) {
  for (const [id] of group.links) {
    sequence += 1
    flatIndex.set(id, String(sequence).padStart(2, '0'))
  }
}

const views = [
  { id: 'home', label: 'Home', Icon: IconHome },
  { id: 'showcase', label: 'Showcase', Icon: IconGrid },
  { id: 'code', label: 'Code', Icon: IconCode },
  { id: 'agents', label: 'Agents', Icon: IconAgent },
  { id: 'lab', label: 'Lab', Icon: IconLab },
] as const

type View = (typeof views)[number]['id']

const agentById = new Map(agentCatalog.map((entry) => [entry.id, entry]))

const paletteAliases: Record<string, string> = {
  dialog: 'modal alert confirm',
  toaster: 'toast notification snackbar',
  switch: 'toggle boolean',
  slider: 'range volume',
  'date-reel': 'picker calendar time',
  select: 'dropdown option',
  dropdown: 'menu actions',
  popover: 'tooltip panel',
  search: 'command find',
  input: 'text field form',
}

function parseHash(rawHash: string): {
  view: View
  codeFile?: string
  agentId?: string
  demoId?: string
} {
  const hash = rawHash.replace(/^#/, '')
  if (!hash || hash === 'home') return { view: 'home' }
  if (hash === 'showcase') return { view: 'showcase' }
  if (hash === 'lab' || hash.startsWith('lab?')) return { view: 'lab' }
  if (hash === 'code') return { view: 'code' }
  if (hash.startsWith('code/')) {
    return { view: 'code', codeFile: decodeURIComponent(hash.slice(5)) }
  }
  if (hash === 'agents') return { view: 'agents' }
  if (hash.startsWith('agents/')) {
    return { view: 'agents', agentId: decodeURIComponent(hash.slice(7)) }
  }
  return { view: 'showcase', demoId: hash }
}

export default function App() {
  const initialRoute = useMemo(() => parseHash(window.location.hash), [])
  const [view, setView] = useState<View>(initialRoute.view)
  const [direction, setDirection] = useState<'up' | 'down'>('up')
  const [activeId, setActiveId] = useState(
    initialRoute.demoId && flatIndex.has(initialRoute.demoId) ? initialRoute.demoId : 'button',
  )
  const [pendingDemo, setPendingDemo] = useState<string | null>(initialRoute.demoId ?? null)
  const [codeFile, setCodeFile] = useState<string>(initialRoute.codeFile ?? 'index.ts')
  const [agentId, setAgentId] = useState<string>(initialRoute.agentId ?? 'button')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [componentQuery, setComponentQuery] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const scrollFrame = useRef(0)
  const scrollLock = useRef(false)
  const activeGroup = groups.find((group) => group.links.some(([id]) => id === activeId)) ?? groups[0]
  const filteredGroups = useMemo(() => {
    const term = componentQuery.trim().toLowerCase()
    if (!term) return groups
    return groups
      .map((group) => ({
        ...group,
        links: group.links.filter(([, name]) => name.toLowerCase().includes(term)),
      }))
      .filter((group) => group.links.length > 0)
  }, [componentQuery])

  const paletteEntries = useMemo<PaletteEntry[]>(
    () => [
      ...views.map((entry) => ({
        id: entry.id,
        label: entry.label,
        kind: 'view' as const,
        group: 'Views',
      })),
      ...groups.flatMap((group) =>
        group.links.map(([id, name]) => {
          const agent = agentById.get(id)
          return {
            id,
            label: name,
            kind: 'component' as const,
            group: group.title,
            index: flatIndex.get(id),
            hint: agent?.verb,
            keywords: [agent?.verb, agent?.summary, paletteAliases[id]].filter(Boolean).join(' '),
          }
        }),
      ),
    ],
    [],
  )

  const stopScroll = () => {
    if (scrollFrame.current) cancelAnimationFrame(scrollFrame.current)
    scrollFrame.current = 0
    scrollLock.current = false
    document.documentElement.classList.remove('lg-layout-all')
  }

  const unlockLayout = () => {
    document.documentElement.classList.add('lg-layout-all')
    void document.body.offsetHeight
  }

  const lockLayout = () => {
    document.documentElement.classList.remove('lg-layout-all')
  }

  const scrollToId = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return

    unlockLayout()
    const end = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76)
    const start = window.scrollY
    const distance = Math.abs(end - start)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || distance < 4) {
      window.scrollTo(0, end)
      window.history.replaceState(null, '', `#${id}`)
      lockLayout()
      return
    }

    scrollLock.current = true
    const duration = Math.min(900, Math.max(360, distance * 0.22))
    const startedAt = performance.now()
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    const frame = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      window.scrollTo(0, start + (end - start) * ease(progress))

      if (progress < 1) {
        scrollFrame.current = requestAnimationFrame(frame)
        return
      }

      scrollFrame.current = 0
      scrollLock.current = false
      window.history.replaceState(null, '', `#${id}`)
      lockLayout()
    }

    scrollFrame.current = requestAnimationFrame(frame)
  }

  const show = (next: View, options?: { hash?: string }) => {
    if (next === view && !options?.hash) return
    const from = views.findIndex((entry) => entry.id === view)
    const to = views.findIndex((entry) => entry.id === next)
    setDirection(to > from ? 'up' : 'down')
    stopScroll()
    setView(next)
    if (next === 'home') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    } else if (next === 'showcase') {
      setActiveId('button')
      window.history.replaceState(null, '', options?.hash ?? '#showcase')
    } else {
      const targetHash =
        options?.hash ??
        (next === 'code'
          ? codeFile === 'index.ts'
            ? '#code'
            : `#code/${encodeURIComponent(codeFile)}`
          : next === 'agents'
            ? agentId === 'button'
              ? '#agents'
              : `#agents/${encodeURIComponent(agentId)}`
            : '#lab')
      window.history.replaceState(null, '', targetHash)
    }
    window.scrollTo(0, 0)
  }

  const openCode = (id: string) => {
    const rel = componentFileById[id] ?? 'index.ts'
    setCodeFile(rel)
    show('code', { hash: `#code/${encodeURIComponent(rel)}` })
  }

  const openAgent = (id: string) => {
    setAgentId(id)
    show('agents', { hash: `#agents/${encodeURIComponent(id)}` })
  }

  const selectCodeFile = (rel: string) => {
    setCodeFile(rel)
    window.history.replaceState(
      null,
      '',
      rel === 'index.ts' ? '#code' : `#code/${encodeURIComponent(rel)}`,
    )
  }

  const selectAgentId = (id: string) => {
    setAgentId(id)
    window.history.replaceState(
      null,
      '',
      id === 'button' ? '#agents' : `#agents/${encodeURIComponent(id)}`,
    )
  }

  const goHome = () => {
    stopScroll()
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    if (view !== 'home') {
      show('home')
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  const openDemo = (id: string) => {
    stopScroll()
    setDirection('down')
    setSelectedCategory('all')
    setView('showcase')
    setActiveId(id)
    setPendingDemo(id)
    window.scrollTo(0, 0)
  }

  const choosePaletteEntry = (entry: PaletteEntry) => {
    setPaletteOpen(false)
    if (entry.kind === 'view') show(entry.id as View)
    else openDemo(entry.id)
  }

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)')
    const update = () => setCompact(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash)
      setView(next.view)
      if (next.codeFile) setCodeFile(next.codeFile)
      if (next.agentId) setAgentId(next.agentId)
      if (next.demoId) {
        if (flatIndex.has(next.demoId)) setActiveId(next.demoId)
        setPendingDemo(next.demoId)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (view !== 'showcase' || !pendingDemo) return
    const id = pendingDemo
    const frame = requestAnimationFrame(() => {
      scrollToId(id)
      setPendingDemo(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [view, pendingDemo])

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    event.preventDefault()
    stopScroll()
    if (selectedCategory !== 'all') {
      setSelectedCategory('all')
      setActiveId(id)
      setPendingDemo(id)
      return
    }
    setActiveId(id)
    scrollToId(id)
  }

  useEffect(() => {
    const cancel = () => stopScroll()
    window.addEventListener('wheel', cancel, { passive: true })
    window.addEventListener('touchstart', cancel, { passive: true })
    window.addEventListener('keydown', cancel)

    return () => {
      window.removeEventListener('wheel', cancel)
      window.removeEventListener('touchstart', cancel)
      window.removeEventListener('keydown', cancel)
      stopScroll()
    }
  }, [])

  useEffect(() => {
    if (view !== 'showcase') return
    const ids = groups.flatMap((group) => group.links.map(([id]) => id))
    let frame = 0

    const update = () => {
      frame = 0
      if (scrollLock.current) return
      const marker = window.scrollY + 150
      let current = ids[0]

      for (const id of ids) {
        const target = document.getElementById(id)
        if (target && target.getBoundingClientRect().top + window.scrollY <= marker) current = id
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActiveId(atBottom ? ids[ids.length - 1] : current)

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)))
      setShowBackToTop(window.scrollY > 520)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [view])

  useEffect(() => {
    if (view !== 'showcase') return
    const nav = navRef.current
    const link = nav?.querySelector<HTMLElement>(`[data-nav-id="${activeId}"]`)
    if (!nav || !link) return

    const navBox = nav.getBoundingClientRect()
    const linkBox = link.getBoundingClientRect()
    const pad = 14

    if (linkBox.top < navBox.top + pad) nav.scrollTop += linkBox.top - navBox.top - pad
    else if (linkBox.bottom > navBox.bottom - pad) nav.scrollTop += linkBox.bottom - navBox.bottom + pad
  }, [activeId, view])

  const viewMotion = direction === 'up' ? 'view-up' : 'view-down'

  return (
    <div className="relative min-h-dvh overflow-x-clip">

      <header className="chrome-bar sticky top-0 z-50 border-b border-white/[0.08]">
        <div className="relative mx-auto max-w-[1800px]">
          <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:gap-4 sm:px-5 lg:px-6">
            <button
              type="button"
              onClick={goHome}
              aria-label="Liquid Glass, back to top"
              className="min-w-0 justify-self-start rounded-lg py-1 text-left text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap text-white transition-colors hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:text-[15px]"
            >
              Liquid Glass
            </button>

            <div className="flex min-w-0 justify-center justify-self-center">
              <GlassTabs
                aria-label="Views"
                size={compact ? 'sm' : 'md'}
                value={view}
                onValueChange={(next) => show(next as View)}
                highlightClassName="bg-[#262626]"
                options={views.map((entry) => ({
                  value: entry.id,
                  icon: <entry.Icon />,
                  label: <span className="hidden md:inline">{entry.label}</span>,
                  'aria-label': entry.label,
                }))}
              />
            </div>

            <div className="flex items-center justify-end justify-self-end gap-2">
              <ChromeButton
                onClick={() => setPaletteOpen(true)}
                aria-label="Search components and views"
                aria-haspopup="dialog"
                aria-keyshortcuts="Control+K Meta+K"
                title="Search (Ctrl+K)"
                icon={<IconSearch />}
                className="text-white/70"
              >
                <span className="hidden md:inline">Search</span>
                <kbd className="hidden rounded-[5px] border border-white/[0.14] px-1.5 py-px font-sans text-[11px] text-white/45 md:inline">
                  Ctrl K
                </kbd>
              </ChromeButton>
            </div>
          </div>
        </div>
        {view === 'showcase' && (
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-violet-400 to-emerald-400 transition-[width] duration-75"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        )}
      </header>

      {view === 'home' && (
        <div key="home" className={`${viewMotion} relative z-10`}>
          <Home
            totalComponents={totalComponents}
            categories={groups.map((group) => ({ title: group.title, count: group.links.length }))}
            onOpenShowcase={() => show('showcase')}
            onOpenDemo={openDemo}
            onOpenLab={() => show('lab')}
            onOpenCode={() => show('code')}
            onOpenAgents={() => show('agents')}
          />
        </div>
      )}

      {view === 'showcase' && (
        <div
          key="showcase"
          className={`${viewMotion} relative z-10 mx-auto flex w-full max-w-[1800px] gap-10 px-4 pt-8 sm:px-5 lg:px-6`}
        >
          <aside className="hidden w-[220px] shrink-0 lg:block">
            <div className="sticky top-[80px] flex max-h-[calc(100dvh-96px)] flex-col">
              <label className="relative block">
                <span className="sr-only">Find a component</span>
                <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-white/30" />
                <input
                  value={componentQuery}
                  onChange={(event) => setComponentQuery(event.target.value)}
                  placeholder="Find a component"
                  className="h-9 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] pr-7 pl-8 text-[13px] text-white/90 outline-none transition-colors placeholder:text-white/35 focus:border-blue-400/40 focus:bg-white/[0.05]"
                />
                {componentQuery && (
                  <button
                    type="button"
                    onClick={() => setComponentQuery('')}
                    aria-label="Clear component search"
                    className="absolute top-1/2 right-1.5 grid size-5 -translate-y-1/2 place-items-center rounded-[4px] text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/80"
                  >
                    <IconClose className="size-3" />
                  </button>
                )}
              </label>

              <nav
                ref={navRef}
                aria-label="Components"
                className="side-scroll mt-5 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-0.5 pb-4"
              >
                {filteredGroups.map((group) => (
                  <div key={group.key} className="mb-6 last:mb-0">
                    <p
                      className={`mb-1 px-2.5 text-[12px] font-semibold ${
                        activeGroup.key === group.key ? 'text-white/75' : 'text-white/40'
                      }`}
                    >
                      {group.title}
                    </p>
                    <ul>
                      {group.links.map(([id, name]) => {
                        const active = id === activeId
                        const verb = agentById.get(id)?.verb
                        return (
                          <li key={id}>
                            <a
                              href={`#${id}`}
                              data-nav-id={id}
                              aria-current={active ? 'location' : undefined}
                              onClick={(event) => goToSection(event, id)}
                              className={`relative flex h-8 items-center justify-between gap-2 rounded-[8px] px-2.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-400 ${
                                active
                                  ? 'bg-white/[0.07] font-medium text-white'
                                  : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                              }`}
                            >
                              {active && (
                                <span
                                  aria-hidden
                                  className="absolute top-1.5 bottom-1.5 left-0 w-[2.5px] rounded-full bg-blue-400"
                                />
                              )}
                              <span className="truncate">{name}</span>
                              {verb && (
                                <span className="shrink-0 text-[11px] text-white/25">{verb}</span>
                              )}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
                {filteredGroups.length === 0 && (
                  <p className="px-1.5 py-6 text-[12px] leading-relaxed text-white/40">
                    No components match “{componentQuery}”.
                  </p>
                )}
              </nav>
              <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11.5px] text-white/35">
                <span>{activeGroup.title}</span>
                <span className="font-mono tabular-nums">
                  {flatIndex.get(activeId) ?? '01'} / {String(totalComponents).padStart(2, '0')}
                </span>
              </div>
            </div>
          </aside>

          <ShowcaseNavContext.Provider
            value={{ openCode, openAgent, openLab: () => show('lab') }}
          >
          <main className="min-w-0 flex-1 pb-24">
            <div className="mb-10 border-b border-white/[0.08] pb-6">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-[46rem] font-display text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance sm:text-[2.25rem]">
                  <h1 className="inline text-white">Every piece, already liquid.</h1>{' '}
                  <p className="inline text-white/45">
                    {totalComponents} components with their default and real-world examples, on one
                    shared WebGL2 engine.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ChromeButton size="md" onClick={() => setPaletteOpen(true)} icon={<IconSearch />}>
                    Jump to component
                  </ChromeButton>
                  <ChromeButton size="md" tone="primary" onClick={() => show('lab')} icon={<IconLab />}>
                    Open Lab
                  </ChromeButton>
                </div>
              </div>

              <div className="mt-7 max-w-full overflow-x-auto no-scrollbar">
                <GlassTabs
                  aria-label="Filter by category"
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                  highlightClassName="bg-[#262626]"
                  options={[
                    {
                      value: 'all',
                      label: (
                        <span>
                          All <span className="ml-0.5 text-[11px] opacity-55">{totalComponents}</span>
                        </span>
                      ),
                    },
                    ...groups.map((group) => ({
                      value: group.key as string,
                      label: (
                        <span>
                          {group.title}{' '}
                          <span className="ml-0.5 text-[11px] opacity-55">{group.links.length}</span>
                        </span>
                      ),
                    })),
                  ]}
                />
              </div>
            </div>

            {(selectedCategory === 'all' || selectedCategory === 'actions') && (
              <Category
                id="cat-actions"
                index="01"
                title="Actions"
                description={groups[0].description}
                count={groups[0].links.length}
              >
                <ButtonSection />
                <ActionButtonSection />
                <SlideSection />
                <ButtonGroupSection />
              </Category>
            )}

            {(selectedCategory === 'all' || selectedCategory === 'navigation') && (
              <Category
                id="cat-navigation"
                index="02"
                title="Navigation"
                description={groups[1].description}
                count={groups[1].links.length}
              >
                <TabsSection />
                <SelectSection />
                <DropdownSection />
                <PopoverSection />
                <MenuSection />
                <SearchSection />
              </Category>
            )}

            {(selectedCategory === 'all' || selectedCategory === 'form') && (
              <Category
                id="cat-form"
                index="03"
                title="Form"
                description={groups[2].description}
                count={groups[2].links.length}
              >
                <InputSection />
                <SliderSection />
                <SwitchSection />
                <CheckboxSection />
                <DateReelSection />
              </Category>
            )}

            {(selectedCategory === 'all' || selectedCategory === 'surfaces') && (
              <Category
                id="cat-surfaces"
                index="04"
                title="Surfaces"
                description={groups[3].description}
                count={groups[3].links.length}
              >
                <CardSection />
                <BadgeSection />
                <DialogSection />
                <AccordionSection />
                <ToasterSection />
              </Category>
            )}

            {(selectedCategory === 'all' || selectedCategory === 'motion') && (
              <Category
                id="cat-motion"
                index="05"
                title="Motion"
                description={groups[4].description}
                count={groups[4].links.length}
              >
                <LensSection />
                <SweepSection />
              </Category>
            )}
          </main>
          </ShowcaseNavContext.Provider>
        </div>
      )}

      {view === 'code' && (
        <div key="code" className={`${viewMotion} relative z-10 px-4 pt-7 sm:px-5 lg:px-6`}>
          <div className="mx-auto max-w-[1800px]">
            <CodeExplorer
              selectedFile={codeFile}
              onSelectFile={selectCodeFile}
              onOpenDemo={openDemo}
              onOpenAgent={openAgent}
            />
          </div>
        </div>
      )}

      {view === 'agents' && (
        <div key="agents" className={`${viewMotion} relative z-10 px-4 pt-7 sm:px-5 lg:px-6`}>
          <div className="mx-auto max-w-[1800px]">
            <Agents
              onOpenDemo={openDemo}
              onOpenCode={openCode}
              selectedId={agentId}
              onSelectId={selectAgentId}
            />
          </div>
        </div>
      )}

      {view === 'lab' && (
        <div key="lab" className={`${viewMotion} relative z-10 px-4 pt-7 sm:px-5 lg:px-6`}>
          <div className="mx-auto max-w-[1800px]">
            <Lab />
          </div>
        </div>
      )}

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-6 text-[13px] text-white/45 sm:px-5 lg:px-6">
          <span className="text-white/70">Liquid Glass</span>
          <nav aria-label="Files" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              ['README', './README.md'],
              ['llms.txt', './llms.txt'],
              ['llms-full.txt', './llms-full.txt'],
            ].map(([label, href]) => (
              <a key={label} href={href} className="transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ml-auto inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <IconArrowUp className="size-4" />
            Back to top
          </button>
        </div>
      </footer>

      <script
        type="application/json"
        id="liquid-glass-agent-catalog"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agentCatalog).replace(/</g, '\\u003c') }}
      />
      <script
        type="text/plain"
        id="liquid-glass-agent-reference"
        dangerouslySetInnerHTML={{ __html: agentGuideMarkdown.replace(/<\/script/gi, '<\\/script') }}
      />
      <script
        type="application/json"
        id="liquid-glass-code-map"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(codeGuides).replace(/</g, '\\u003c') }}
      />

      {view === 'showcase' && showBackToTop && (
        <div className="fixed right-5 bottom-5 z-40">
          <ChromeButton
            size="md"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            icon={<IconArrowUp />}
          >
            <span className="hidden sm:inline">Top</span>
          </ChromeButton>
        </div>
      )}

      <CommandPalette
        open={paletteOpen}
        entries={paletteEntries}
        onClose={() => setPaletteOpen(false)}
        onSelect={choosePaletteEntry}
      />

      <GlassToaster
        side="top"
        align="end"
        title="Notifications"
        labels={{ less: 'Show less', clear: 'Clear' }}
        aria-label="Notifications"
      />
    </div>
  )
}
