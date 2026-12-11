import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { LayoutGridIcon } from '@hugeicons/core-free-icons'
import { Field, FieldLabel } from '@ui-sdk/react/field'

import { GlassButton } from '@/components/liquid-glass'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { toast } from '@/components/liquid-glass/glass-toast'
import { InputDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

function ValidationDemo() {
  const [handle, setHandle] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [errorOpen, setErrorOpen] = useState(false)

  return (
    <Stage className="w-full" glow="rose" innerClassName="relative px-6 py-12">
      <form
        className="w-full"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          const next = handle.trim().length < 3
          setInvalid(next)
          if (!next) setErrorOpen(false)
        }}
      >
        <Field name="handle" invalid={invalid}>
          <FieldLabel>Handle</FieldLabel>
          <GlassInput
            value={handle}
            onValueChange={(next) => {
              setHandle(next)
              if (invalid && next.trim().length >= 3) {
                setInvalid(false)
                setErrorOpen(false)
              }
            }}
            placeholder="aurora"
            clearLabel="Clear handle"
            shake
            className="w-full"
          />
          {invalid && (
            <GlassInputError match={true} hideAfter={0} onShownChange={setErrorOpen}>
              Handles need at least 3 characters.
            </GlassInputError>
          )}
        </Field>
        <div
          className={`transition-[margin] duration-300 ease-out motion-reduce:transition-none ${
            errorOpen ? 'mt-12' : 'mt-7'
          }`}
        >
          <GlassButton type="submit" size="md">
            Validate handle
          </GlassButton>
        </div>
      </form>
    </Stage>
  )
}

export function InputSection() {
  return (
    <Section
      id="input"
      index="11"
      kicker="Type"
      title="GlassInput"
      defaultExample={<InputDefault />}
    >
      <Example label="Sizes and adornments" className="w-full max-w-sm" resettable>
        <Stage
          className="w-full"
          glow="blue"
          innerClassName="relative flex flex-col gap-5 px-6 py-10"
        >
          <Field name="workspace-small">
            <FieldLabel>Small</FieldLabel>
            <GlassInput
              size="sm"
              start={<HugeiconsIcon icon={LayoutGridIcon} />}
              defaultValue="atlas"
              placeholder="Search workspace"
              clearable={false}
              className="w-full"
            />
          </Field>
          <Field name="workspace-medium">
            <FieldLabel>Medium</FieldLabel>
            <GlassInput
              size="md"
              start={<HugeiconsIcon icon={LayoutGridIcon} />}
              defaultValue="aurora"
              placeholder="Search workspace"
              clearLabel="Clear workspace"
              className="w-full"
            />
          </Field>
          <Field name="workspace-large">
            <FieldLabel>Large</FieldLabel>
            <GlassInput
              size="lg"
              start={<HugeiconsIcon icon={LayoutGridIcon} />}
              defaultValue="aurora.app"
              placeholder="Search workspace"
              clearLabel="Clear workspace"
              material="tinted"
              className="w-full bg-sky-400/20"
            />
          </Field>
        </Stage>
      </Example>

      <Example label="Read-only and disabled" className="w-full max-w-sm" resettable>
        <Stage
          className="w-full"
          glow="violet"
          innerClassName="relative flex flex-col gap-4 px-6 py-9"
        >
          <Field name="billing-email">
            <FieldLabel>Billing email</FieldLabel>
            <GlassInput
              type="email"
              defaultValue="finance@aurora.studio"
              start={<HugeiconsIcon icon={LayoutGridIcon} />}
              clearLabel="Clear billing email"
              className="w-full"
            />
          </Field>
          <Field name="workspace-id">
            <FieldLabel>Workspace ID</FieldLabel>
            <GlassInput
              defaultValue="ws_2048"
              readOnly
              clearable={false}
              start="id_"
              className="w-full"
            />
          </Field>
          <Field name="team-domain">
            <FieldLabel>Team domain</FieldLabel>
            <GlassInput
              defaultValue="aurora.app"
              disabled
              clearable={false}
              start="https://"
              className="w-full"
            />
          </Field>
        </Stage>
      </Example>

      <Example label="Subscribe form" className="w-full max-w-xl" resettable>
        <Stage
          className="w-full max-w-xl"
          glow="cyan"
          innerClassName="relative flex justify-center px-6 py-12"
        >
          <form
            className="w-full max-w-lg"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              toast.success('Subscription confirmed', {
                description: String(data.get('email') ?? 'All set.'),
              })
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <GlassInput
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  clearLabel="Clear email"
                  size="lg"
                />
                <GlassInputError match="valueMissing">Enter your email.</GlassInputError>
                <GlassInputError match="typeMismatch">
                  That email does not look valid.
                </GlassInputError>
              </Field>
              <Field name="site">
                <FieldLabel>Site</FieldLabel>
                <GlassInput
                  type="text"
                  placeholder="aurora"
                  start="https://"
                  end=".com"
                  clearLabel="Clear site"
                  size="lg"
                />
              </Field>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GlassButton
                type="submit"
                size="lg"
                material="tinted"
                className="bg-blue-600 text-white"
              >
                Subscribe
              </GlassButton>
            </div>
          </form>
        </Stage>
      </Example>

      <Example label="Custom validation" className="w-full max-w-sm" resettable>
        <ValidationDemo />
      </Example>
    </Section>
  )
}
