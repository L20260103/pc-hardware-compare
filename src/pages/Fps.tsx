import { useMemo, useState, type ReactNode } from 'react'
import { useTitle } from '../components/ui'
import {
  estimateFps,
  FPS_CPUS,
  FPS_GPUS,
  fpsTone,
  PRESETS,
  RESOLUTIONS,
  type FpsCpuId,
  type FpsGpuId,
  type Preset,
  type Resolution,
} from '../data/fps'

const TONE = {
  great: 'text-aqua',
  ok: 'text-ember',
  low: 'text-pink',
}

export function Fps() {
  useTitle('帧数')
  const [cpu, setCpu] = useState<FpsCpuId>('9950x3d')
  const [gpu, setGpu] = useState<FpsGpuId>('5080')
  const [resolution, setResolution] = useState<Resolution>('1440p')
  const [preset, setPreset] = useState<Preset>('high')
  const rows = useMemo(() => estimateFps({ cpu, gpu, resolution, preset }), [cpu, gpu, resolution, preset])
  const presetLabel = PRESETS.find((item) => item.id === preset)?.label

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">FPS lookup</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">这套平台，大概多少帧</h1>
        <p className="mt-2 max-w-2xl text-mist">
          选 CPU、显卡、分辨率和预设。下面八款游戏的数字是估算，不是实测，也没有把你的内存时序算进去。光追一档按质量档超分辨率估计，其余预设按原生分辨率估计。
        </p>
      </header>

      <div className="tile-flat grid gap-4 p-4 md:grid-cols-4">
        <Field label="CPU">
          <select className="field" value={cpu} onChange={(event) => setCpu(event.target.value as FpsCpuId)}>
            {FPS_CPUS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="GPU">
          <select className="field" value={gpu} onChange={(event) => setGpu(event.target.value as FpsGpuId)}>
            {FPS_GPUS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="分辨率">
          <select className="field" value={resolution} onChange={(event) => setResolution(event.target.value as Resolution)}>
            {RESOLUTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="预设">
          <select className="field" value={preset} onChange={(event) => setPreset(event.target.value as Preset)}>
            {PRESETS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <p className="text-sm text-mist">
        {FPS_CPUS.find((item) => item.id === cpu)?.name} + {FPS_GPUS.find((item) => item.id === gpu)?.name} · {resolution} · {presetLabel} · 估算值
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((row) => {
          const tone = fpsTone(row.avg)
          const width = Math.min(100, Math.round((row.avg / 360) * 100))
          return (
            <article key={row.game.id} className="tile-flat p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold">{row.game.zh}</h2>
                  <p className="text-sm text-mist">{row.game.en}</p>
                </div>
                <div className="text-right">
                  <div className={`font-mono text-3xl font-bold ${TONE[tone]}`}>{row.avg}</div>
                  <div className="text-xs text-mist">平均帧 · 1% {row.low}</div>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${width}%`,
                    background: 'linear-gradient(90deg, #c084fc, #ff4d9a, #ff8a5b)',
                  }}
                />
              </div>
            </article>
          )
        })}
      </div>
      <p className="text-xs text-mist">青色 ≥144，橙色 ≥60，粉色低于 60。演示数据 / demo data。</p>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm text-mist">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  )
}
