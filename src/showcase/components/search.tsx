import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Folder01Icon,
  LayoutGridIcon,
  Message01Icon,
  MusicNote01Icon,
  Settings01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons'

import { GlassSearch, type GlassSearchItem } from '@/components/liquid-glass/glass-search'
import { SearchDefault } from '../Defaults'
import { Example, Section, Stage, wait } from '../ui'

const messages: GlassSearchItem[] = [
  { value: 'invoice-march', label: 'Invoice for March', description: 'Billing · Ana', keywords: ['payment'] },
  { value: 'refund-request', label: 'Refund request', description: 'Orders · Marco', keywords: ['return'] },
]

const archive: GlassSearchItem[] = [
  { value: 'invoice-archive', label: 'Invoices from 2024', description: 'Server · 128 files', keywords: ['payment', 'billing'] },
  { value: 'refund-policy', label: 'Refund policy update', description: 'Server · Handbooks', keywords: ['return'] },
  { value: 'delivery-window', label: 'Delivery window moved', description: 'Server · Logistics', keywords: ['shipping'] },
]

const find = (items: GlassSearchItem[], query: string) => {
  const typed = query.trim().toLowerCase()
  if (!typed) return []
  return items.filter((item) =>
    [item.label, item.description ?? '', ...(item.keywords ?? [])].some((text) =>
      text.toLowerCase().includes(typed),
    ),
  )
}

// Settles after 800 ms unless the query changes first, which aborts it.
const searchMessages = (query: string, signal: AbortSignal) =>
  new Promise<GlassSearchItem[]>((resolve) => {
    const id = setTimeout(() => resolve(find(archive, query)), 800)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(id)
        resolve([])
      },
      { once: true },
    )
  })

function CommandSearch() {
  const [status, setStatus] = useState('Type to search')
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Command search"
      className="w-full max-w-lg"
      onReset={() => {
        setStatus('Type to search')
        setGeneration((value) => value + 1)
      }}
    >
      <Stage
        className="max-w-lg"
        glow="cyan"
        innerClassName="relative flex flex-col items-center gap-6 px-6 pt-12 pb-56"
      >
      <GlassSearch
        key={generation}
        limit={3}
        label="Search"
        placeholder="Search notes, people or settings"
        empty="Nothing found"
        className="w-full max-w-md"
        layersAfter={1200}
        onAction={(item, layer) => setStatus(`${layer.label}: ${item.label}`)}
        layers={[
          {
            value: 'apps',
            label: 'Apps',
            icon: <HugeiconsIcon icon={LayoutGridIcon} />,
            items: [
              { value: 'notes', label: 'Notes', description: '3 recent notes', keywords: ['text'] },
              { value: 'aurora', label: 'Aurora', description: 'Tromsø Sessions', keywords: ['music', 'album'] },
              { value: 'calendar', label: 'Calendar', description: 'Meeting at 14:30' },
            ],
          },
          {
            value: 'people',
            label: 'People',
            icon: <HugeiconsIcon icon={UserGroupIcon} />,
            items: [
              { value: 'lucas', label: 'Lucas', description: 'Engineering' },
              { value: 'maria', label: 'Maria', description: 'Design' },
            ],
          },
          {
            value: 'settings',
            label: 'Settings',
            icon: <HugeiconsIcon icon={Settings01Icon} />,
            items: [
              { value: 'appearance', label: 'Appearance', description: 'Theme, colors, typography' },
              { value: 'notifications', label: 'Notifications', description: 'Sounds and banners' },
            ],
          },
        ]}
      />
        <p className="font-mono text-[11px] text-white/60">{status}</p>
      </Stage>
    </Example>
  )
}

