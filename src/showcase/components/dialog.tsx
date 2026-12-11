import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import { toast } from '@/components/liquid-glass/glass-toast'
import { DialogDefault } from '../Defaults'
import { Example, Section, Stage, wait } from '../ui'

const publishChanges = async () => {
  await wait(1200)
  toast.success('Changes published')
}

export function DialogSection() {
  return (
    <Section
      id="dialog"
      index="18"
      kicker="Rise"
      title="GlassDialog"
      defaultExample={<DialogDefault />}
    >
      <Example label="Confirm and alert">
        <Stage
          className="w-full max-w-sm"
          glow="violet"
          innerClassName="relative flex flex-wrap items-center justify-center gap-4 px-6 py-12"
        >
          <GlassDialog>
            <GlassDialogTrigger size="lg">Archive board</GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>Archive this board?</GlassDialogTitle>
              <GlassDialogDescription>
                It leaves the sidebar. You can bring it back from Settings.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => toast.success('Board archived')}>
                  Archive
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>

          <GlassDialog alert>
            <GlassDialogTrigger size="lg" material="tinted" className="bg-rose-600 text-white">
              Delete project
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogIcon>
                <HugeiconsIcon icon={Delete02Icon} />
              </GlassDialogIcon>
              <GlassDialogTitle>Delete “Aurora”?</GlassDialogTitle>
              <GlassDialogDescription>
                The board and its 42 tasks will be removed. This cannot be undone.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => toast.error('Project deleted')}>
                  Delete
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </Stage>
      </Example>

      <Example label="Destructive confirm">
        <Stage
          className="w-full max-w-sm"
          glow="rose"
          innerClassName="relative flex items-center justify-center px-6 py-5"
        >
          <GlassDialog alert>
            <GlassDialogTrigger
              size="lg"
              material="tinted"
              icon={<HugeiconsIcon icon={Delete02Icon} />}
              className="bg-rose-600 text-white"
            >
              Remove member
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogIcon>
                <HugeiconsIcon icon={Delete02Icon} />
              </GlassDialogIcon>
              <GlassDialogTitle>Remove Alex from the board?</GlassDialogTitle>
              <GlassDialogDescription>
                Alex loses access to every task and file here. This cannot be undone.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => toast.success('Member removed')}>
                  Remove
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </Stage>
      </Example>

      <Example label="Unsaved changes">
        <Stage
          className="w-full max-w-sm"
          glow="amber"
          innerClassName="relative flex flex-wrap items-center justify-center gap-4 px-6 py-12"
        >
          <GlassDialog alert>
            <GlassDialogTrigger
              size="lg"
              material="tinted"
              className="bg-amber-500 text-neutral-950"
            >
              Close editor
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>Save changes before closing?</GlassDialogTitle>
              <GlassDialogDescription>
                Your edits to the weekly notes will be lost if you close without saving.
              </GlassDialogDescription>
              <GlassDialogFooter stack>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose
                  variant="destructive"
                  onClick={() => toast.error('Changes discarded')}
                >
                  Don't save
                </GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => toast.success('Draft saved')}>
                  Save
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </Stage>
      </Example>

      <Example label="Async action">
        <Stage
          className="w-full max-w-sm"
          glow="emerald"
          innerClassName="relative flex flex-wrap items-center justify-center gap-4 px-6 py-12"
        >
          <GlassDialog>
            <GlassDialogTrigger
              size="lg"
              material="tinted"
              className="bg-emerald-600 text-white"
            >
              Publish changes
            </GlassDialogTrigger>
            <GlassDialogContent dim={0.45} tint={0.5}>
              <GlassDialogTitle>Publish these changes?</GlassDialogTitle>
              <GlassDialogDescription>
                The board updates for everyone as soon as this finishes.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose variant="solid" action={publishChanges}>
                  Publish
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </Stage>
      </Example>
    </Section>
  )
}
