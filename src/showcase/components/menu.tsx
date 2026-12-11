import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Copy01Icon,
  Delete02Icon,
  File01Icon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  PinIcon,
  Share01Icon,
} from '@hugeicons/core-free-icons'

import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

import { MenuDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

const sorts: Record<string, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  az: 'A-Z',
}

export function MenuSection() {
  const [status, setStatus] = useState('Menu closed')
  const [hidden, setHidden] = useState(false)
  const [view, setView] = useState('grid')
  const [sort, setSort] = useState('newest')
  const [contextStatus, setContextStatus] = useState('Menu closed')
  const [snap, setSnap] = useState(false)
  const [menuKey, setMenuKey] = useState(0)
  const [contextKey, setContextKey] = useState(0)
  const [pickerKey, setPickerKey] = useState(0)

  return (
    <Section
      id="menu"
      index="09"
      kicker="Grow"
      title="GlassMenu"
      defaultExample={<MenuDefault />}
    >
      <Example
        label="Full menu"
        className="w-full max-w-sm"
        onReset={() => {
          setStatus('Menu closed')
          setHidden(false)
          setView('grid')
          setMenuKey((value) => value + 1)
        }}
      >
        <Stage
          key={menuKey}
          className="max-w-sm"
          glow="amber"
          innerClassName="relative flex min-h-[500px] flex-col items-center px-6 pt-12 pb-12"
        >
          <GlassMenu>
            <GlassMenuTrigger aria-label="More options" className="w-12 px-0">
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </GlassMenuTrigger>
            <GlassMenuContent align="end">
              <GlassMenuGroup>
                <GlassMenuLabel>File</GlassMenuLabel>
                <GlassMenuItem onSelect={() => setStatus('Save to library')} shortcut="⌘S">
                  Save to library
                </GlassMenuItem>
                <GlassMenuItem onSelect={() => setStatus('Share')}>Share</GlassMenuItem>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuCheckboxItem
                value="hidden"
                checked={hidden}
                onCheckedChange={(checked: boolean) => setHidden(checked)}
              >
                Show hidden
              </GlassMenuCheckboxItem>
              <GlassMenuGroup>
                <GlassMenuLabel>View</GlassMenuLabel>
                <GlassMenuRadioGroup value={view} onValueChange={(value: string) => setView(value)}>
                  <GlassMenuRadioItem value="grid">Grid</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="list">List</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuSub>
                <GlassMenuSubTrigger>Export</GlassMenuSubTrigger>
                <GlassMenuSubContent>
                  <GlassMenuItem onSelect={() => setStatus('Export PNG')}>PNG</GlassMenuItem>
                  <GlassMenuItem onSelect={() => setStatus('Export SVG')}>SVG</GlassMenuItem>
                  <GlassMenuItem onSelect={() => setStatus('Export PDF')}>PDF</GlassMenuItem>
                </GlassMenuSubContent>
              </GlassMenuSub>
              <GlassMenuSeparator />
              <GlassMenuItem destructive onSelect={() => setStatus('Delete project')}>
                Delete project
                <GlassMenuShortcut>⌘⌫</GlassMenuShortcut>
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] whitespace-nowrap text-white/60">
            {status} · hidden: {hidden ? 'yes' : 'no'} · view: {view}
          </p>
        </Stage>
      </Example>

      <Example
        label="Context menu"
        className="w-full max-w-sm"
        onReset={() => {
          setContextStatus('Menu closed')
          setSnap(false)
          setContextKey((value) => value + 1)
        }}
      >
        <Stage
          key={contextKey}
          className="max-w-sm"
          glow="emerald"
          innerClassName="relative flex min-h-[500px] flex-col items-center px-6 pt-12 pb-12"
        >
          <div className="flex w-full max-w-[15rem] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">Poster</p>
              <p className="mt-0.5 text-[11px] text-white/60">Canvas · edited just now</p>
            </div>
            <GlassMenu tempo="quick">
              <GlassMenuTrigger aria-label="Poster actions" className="w-10 px-0">
                <HugeiconsIcon icon={MoreHorizontalIcon} />
              </GlassMenuTrigger>
              <GlassMenuContent align="end">
                <GlassMenuGroup>
                  <GlassMenuLabel>Canvas</GlassMenuLabel>
                  <GlassMenuItem onSelect={() => setContextStatus('Opened in a new tab')}>
                    Open in new tab
                  </GlassMenuItem>
                  <GlassMenuItem onSelect={() => setContextStatus('Duplicated')}>Duplicate</GlassMenuItem>
                </GlassMenuGroup>
                <GlassMenuCheckboxItem
                  value="snap"
                  checked={snap}
                  onCheckedChange={(checked: boolean) => {
                    setSnap(checked)
                    setContextStatus(checked ? 'Snap to grid on' : 'Snap to grid off')
                  }}
                >
                  Snap to grid
                </GlassMenuCheckboxItem>
                <GlassMenuSeparator />
                <GlassMenuSub>
                  <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
                  <GlassMenuSubContent>
                    <GlassMenuItem onSelect={() => setContextStatus('Moved to Archive')}>
                      Archive
                    </GlassMenuItem>
                    <GlassMenuItem onSelect={() => setContextStatus('Moved to Drafts')}>
                      Drafts
                    </GlassMenuItem>
                  </GlassMenuSubContent>
                </GlassMenuSub>
                <GlassMenuSeparator />
                <GlassMenuItem destructive onSelect={() => setContextStatus('Poster deleted')}>
                  Delete
                  <GlassMenuShortcut>⌘⌫</GlassMenuShortcut>
                </GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] whitespace-nowrap text-white/60">
            {contextStatus} · snap: {snap ? 'yes' : 'no'}
          </p>
        </Stage>
      </Example>

      <Example
        label="Picker"
        className="w-full max-w-sm"
        onReset={() => {
          setSort('newest')
          setPickerKey((value) => value + 1)
        }}
      >
        <Stage
          key={pickerKey}
          className="w-full max-w-sm"
          glow="blue"
          innerClassName="relative flex min-h-[340px] flex-col items-center justify-end px-6 pt-12 pb-10"
        >
          <GlassMenu>
            <GlassMenuTrigger>Sort: {sorts[sort]}</GlassMenuTrigger>
            <GlassMenuContent side="top" align="center">
              <GlassMenuRadioGroup value={sort} onValueChange={(value: string) => setSort(value)}>
                <GlassMenuRadioItem value="newest">Newest first</GlassMenuRadioItem>
                <GlassMenuRadioItem value="oldest">Oldest first</GlassMenuRadioItem>
                <GlassMenuRadioItem value="az">A-Z</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuContent>
          </GlassMenu>
        </Stage>
      </Example>

      <Example label="Icons and shortcuts" className="w-full max-w-sm">
        <Stage className="w-full max-w-sm"
          glow="violet"
          innerClassName="relative flex min-h-[420px] flex-col items-center px-6 pt-12 pb-12"
        >
          <GlassMenu tempo="quick">
            <GlassMenuTrigger aria-label="File actions" className="w-12 px-0">
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </GlassMenuTrigger>
            <GlassMenuContent>
              <GlassMenuItem>
                <HugeiconsIcon icon={PencilEdit02Icon} size={16} />
                Rename
                <GlassMenuShortcut>⌘R</GlassMenuShortcut>
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Copy01Icon} size={16} />
                Duplicate
                <GlassMenuShortcut>⌘D</GlassMenuShortcut>
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Share01Icon} size={16} />
                Share
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={PinIcon} size={16} />
                Pin to top
              </GlassMenuItem>
              <GlassMenuSeparator />
              <GlassMenuItem disabled>
                <HugeiconsIcon icon={File01Icon} size={16} />
                Archive
              </GlassMenuItem>
              <GlassMenuItem destructive>
                <HugeiconsIcon icon={Delete02Icon} size={16} />
                Delete
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </Stage>
      </Example>
    </Section>
  )
}