function AsyncResults() {
  const [status, setStatus] = useState('Scope: messages only')
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Async results"
      note="Messages resolve after 800 ms"
      className="w-full max-w-md"
      onReset={() => {
        setStatus('Scope: messages only')
        setGeneration((value) => value + 1)
      }}
    >
      <Stage
        className="max-w-md"
        glow="violet"
        innerClassName="relative flex flex-col items-center gap-6 px-6 pt-12 pb-56"
      >
      <GlassSearch
        key={generation}
        limit={4}
        label="Search everything"
        placeholder="Try invoice, refund or delivery"
        empty="Nothing found"
        className="w-full max-w-sm"
        defaultLayer="messages"
        onLayerChange={(next) => setStatus(next ? `Scope: ${next} only` : 'Scope: every layer')}
        layers={[
          {
            value: 'messages',
            label: 'Messages',
            icon: <HugeiconsIcon icon={Message01Icon} />,
            items: messages,
            search: searchMessages,
          },
          {
            value: 'files',
            label: 'Files',
            icon: <HugeiconsIcon icon={Folder01Icon} />,
            items: [
              { value: 'invoice-pdf', label: 'Invoice-2024.pdf', description: 'Documents' },
              { value: 'refund-policy-pdf', label: 'Refund policy', description: 'PDF · 2 pages' },
            ],
          },
        ]}
      />
        <p className="font-mono text-[11px] text-white/60">{status}</p>
      </Stage>
    </Example>
  )
}

function TintedArrive() {
  const [status, setStatus] = useState('Press a result to open it')
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="Tinted and arrive"
      note="Tinted glass at quick tempo"
      className="w-full max-w-sm"
      onReset={() => {
        setStatus('Press a result to open it')
        setGeneration((value) => value + 1)
      }}
    >
      <Stage
        className="max-w-sm"
        glow="cyan"
        innerClassName="relative flex flex-col items-center gap-6 px-6 pt-12 pb-48"
      >
      <GlassSearch
        key={generation}
        material="tinted"
        arrive
        tempo="quick"
        label="Search the library"
        placeholder="Search the library"
        empty="Nothing in the library"
        className="w-full max-w-xs text-white [&_[data-glass-host]]:border [&_[data-glass-host]]:border-white/25 [&_[data-glass-host]]:bg-cyan-600 [&_[data-glass-host]]:shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
        onAction={async (item) => {
          setStatus(`Opening ${item.label}…`)
          await wait(900)
          setStatus(`${item.label} opened`)
        }}
        layers={[
          {
            value: 'library',
            label: 'Library',
            icon: <HugeiconsIcon icon={MusicNote01Icon} />,
            items: [
              { value: 'aurora', label: 'Aurora', description: 'Tromsø Sessions · 42 min' },
              { value: 'fjord', label: 'Fjord run', description: 'Field recording · 12 min' },
              { value: 'midnight', label: 'Midnight sun', description: 'Video · 8 min' },
            ],
          },
        ]}
      />
        <p className="font-mono text-[11px] text-white/60">{status}</p>
      </Stage>
    </Example>
  )
}

function NoResults() {
  const [query, setQuery] = useState('')
  const [generation, setGeneration] = useState(0)

  return (
    <Example
      label="No results"
      note="One layer, explicit empty state"
      className="w-full max-w-sm"
      onReset={() => {
        setQuery('')
        setGeneration((value) => value + 1)
      }}
    >
      <Stage
        className="max-w-sm"
        glow="rose"
        innerClassName="relative flex flex-col items-center gap-6 px-6 pt-12 pb-52"
      >
        <GlassSearch
          key={generation}
          limit={3}
          label="Search the handbook"
          placeholder="Search the handbook"
          empty="No page matches that search. Try billing or access."
          className="w-full max-w-xs"
          onQueryChange={setQuery}
          layers={[
            {
              value: 'handbook',
              label: 'Handbook',
              icon: <HugeiconsIcon icon={Folder01Icon} />,
              items: [
                {
                  value: 'billing',
                  label: 'Billing and invoices',
                  description: 'Finance · 4 pages',
                  keywords: ['payment'],
                },
                {
                  value: 'access',
                  label: 'Access and roles',
                  description: 'Workspace · 6 pages',
                  keywords: ['permissions'],
                },
                {
                  value: 'exports',
                  label: 'Exporting data',
                  description: 'Data · 3 pages',
                  keywords: ['download'],
                },
              ],
            },
          ]}
        />
        <p className="font-mono text-[11px] text-white/60">
          {query.trim() ? `No match for “${query.trim()}” · 3 pages` : '3 pages indexed in one layer'}
        </p>
      </Stage>
    </Example>
  )
}

export function SearchSection() {
  return (
    <Section
      id="search"
      index="10"
      kicker="Find"
      title="GlassSearch"
      defaultExample={<SearchDefault />}
    >
      <CommandSearch />
      <AsyncResults />
      <TintedArrive />
      <NoResults />
    </Section>
  )
}
