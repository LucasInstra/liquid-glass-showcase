import type { CSSProperties, ReactNode } from 'react'

/*
 * Decorative wall of tilted tiles behind the home hero and the kit band.
 * Every tile pictures one Liquid Glass component in a static CSS form; no WebGL
 * runs here, the real glass lives in the interactive sections.
 */

const backdrops = {
  ocean:
    'radial-gradient(circle at 20% 25%, rgba(59,130,246,0.75), transparent 55%), radial-gradient(circle at 85% 80%, rgba(167,139,250,0.65), transparent 55%), #0c0c0c',
  sunset:
    'radial-gradient(circle at 15% 80%, rgba(244,63,94,0.7), transparent 55%), radial-gradient(circle at 85% 20%, rgba(245,158,11,0.65), transparent 55%), #0c0c0c',
  forest:
    'radial-gradient(circle at 80% 25%, rgba(34,197,94,0.6), transparent 55%), radial-gradient(circle at 20% 85%, rgba(34,211,238,0.6), transparent 55%), #0c0c0c',
  stripes:
    'repeating-linear-gradient(-35deg, rgba(59,130,246,0.35) 0 12px, transparent 12px 24px, rgba(167,139,250,0.3) 24px 36px, transparent 36px 48px), #0e0e0e',
  aurora:
    'linear-gradient(120deg, rgba(34,211,238,0.55), rgba(59,130,246,0.45) 40%, rgba(232,121,249,0.5) 80%), #0c0c0c',
  ember:
    'radial-gradient(circle at 50% 110%, rgba(249,115,22,0.75), transparent 60%), radial-gradient(circle at 10% 0%, rgba(244,63,94,0.45), transparent 50%), #0c0c0c',
  grid:
    'linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px), radial-gradient(circle at 50% 50%, rgba(59,130,246,0.4), transparent 65%), #0e0e0e',
  plain: '#121212',
} as const

type Backdrop = keyof typeof backdrops

function Tile({
  name,
  backdrop = 'plain',
  children,
  className = '',
}: {
  name: string
  backdrop?: Backdrop
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className="relative flex h-[200px] w-[300px] shrink-0 flex-col overflow-hidden rounded-[14px] border border-white/[0.08] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
      style={{ background: backdrops[backdrop], backgroundSize: backdrop === 'grid' ? '24px 24px, 24px 24px, auto, auto' : undefined }}
    >
      <div className={`relative flex flex-1 flex-col items-center justify-center gap-3 p-5 ${className}`}>
        {children}
      </div>
      <div className="flex h-8 shrink-0 items-center border-t border-white/[0.08] bg-black/45 px-3">
        <span className="font-mono text-[10px] text-white/70">{name}</span>
      </div>
    </div>
  )
}

const Pill = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`lg-mock inline-flex h-9 items-center rounded-full px-4 text-[12px] font-semibold text-white ${className}`}>
    {children}
  </span>
)

function ButtonTile() {
  return (
    <Tile name="GlassButton" backdrop="ocean" className="flex-row">
      <Pill className="bg-blue-600/70">Deploy</Pill>
      <Pill>Cancel</Pill>
    </Tile>
  )
}

function TabsTile() {
  return (
    <Tile name="GlassTabs" backdrop="stripes">
      <span className="lg-mock-dark flex items-center rounded-full p-1 text-[11px] text-white/60">
        <span className="px-3 py-1.5">Day</span>
        <span className="lg-mock rounded-full px-3.5 py-1.5 font-semibold text-white">Week</span>
        <span className="px-3 py-1.5">Month</span>
      </span>
    </Tile>
  )
}

function SliderTile() {
  return (
    <Tile name="RangeSlider" backdrop="grid" className="items-stretch">
      <div className="flex justify-between text-[11px] font-semibold text-white">
        <span>Brightness</span>
        <span className="text-white/50 tabular-nums">64</span>
      </div>
      <div className="relative h-[8px] rounded-full bg-white/[0.12]">
        <span className="absolute inset-y-0 left-0 w-[64%] rounded-full bg-blue-500" />
        <span className="lg-mock absolute top-1/2 left-[64%] h-[24px] w-[40px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
      </div>
    </Tile>
  )
}

function SwitchTile() {
  const rows: [string, boolean][] = [
    ['Ambient rim', true],
    ['Mirror', false],
    ['Auto sync', true],
  ]
  return (
    <Tile name="Switch" backdrop="forest" className="items-stretch gap-2.5">
      {rows.map(([label, on]) => (
        <div key={label} className="flex items-center justify-between">
          <span className="text-[11.5px] font-medium text-white/85">{label}</span>
          <span
            className={`relative h-[22px] w-[42px] rounded-full ${on ? 'bg-emerald-500' : 'bg-white/[0.15]'}`}
          >
            <span
              className={`lg-mock absolute top-1/2 h-[18px] w-[26px] -translate-y-1/2 rounded-full bg-white/80 ${
                on ? 'right-[2px]' : 'left-[2px]'
              }`}
            />
          </span>
        </div>
      ))}
    </Tile>
  )
}

