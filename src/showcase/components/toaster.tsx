import { GlassButton } from '@/components/liquid-glass'
import {
  GlassToast,
  GlassToastAction,
  GlassToastDescription,
  GlassToastTitle,
  GlassToaster,
  createToaster,
  toast,
} from '@/components/liquid-glass/glass-toast'
import { ToasterDefault } from '../Defaults'
import { Example, Section, Stage, wait } from '../ui'

const uploads = createToaster()
const activity = createToaster()

type ActivityData = { initials?: string }

export function ToasterSection() {
  return (
    <Section
      id="toaster"
      index="20"
      kicker="Arrive"
      title="GlassToaster"
      defaultExample={<ToasterDefault />}
    >
      <Example label="Toast types" onReset={() => toast.dismiss()}>
        <Stage className="max-w-md"
          glow="cyan"
          innerClassName="relative flex flex-col items-center justify-center gap-5 px-6 py-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <GlassButton
              material="tinted"
              className="bg-emerald-600 text-white"
              onClick={() => toast.success('Changes saved', { description: 'Friday, 10:00' })}
            >
              Success
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-sky-600 text-white"
              onClick={() => toast.info('Synced', { description: '3 devices updated' })}
            >
              Info
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-amber-500 text-neutral-950"
              onClick={() => toast.warning('Storage almost full')}
            >
              Warning
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-rose-600 text-white"
              onClick={() => toast.error('Failed to send', { description: 'Check your connection.' })}
            >
              Error
            </GlassButton>
          </div>
          <GlassButton
            onClick={() =>
              toast('Message archived', {
                action: { label: 'Undo', onAction: () => toast.success('Message restored') },
              })
            }
          >
            With action
          </GlassButton>
        </Stage>
      </Example>

      <Example label="Promise" onReset={() => toast.dismiss()}>
        <Stage
          className="max-w-sm"
          glow="emerald"
          innerClassName="relative flex min-h-[180px] flex-col items-center justify-center gap-4 px-6 py-10"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
            Loading to success
          </p>
          <GlassButton
            material="tinted"
            className="bg-emerald-600 text-white"
            onClick={() =>
              toast.promise(wait(1600), {
                loading: { title: 'Saving changes…', description: 'Syncing to the cloud' },
                success: { title: 'Changes saved', description: 'Synced just now' },
                error: { title: 'Could not save', description: 'Check your connection.' },
              })
            }
          >
            Save changes
          </GlassButton>
        </Stage>
      </Example>

      <Example label="Second queue" onReset={() => uploads.dismiss()}>
        <Stage
          className="max-w-sm"
          glow="blue"
          innerClassName="relative flex flex-col items-center justify-center gap-4 px-6 py-10"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
            Bottom left
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <GlassButton
              material="tinted"
              className="bg-sky-600 text-white"
              onClick={() =>
                uploads.loading('Uploading 3 files', {
                  description: '12.4 MB of 40 MB',
                  duration: 6000,
                })
              }
            >
              Upload
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-emerald-600 text-white"
              onClick={() => uploads.success('Upload complete', { description: '3 files added to Library' })}
            >
              Complete
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-rose-600 text-white"
              onClick={() =>
                uploads.error('Upload failed', { description: 'Check your connection and try again.' })
              }
            >
              Fail
            </GlassButton>
          </div>
          <GlassToaster
            toaster={uploads}
            side="bottom"
            align="start"
            maxVisible={3}
            gather={false}
            title="Uploads"
          />
        </Stage>
      </Example>

      <Example label="Custom render" onReset={() => activity.dismiss()}>
        <Stage
          className="max-w-sm"
          glow="violet"
          innerClassName="relative flex flex-col items-center justify-center gap-4 px-6 py-10"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
            Bottom right
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <GlassButton
              material="tinted"
              className="bg-fuchsia-600 text-white"
              onClick={() =>
                activity({
                  title: 'Ava joined the board',
                  description: 'Design team · just now',
                  data: { initials: 'AV' },
                  action: { label: 'View' },
                })
              }
            >
              Ava joins
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-indigo-600 text-white"
              onClick={() =>
                activity({
                  title: 'New comment on Aurora',
                  description: 'Mika: Love the glow.',
                  data: { initials: 'MK' },
                  action: { label: 'Reply' },
                })
              }
            >
              New comment
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-teal-600 text-white"
              onClick={() =>
                activity({
                  title: 'File shared',
                  description: 'brand-guide.pdf · 4.2 MB',
                  data: { initials: 'JL' },
                  action: { label: 'Open' },
                })
              }
            >
              File shared
            </GlassButton>
          </div>
          <GlassToaster toaster={activity} side="bottom" align="end" title="Activity">
            {(item) => {
              const { initials = 'AL' } = (item.data ?? {}) as ActivityData
              return (
                <GlassToast
                  icon={
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#a855f7,#0ea5e9)] text-[10px] font-bold text-white">
                      {initials}
                    </span>
                  }
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5 py-0.5">
                    <GlassToastTitle />
                    <GlassToastDescription />
                  </div>
                  <GlassToastAction />
                </GlassToast>
              )
            }}
          </GlassToaster>
        </Stage>
      </Example>
    </Section>
  )
}
