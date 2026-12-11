import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { SwitchDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

export function SwitchSection() {
  const [notifications, setNotifications] = useState(true)
  const [sounds, setSounds] = useState(false)
  const [offline, setOffline] = useState(true)

  const [compact, setCompact] = useState(true)
  const [standard, setStandard] = useState(true)
  const [comfortable, setComfortable] = useState(false)

  const [master, setMaster] = useState(true)
  const [banners, setBanners] = useState(true)
  const [mentions, setMentions] = useState(true)
  const [weekly, setWeekly] = useState(false)

  const [wifi, setWifi] = useState(true)
  const [roaming, setRoaming] = useState(false)
  const [battery, setBattery] = useState(true)

  return (
    <Section
      id="switch"
      index="13"
      kicker="Flip"
      title="Switch"
      defaultExample={<SwitchDefault />}
    >
      <Example
        label="Dependent"
        note="master disables children"
        onReset={() => {
          setMaster(true)
          setBanners(true)
          setMentions(true)
          setWeekly(false)
        }}
      >
        <Stage className="max-w-xs" glow="violet" innerClassName="relative flex flex-col items-center px-6 py-12">
          <div className="flex w-full flex-col gap-6">
            <Switch
              label="Allow notifications"
              description="Master switch for this device"
              checked={master}
              onChange={setMaster}
              color="#a78bfa"
            />
            <div className="flex flex-col gap-6 border-l border-white/10 pl-5">
              <Switch
                name="banners"
                color="#38bdf8"
                label="Banners"
                description="Alerts at the top of the screen"
                checked={banners}
                onChange={setBanners}
                disabled={!master}
              />
              <Switch
                name="mentions"
                color="#f472b6"
                label="Mentions"
                description="When someone tags you"
                checked={mentions}
                onChange={setMentions}
                disabled={!master}
              />
              <Switch
                name="weekly-summary"
                color="#34d399"
                label="Weekly summary"
                description="A recap every Monday"
                checked={weekly}
                onChange={setWeekly}
                disabled={!master}
              />
            </div>
          </div>
        </Stage>
      </Example>

      <Example
        label="Compact list"
        note="Label left, one locked"
        onReset={() => {
          setWifi(true)
          setRoaming(false)
          setBattery(true)
        }}
      >
        <Stage
          className="w-full max-w-xs"
          glow="emerald"
          innerClassName="relative flex min-h-[260px] flex-col justify-center px-4 py-5"
        >
          <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center px-4 py-3 [&>div]:w-full [&>div]:justify-between">
              <Switch
                label="Sync over Wi-Fi"
                description="Photos and files"
                labelSide="left"
                size="sm"
                color="#34d399"
                checked={wifi}
                onChange={setWifi}
              />
            </div>
            <div className="flex items-center px-4 py-3 [&>div]:w-full [&>div]:justify-between">
              <Switch
                label="Data roaming"
                description="Charges may apply"
                labelSide="left"
                size="sm"
                color="#22d3ee"
                checked={roaming}
                onChange={setRoaming}
              />
            </div>
            <div className="flex items-center px-4 py-3 [&>div]:w-full [&>div]:justify-between">
              <Switch
                label="Battery saver"
                description="Locked by your plan"
                labelSide="left"
                size="sm"
                checked={battery}
                onChange={setBattery}
                disabled
              />
            </div>
          </div>
        </Stage>
      </Example>

      <Example
        label="Settings"
        onReset={() => {
          setNotifications(true)
          setSounds(false)
          setOffline(true)
        }}
      >
        <Stage className="max-w-xs" glow="violet" innerClassName="relative flex flex-col items-center px-6 py-12">
          <div className="flex w-full max-w-md flex-col gap-7">
            <Switch
              label="Notifications"
              description="Banners, sounds and icon badges"
              checked={notifications}
              onChange={setNotifications}
            />
            <Switch
              label="Interface sounds"
              description="Clicks and confirmations"
              checked={sounds}
              onChange={setSounds}
              color="#f472b6"
            />
            <Switch
              label="Offline mode"
              description="Keeps your library available offline"
              checked={offline}
              onChange={setOffline}
              disabled
            />
          </div>
        </Stage>
      </Example>

      <Example
        label="Sizes and label side"
        note="labelSide left"
        onReset={() => {
          setCompact(true)
          setStandard(true)
          setComfortable(false)
        }}
      >
        <Stage className="max-w-xs" glow="cyan" innerClassName="relative flex flex-col items-center px-6 py-12">
          <div className="flex w-full flex-col items-end gap-7">
            <Switch
              label="Compact"
              description="Dense lists"
              labelSide="left"
              size="sm"
              checked={compact}
              onChange={setCompact}
            />
            <Switch
              label="Standard"
              description="Settings rows"
              labelSide="left"
              size="md"
              checked={standard}
              onChange={setStandard}
            />
            <Switch
              label="Comfortable"
              description="Touch targets"
              labelSide="left"
              size="lg"
              checked={comfortable}
              onChange={setComfortable}
            />
          </div>
        </Stage>
      </Example>
    </Section>
  )
}
