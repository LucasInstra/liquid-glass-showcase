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
import { Lab } from './showcase/Lab'
import { Category } from './showcase/ui'
import {
  IconAgent,
  IconArrowUp,
  IconClose,
  IconCode,
  IconGrid,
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
  { id: 'showcase', label: 'Showcase', Icon: IconGrid },
  { id: 'code', label: 'Code', Icon: IconCode },
  { id: 'agents', label: 'Agents', Icon: IconAgent },
  { id: 'lab', label: 'Lab', Icon: IconLab },
] as const

type View = (typeof views)[number]['id']

export default function App() {
  const [view, setView] = useState<View>('showcase')
  const [direction, setDirection] = useState<'up' | 'down'>('up')
  const [activeId, setActiveId] = useState('button')
  const [pendingDemo, setPendingDemo] = useState<string | null>(null)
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
        group.links.map(([id, name]) => ({
          id,
          label: name,
          kind: 'component' as const,
          group: group.title,
          index: flatIndex.get(id),
        })),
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

  const show = (next: View) => {
    if (next === view) return
    const from = views.findIndex((entry) => entry.id === view)
    const to = views.findIndex((entry) => entry.id === next)
    setDirection(to > from ? 'up' : 'down')
    stopScroll()
    setView(next)
    if (next === 'showcase') setActiveId('button')
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    window.scrollTo(0, 0)
  }

  const goHome = () => {
    stopScroll()
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    if (view !== 'showcase') {
      show('showcase')
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  const openDemo = (id: string) => {
    stopScroll()
    setDirection('down')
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
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] bg-[radial-gradient(60%_100%_at_30%_0%,rgba(56,189,248,0.07),transparent_70%)]"
      />

      <header className="chrome-bar sticky top-0 z-50 border-b border-white/[0.07]">
        <div className="relative mx-auto max-w-[1800px]">
          <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:gap-4 sm:px-5 lg:px-6">
            <button
              type="button"
              onClick={goHome}
              aria-label="Liquid Glass, back to top"
              className="min-w-0 justify-self-start rounded-lg py-1 text-left text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap text-white transition-colors hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:text-[15px]"
            >
              Liquid Glass
            </button>

            <div className="flex min-w-0 justify-center justify-self-center">
              <GlassTabs
                aria-label="Views"
                size={compact ? 'sm' : 'md'}
                value={view}
                onValueChange={(next) => show(next as View)}
                highlightClassName="bg-[#202838]"
                options={views.map((entry) => ({
                  value: entry.id,
                  icon: <entry.Icon />,
                  label: <span className="hidden md:inline">{entry.label}</span>,
                  'aria-label': entry.label,
                }))}
              />
            </div>

            <div className="flex items-center justify-end justify-self-end gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Search components and views"
                aria-haspopup="dialog"
                aria-keyshortcuts="Control+K Meta+K"
                title="Search (Ctrl+K)"
                className="flex h-9 items-center gap-2 rounded-[9px] border border-white/[0.08] bg-white/[0.03] px-2.5 text-[13px] text-white/50 transition-colors hover:border-white/[0.14] hover:bg-white/[0.05] hover:text-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 lg:w-56"
              >
                <IconSearch className="size-4" />
                <span className="hidden md:inline">Search</span>
                <kbd className="ml-auto hidden rounded-[5px] border border-white/[0.1] px-1.5 py-px font-sans text-[11px] text-white/40 md:inline">
                  Ctrl K
                </kbd>
              </button>
            </div>
          </div>
        </div>
      </header>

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
                  className="h-9 w-full rounded-[9px] border border-white/[0.08] bg-white/[0.03] pr-7 pl-8 text-[13px] text-white/90 outline-none transition-colors placeholder:text-white/35 focus:border-sky-300/40 focus:bg-white/[0.05]"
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
                        return (
                          <li key={id}>
                            <a
                              href={`#${id}`}
                              data-nav-id={id}
                              aria-current={active ? 'location' : undefined}
                              onClick={(event) => goToSection(event, id)}
                              className={`flex h-8 items-center rounded-[8px] px-2.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-300 ${
                                active
                                  ? 'bg-sky-300/[0.1] font-medium text-sky-100'
                                  : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                              }`}
                            >
                              <span className="truncate">{name}</span>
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
            </div>
          </aside>

          <main className="min-w-0 flex-1 pb-24">
            <div className="mb-10 max-w-[72ch]">
              <h1 className="font-display text-[30px] leading-tight font-semibold tracking-[-0.03em] text-white sm:text-[34px]">
                Components
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">
                {totalComponents} glass components, each with a default and four real-world
                examples. Every one is the live WebGL2 kit, unchanged.
              </p>
            </div>

            <nav
              aria-label="Sections"
              className="-mx-1 mb-8 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:hidden"
            >
              {groups.map((group) => (
                <a
                  key={group.key}
                  href={`#cat-${group.key}`}
                  onClick={(event) => goToSection(event, `cat-${group.key}`)}
                  className="shrink-0 rounded-full border border-white/[0.1] px-3.5 py-1.5 text-[13px] text-white/65 transition-colors hover:border-white/[0.2] hover:text-white"
                >
                  {group.title}
                </a>
              ))}
            </nav>

            <Category
              id="cat-actions"
              index="01"
              title="Actions"
              description={groups[0].description}
            >
              <ButtonSection />
              <ActionButtonSection />
              <SlideSection />
              <ButtonGroupSection />
            </Category>

            <Category
              id="cat-navigation"
              index="02"
              title="Navigation"
              description={groups[1].description}
            >
              <TabsSection />
              <SelectSection />
              <DropdownSection />
              <PopoverSection />
              <MenuSection />
              <SearchSection />
            </Category>

            <Category
              id="cat-form"
              index="03"
              title="Form"
              description={groups[2].description}
            >
              <InputSection />
              <SliderSection />
              <SwitchSection />
              <CheckboxSection />
              <DateReelSection />
            </Category>

            <Category
              id="cat-surfaces"
              index="04"
              title="Surfaces"
              description={groups[3].description}
            >
              <CardSection />
              <BadgeSection />
              <DialogSection />
              <AccordionSection />
              <ToasterSection />
            </Category>

            <Category
              id="cat-motion"
              index="05"
              title="Motion"
              description={groups[4].description}
            >
              <LensSection />
              <SweepSection />
            </Category>
          </main>
        </div>
      )}

      {view === 'code' && (
        <div key="code" className={`${viewMotion} relative z-10 px-4 pt-7 sm:px-5 lg:px-6`}>
          <div className="mx-auto max-w-[1800px]">
            <CodeExplorer />
          </div>
        </div>
      )}

      {view === 'agents' && (
        <div key="agents" className={`${viewMotion} relative z-10 px-4 pt-7 sm:px-5 lg:px-6`}>
          <div className="mx-auto max-w-[1800px]">
            <Agents onOpenDemo={openDemo} />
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
