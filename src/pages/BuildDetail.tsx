import { Link, useParams } from 'react-router-dom'
import { Empty, useLocalFlag, useTitle } from '../components/ui'
import { getBuild } from '../data/builds'
import { getProduct, lowestOffer } from '../data/catalog'
import { estimateFps, FPS_CPUS, FPS_GPUS } from '../data/fps'
import { STORES, storeById } from '../data/stores'
import { aud } from '../lib/format'

export function BuildDetail() {
  const { id = '' } = useParams()
  const build = getBuild(id)
  useTitle(build?.name ?? '装机')
  const likes = useLocalFlag('builds')

  if (!build) return <Empty title="这台装机不在册" text="回画廊再挑一台。" />

  const parts = build.partIds.map((partId) => getProduct(partId)).filter((item) => item != null)
  const total = parts.reduce((sum, part) => sum + (lowestOffer(part)?.price ?? 0), 0)
  const fps = estimateFps({ cpu: build.cpu, gpu: build.gpu, resolution: '1440p', preset: 'high' })
  const cpuName = FPS_CPUS.find((item) => item.id === build.cpu)?.name
  const gpuName = FPS_GPUS.find((item) => item.id === build.gpu)?.name

  return (
    <div className="space-y-8">
      <div className="text-sm text-mist">
        <Link to="/builds" className="hover:text-white">
          装机
        </Link>
        <span> / {build.name}</span>
      </div>
      <header className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="kicker">
            {build.author} · {build.city}
          </p>
          <h1 className="mt-2 text-4xl font-black">{build.name}</h1>
          <p className="mt-3 max-w-2xl text-mist">{build.tagline}</p>
          <p className="mt-2 text-sm text-mist">
            平台：{cpuName} + {gpuName}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={`/compare?build=${build.id}`} className="btn-primary">
              按此配置比价
            </Link>
            <button type="button" className="btn-ghost" onClick={() => likes.toggle(build.id)} aria-pressed={likes.liked(build.id)}>
              {likes.liked(build.id) ? '已喜欢' : '喜欢'} {likes.count(build.id, build.likes)}
            </button>
          </div>
        </div>
        <div className="tile p-5">
          <div className="text-sm text-mist">五店最低凑齐</div>
          <div className="grad-text font-mono text-4xl font-bold">{aud(total)}</div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white/5 p-3">
              <div className="text-xs text-mist">CPU 温度</div>
              <div className="font-mono text-2xl">{build.temps.cpu}°C</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <div className="text-xs text-mist">GPU 温度</div>
              <div className="font-mono text-2xl">{build.temps.gpu}°C</div>
            </div>
          </div>
          <p className="mt-3 text-xs text-mist">{build.temps.note}</p>
        </div>
      </header>

      <section>
        <h2 className="text-xl font-black">零件</h2>
        <div className="mt-3 space-y-2">
          {parts.map((part) => {
            const low = lowestOffer(part)
            return (
              <div key={part.id} className="tile-flat flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div>
                  <div className="text-xs text-mist">{part.brand}</div>
                  <Link to={`/compare/${part.id}`} className="font-bold hover:text-pink">
                    {part.name}
                  </Link>
                </div>
                <div className="text-right">
                  <div className="font-mono">{low ? aud(low.price) : '缺货'}</div>
                  <div className="text-xs text-aqua">{low ? storeById(low.store).name : ''}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section id="build-prices" className="tile-flat overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h2 className="text-xl font-black">整机在五家店要多少</h2>
            <p className="text-sm text-mist">一家店缺任何一件，就标成未凑齐。有货的金额仍然加总，方便你看差在哪。</p>
          </div>
          <Link to={`/compare?build=${build.id}`} className="btn-tiny">
            在比价页打开
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-mist">
              <tr className="border-y border-white/10">
                <th className="px-5 py-3 font-medium">零件</th>
                {STORES.map((store) => (
                  <th key={store.id} className="px-3 py-3 font-medium" style={{ color: store.color }}>
                    {store.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {parts.map((part) => (
                <tr key={part.id} className="border-b border-white/5">
                  <td className="px-5 py-3">{part.name}</td>
                  {STORES.map((store) => {
                    const offer = part.offers.find((item) => item.store === store.id)
                    const missing = !offer || offer.price == null || offer.stock === 'unknown'
                    const out = offer?.stock === 'out'
                    return (
                      <td key={store.id} className={`px-3 py-3 font-mono ${missing || out ? 'text-mist' : ''}`}>
                        {offer?.price != null ? aud(offer.price) : '未核实'}
                        {out ? ' 缺' : offer?.stock === 'low' ? ' 紧' : ''}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr className="row-low">
                <td className="px-5 py-4 font-bold">凑齐总价</td>
                {STORES.map((store) => {
                  let sum = 0
                  let missing = 0
                  for (const part of parts) {
                    const offer = part.offers.find((item) => item.store === store.id)
                    if (!offer || offer.price == null || offer.stock === 'out' || offer.stock === 'unknown') missing += 1
                    else sum += offer.price
                  }
                  return (
                    <td key={store.id} className="px-3 py-4 font-mono font-bold">
                      {missing ? `未凑齐` : aud(sum)}
                    </td>
                  )
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-black">1440p · 高画质 · 估算帧数</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fps.map((row) => (
            <div key={row.game.id} className="tile-flat p-4">
              <div className="text-sm text-mist">{row.game.zh}</div>
              <div className="font-mono text-2xl">{row.avg}</div>
              <div className="text-xs text-mist">{row.game.en}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-mist">估算值，不是实测。</p>
      </section>
    </div>
  )
}
