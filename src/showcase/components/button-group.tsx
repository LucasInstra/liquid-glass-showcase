import { HugeiconsIcon } from '@hugeicons/react'
import {
  AddIcon,
  ArchiveIcon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  LayoutGridIcon,
  MoreHorizontalIcon,
  PlayIcon,
  Redo02Icon,
  Settings01Icon,
  SlidersHorizontalIcon,
  Undo02Icon,
} from '@hugeicons/core-free-icons'

import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from '@/components/liquid-glass'
import { ButtonGroupDefault } from '../Defaults'
import { Example, press, Section, Stage } from '../ui'

// An image behind clear glass: vivid enough that the tint and the bend read.
const imagery = {
  backgroundImage:
    'radial-gradient(circle at 18% 20%, rgba(244,114,182,0.9) 0%, rgba(244,114,182,0) 42%), radial-gradient(circle at 82% 16%, rgba(96,165,250,0.85) 0%, rgba(96,165,250,0) 46%), radial-gradient(circle at 16% 86%, rgba(251,191,36,0.75) 0%, rgba(251,191,36,0) 40%), radial-gradient(circle at 84% 84%, rgba(52,211,153,0.75) 0%, rgba(52,211,153,0) 44%), linear-gradient(135deg, #312e81 0%, #831843 58%, #0f172a 100%)',
}

function TextAndDisabledExample() {
  return (
    <Example label="Text and disabled" note="Words and icons share one body; a locked group below">
      <Stage
        className="max-w-full"
        glow="emerald"
        innerClassName="relative flex flex-col items-center gap-4 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassButtonGroup aria-label="View" size="lg">
            <GlassButtonGroupItem aria-label="Play" className={press}>
              <HugeiconsIcon icon={PlayIcon} />
              Play
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Archive" className={press}>
              <HugeiconsIcon icon={ArchiveIcon} />
              Archive
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem aria-label="Settings" className={press}>
              <HugeiconsIcon icon={Settings01Icon} />
              Settings
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          <GlassButtonGroup aria-label="Review" size="lg" disabled>
            <GlassButtonGroupItem>Approve</GlassButtonGroupItem>
            <GlassButtonGroupItem>Reject</GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>
        <p className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
          Two words per item · group on the right is locked
        </p>
      </Stage>
    </Example>
  )
}

export function ButtonGroupSection() {
  return (
    <Section
      id="button-group"
      index="04"
      kicker="Share"
      title="GlassButtonGroup"
      defaultExample={<ButtonGroupDefault />}
    >
      <Example label="Vertical with reveal">
        <Stage className="max-w-full" glow="violet" innerClassName="relative flex justify-center p-5">
          <GlassButtonGroup aria-label="Tools" orientation="vertical">
            <GlassButtonGroupText>Tools</GlassButtonGroupText>
            <GlassButtonGroupItem reveal="Insert">
              <HugeiconsIcon icon={AddIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem reveal="Layout">
              <HugeiconsIcon icon={LayoutGridIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem reveal="Adjust">
              <HugeiconsIcon icon={SlidersHorizontalIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem reveal="Settings" className="sm:[--glass-open:1]">
              <HugeiconsIcon icon={Settings01Icon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </Stage>
      </Example>

      <Example label="Toolbars">
        <Stage
          className="max-w-full"
          glow="cyan"
          innerClassName="relative flex flex-wrap items-center justify-center gap-4 p-4 sm:p-8"
        >
          <GlassButtonGroup aria-label="Playback" size="lg">
            <GlassButtonGroupItem aria-label="Back 2 seconds" className={press}>
              <HugeiconsIcon icon={ArrowLeft02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Play" className={press}>
              <HugeiconsIcon icon={PlayIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Forward 2 seconds" className={press}>
              <HugeiconsIcon icon={ArrowRight02Icon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          <GlassButtonGroup aria-label="Edit" size="lg">
            <GlassButtonGroupText>Edit</GlassButtonGroupText>
            <GlassButtonGroupItem aria-label="Undo" className={press}>
              <HugeiconsIcon icon={Undo02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Redo" className={press}>
              <HugeiconsIcon icon={Redo02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem aria-label="Archive" className={press}>
              <HugeiconsIcon icon={ArchiveIcon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="More" className={press}>
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          <GlassButtonGroup aria-label="Publish" size="lg" material="tinted" className="bg-blue-600 text-white">
            <GlassButtonGroupItem aria-label="Save draft" className={`${press} [--glass-open:1]`}>
              Draft
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Publish" className={`${press} [--glass-open:1]`}>
              Publish
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </Stage>
      </Example>

      <Example label="Clear and disabled">
        <Stage
          className="max-w-full border-white/15"
          glow={null}
          innerClassName="relative flex flex-col gap-3 p-4 sm:p-5"
          style={imagery}
        >
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-white">
            <p className="text-[13px] font-semibold tracking-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              Sunset cliffs
            </p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/85 uppercase">Photo</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GlassButtonGroup aria-label="Photo actions" material="clear" tint={0.3} size="sm" loop={false}>
              <GlassButtonGroupItem aria-label="Play" className={press}>
                <HugeiconsIcon icon={PlayIcon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem aria-label="Archive" className={press}>
                <HugeiconsIcon icon={ArchiveIcon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem aria-label="More" className={press}>
                <HugeiconsIcon icon={MoreHorizontalIcon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>

            <GlassButtonGroup aria-label="Export" material="clear" tint={0.3} size="sm" disabled>
              <GlassButtonGroupItem>Export</GlassButtonGroupItem>
              <GlassButtonGroupItem>Share</GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        </Stage>
      </Example>

      <TextAndDisabledExample />
    </Section>
  )
}
