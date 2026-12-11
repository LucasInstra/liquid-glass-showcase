import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

import { SliderDefault } from '../Defaults'
import { Example, Section, Stage } from '../ui'

export function SliderSection() {
  const [volume, setVolume] = useState(60)
  const [brightness, setBrightness] = useState(40)
  const [zoom, setZoom] = useState(25)
  const [depth, setDepth] = useState(70)
  const [warmth, setWarmth] = useState(55)
  const [exposure, setExposure] = useState(40)

  return (
    <Section
      id="slider"
      index="12"
      kicker="Slide"
      title="RangeSlider"
      defaultExample={<SliderDefault />}
    >
      <Example
        label="Volume and brightness"
        className="w-full max-w-md"
        onReset={() => {
          setVolume(60)
          setBrightness(40)
        }}
      >
        <Stage className="max-w-md" glow="emerald" innerClassName="relative flex flex-col items-center px-6 py-12">
          <div className="flex w-full max-w-sm flex-col gap-10">
            <RangeSlider label="Volume" value={volume} onChange={setVolume} size="lg" />
            <RangeSlider
              label="Brightness"
              value={brightness}
              onChange={setBrightness}
              size="lg"
              color="#34d399"
              startIcon="none"
              endIcon="none"
            />
          </div>
          <p className="mt-8 font-mono text-[11px] text-white/60">
            volume {volume} · brightness {brightness}
          </p>
        </Stage>
      </Example>

      <Example
        label="Colours and icons"
        className="w-full max-w-md"
        onReset={() => {
          setWarmth(55)
          setExposure(40)
        }}
      >
        <Stage
          className="max-w-md"
          glow="amber"
          innerClassName="relative flex flex-col items-center px-6 py-12"
        >
          <div className="flex w-full max-w-sm flex-col gap-10">
            <RangeSlider
              label="Warmth"
              value={warmth}
              onChange={setWarmth}
              size="lg"
              color="#f59e0b"
              startIcon="moon"
              endIcon="sun"
            />
            <RangeSlider
              label="Exposure"
              value={exposure}
              onChange={setExposure}
              size="lg"
              color="#818cf8"
              startIcon="minus"
              endIcon="plus"
            />
          </div>
          <p className="mt-8 font-mono text-[11px] text-white/60">
            warmth {warmth} · exposure {exposure}
          </p>
        </Stage>
      </Example>

      <Example label="Stepped" className="w-full max-w-sm" onReset={() => setZoom(25)}>
        <Stage glow="violet" innerClassName="relative flex flex-col items-center px-6 py-10">
          <RangeSlider
            label="Zoom"
            min={0}
            max={100}
            step={5}
            showValue
            size="sm"
            value={zoom}
            onChange={setZoom}
          />
          <p className="mt-7 font-mono text-[11px] text-white/60">step 5 · zoom {zoom}%</p>
        </Stage>
      </Example>

      <Example label="Clear lens" className="w-full max-w-sm" onReset={() => setDepth(70)}>
        <Stage glow="cyan" innerClassName="relative flex flex-col items-center px-6 py-12">
          <RangeSlider
            label="Depth"
            value={depth}
            onChange={setDepth}
            size="xl"
            restFrost={0}
            lensScale={0.6}
            refraction={55}
            startIcon="sun"
            endIcon="moon"
          />
          <p className="mt-8 font-mono text-[11px] text-white/60">
            restFrost 0 · lensScale 0.6 · refraction 55
          </p>
        </Stage>
      </Example>
    </Section>
  )
}