function SlideTile() {
  return (
    <Tile name="GlassSlideToConfirm" backdrop="sunset" className="items-stretch">
      <div className="lg-mock-dark relative flex h-[42px] items-center rounded-full">
        <span className="lg-mock absolute left-[4px] grid size-[34px] place-items-center rounded-full bg-white/80 text-[13px] text-black">
          ›
        </span>
        <span className="w-full text-center text-[11.5px] font-medium text-white/70">Slide to confirm</span>
      </div>
    </Tile>
  )
}

function CardTile() {
  return (
    <Tile name="GlassCard + GlassBadge" backdrop="aurora">
      <div className="lg-mock relative w-[72%] rounded-[16px] p-3.5 text-left">
        <span className="lg-mock absolute -top-2.5 -right-2.5 inline-flex items-center gap-1 rounded-full bg-blue-600/60 px-2 py-0.5 text-[9px] font-semibold text-white">
          <span className="size-1.5 rounded-full bg-white" />
          New
        </span>
        <p className="text-[8px] tracking-[0.2em] text-white/70 uppercase">Studio</p>
        <p className="mt-1 text-[13px] font-semibold text-white">Design review</p>
        <p className="text-[10px] text-white/70">10:00, live bend</p>
      </div>
    </Tile>
  )
}

function MenuTile() {
  return (
    <Tile name="GlassMenu" backdrop="ember" className="items-end justify-start">
      <Pill className="h-7 px-3 text-[11px]">Options</Pill>
      <div className="lg-mock-dark w-[62%] rounded-[14px] p-1.5">
        {['Edit item', 'Duplicate', 'Delete'].map((item, index) => (
          <p
            key={item}
            className={`rounded-[9px] px-2.5 py-1 text-[11px] ${
              index === 0 ? 'bg-white/[0.12] text-white' : index === 2 ? 'text-rose-300' : 'text-white/75'
            }`}
          >
            {item}
          </p>
        ))}
      </div>
    </Tile>
  )
}

function SearchTile() {
  return (
    <Tile name="GlassSearch" backdrop="ocean" className="items-stretch">
      <div className="lg-mock flex h-10 items-center gap-2 rounded-full px-3.5 text-[12px] text-white/80">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        Search components
        <span className="ml-auto rounded-[5px] border border-white/30 px-1 text-[9px]">⌘K</span>
      </div>
    </Tile>
  )
}

function ToastTile() {
  return (
    <Tile name="GlassToaster" backdrop="grid" className="justify-start pt-6">
      {[
        ['Deployed', 'Production is live'],
        ['Copied', 'Import line on clipboard'],
      ].map(([title, body], index) => (
        <div
          key={title}
          className="lg-mock-dark flex w-[86%] items-center gap-2.5 rounded-[14px] px-3 py-2"
          style={{ transform: `scale(${1 - index * 0.06})`, opacity: 1 - index * 0.35 }}
        >
          <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-[11px] text-white">✓</span>
          <span className="flex flex-col">
            <span className="text-[11px] font-semibold text-white">{title}</span>
            <span className="text-[10px] text-white/60">{body}</span>
          </span>
        </div>
      ))}
    </Tile>
  )
}

function GroupTile() {
  return (
    <Tile name="GlassButtonGroup" backdrop="aurora">
      <span className="lg-mock flex items-center gap-1 rounded-full bg-blue-600/60 px-2 py-1.5 text-[13px] text-white">
        <span className="px-2.5">←</span>
        <span className="px-2.5">▶</span>
        <span className="px-2.5">→</span>
      </span>
    </Tile>
  )
}

function ReelTile() {
  const columns = [
    ['Mon 10', 'Tue 11', 'Wed 12', 'Thu 13', 'Fri 14'],
    ['8', '9', '10', '11', '12'],
    ['15', '30', '45', '00', '15'],
  ]
  return (
    <Tile name="GlassDateReel" backdrop="plain">
      <div className="relative flex gap-5 text-[12px] text-white/35">
        <span className="lg-mock absolute inset-x-[-12px] top-1/2 h-[26px] -translate-y-1/2 rounded-[9px]" />
        {columns.map((column, index) => (
          <div key={index} className="relative flex flex-col items-center gap-1.5">
            {column.map((value, row) => (
              <span key={value + row} className={row === 2 ? 'font-semibold text-white' : ''}>
                {value}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Tile>
  )
}

function ActionTile() {
  return (
    <Tile name="GlassActionButton" backdrop="forest" className="flex-row gap-1">
      <Pill className="bg-emerald-600/70">Publish</Pill>
      <span className="lg-mock grid size-9 place-items-center rounded-full bg-emerald-600/70 text-[13px] text-white">
        →
      </span>
    </Tile>
  )
}

function AccordionTile() {
  return (
    <Tile name="GlassAccordion" backdrop="stripes" className="items-stretch gap-1.5">
      {['What is WebGL2 glass?', 'Can I theme it?', 'Is it accessible?'].map((item, index) => (
        <div key={item} className="lg-mock-dark flex items-center justify-between rounded-[10px] px-3 py-1.5">
          <span className="text-[11px] font-medium text-white/90">{item}</span>
          <span className="text-[10px] text-white/50">{index === 0 ? '−' : '+'}</span>
        </div>
      ))}
    </Tile>
  )
}

function LensTile() {
  return (
    <Tile name="GlassLens" backdrop="plain" className="items-start justify-start">
      <p className="text-[10px] leading-[1.6] text-white/45">
        One shared WebGL2 context bends the real DOM under every surface. Springs settle, the loop
        stops at rest and off-screen glass sleeps until it scrolls back.
      </p>
      <span className="lg-mock absolute top-[38%] left-[46%] grid size-[74px] place-items-center rounded-full">
        <span className="text-[17px] font-semibold text-white">WebGL2</span>
      </span>
    </Tile>
  )
}

function DialogTile() {
  return (
    <Tile name="GlassDialog" backdrop="sunset">
      <div className="lg-mock-dark w-[78%] rounded-[16px] p-3">
        <p className="text-[12px] font-semibold text-white">Delete project?</p>
        <p className="mt-0.5 text-[10px] text-white/60">This cannot be undone.</p>
        <div className="mt-2.5 flex justify-end gap-1.5">
          <Pill className="h-6 px-2.5 text-[10px]">Cancel</Pill>
          <Pill className="h-6 bg-rose-600/70 px-2.5 text-[10px]">Delete</Pill>
        </div>
      </div>
    </Tile>
  )
}

function InputTile() {
  return (
    <Tile name="GlassInput" backdrop="ember" className="items-stretch">
      <span className="text-[11px] font-semibold text-white">Email</span>
      <div className="lg-mock-dark flex h-9 items-center justify-between rounded-full px-3.5 text-[11.5px] text-white/85">
        you@example.com
        <span className="lg-mock grid size-5 place-items-center rounded-full text-[9px]">✕</span>
      </div>
    </Tile>
  )
}

function CheckboxTile() {
  return (
    <Tile name="Checkbox" backdrop="ocean" className="items-start gap-2.5 pl-10">
      {[
        ['Auto sync', true],
        ['Reduced motion', false],
        ['Rim light', true],
      ].map(([label, on]) => (
        <span key={String(label)} className="flex items-center gap-2.5 text-[11.5px] font-medium text-white/90">
          <span
            className={`lg-mock grid size-[18px] place-items-center rounded-[6px] text-[10px] ${
              on ? 'bg-blue-600/70 text-white' : ''
            }`}
          >
            {on ? '✓' : ''}
          </span>
          {label}
        </span>
      ))}
    </Tile>
  )
}

function PopoverTile() {
  return (
    <Tile name="GlassPopover" backdrop="aurora" className="justify-start pt-5">
      <div className="lg-mock-dark w-[80%] rounded-[16px] p-3">
        <p className="text-[12px] font-semibold text-white">Morph surface</p>
        <p className="mt-0.5 text-[10px] text-white/65">One body of glass from trigger to panel.</p>
      </div>
      <Pill className="h-7 px-3 text-[11px]">Unfold details</Pill>
    </Tile>
  )
}

const tiles: ReactNode[] = [
  <SearchTile key="search" />,
  <SliderTile key="slider" />,
  <CardTile key="card" />,
  <SwitchTile key="switch" />,
  <ReelTile key="reel" />,
  <ButtonTile key="button" />,
  <MenuTile key="menu" />,
  <TabsTile key="tabs" />,
  <ToastTile key="toast" />,
  <SlideTile key="slide" />,
  <DialogTile key="dialog" />,
  <GroupTile key="group" />,
  <LensTile key="lens" />,
  <CheckboxTile key="checkbox" />,
  <ActionTile key="action" />,
  <AccordionTile key="accordion" />,
  <InputTile key="input" />,
  <PopoverTile key="popover" />,
  <ButtonTile key="button-b" />,
  <TabsTile key="tabs-b" />,
]

export function HeroWall({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden className={`hero-wall pointer-events-none select-none ${className}`} style={style}>
      <div className="hero-wall-plane grid grid-cols-5 gap-[22px]">{tiles}</div>
    </div>
  )
}
