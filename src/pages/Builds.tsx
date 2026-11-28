import { Link } from 'react-router-dom'
import { useLocalFlag, useTitle } from '../components/ui'
import { BUILDS, type PcBuild } from '../data/builds'
import { getProduct, lowestOffer } from '../data/catalog'
import { estimateFps } from '../data/fps'
import { aud } from '../lib/format'

const THEME: Record<PcBuild['theme'], string> = {
  sunset: 'from-pink/30 via-ember/10 to-transparent',
  violet: 'from-violet/30 via-pink/10 to-transparent',
  aqua: 'from-aqua/25 via-violet/10 to-transparent',
  ember: 'from-ember/30 via-pink/10 to-transparent',
}

function money(build: PcBuild) {
  return build.partIds.reduce((sum, id) => {
    const product = getProduct(id)
    return sum + (product ? (lowestOffer(product)?.price ?? 0) : 0)
  }, 0)
}

function headlineFps(build: PcBuild) {
  return estimateFps({ cpu: build.cpu, gpu: build.gpu, resolution: '1440p', preset: 'high' }).find((row) => row.game.id === 'cyberpunk')
}

export function Builds() {
  useTitle('装机')
  const likes = useLocalFlag('builds')

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Build gallery</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">别人的机箱，你的比价</h1>
        <p className="mt-2 max-w-2xl text-mist">每台配置都标了零件、按五店最低价加总的澳元、1440p 高画质估算帧数和演示温度。喜欢只记在这台浏览器。</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {BUILDS.map((build) => {
          const fps = headlineFps(build)
          return (
            <article key={build.id} className="tile overflow-hidden">
              <div className={`bg-gradient-to-br ${THEME[build.theme]} px-5 py-5`}>
                <div className="flex items-center justify-between text-xs text-mist">
                  <span>{build.featured ? '橱窗机' : '社区配置'}</span>
                  <span>
                    {build.author} · {build.city}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-black">{build.name}</h2>
                <p className="mt-2 text-sm text-mist">{build.tagline}</p>
              </div>
              <div className="grid grid-cols-4 gap-2 px-5 py-4 text-sm">
                <Metric label="总价" value={aud(money(build))} />
                <Metric label="赛博朋克" value={fps ? `${fps.avg}` : '—'} />
                <Metric label="CPU" value={`${build.temps.cpu}°`} />
                <Metric label="GPU" value={`${build.temps.gpu}°`} />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 pb-5">
                <button type="button" className="btn-tiny" onClick={() => likes.toggle(build.id)} aria-pressed={likes.liked(build.id)}>
                  {likes.liked(build.id) ? '已喜欢' : '喜欢'} {likes.count(build.id, build.likes)}
                </button>
                <div className="flex gap-2">
                  <Link to={`/compare?build=${build.id}`} className="btn-tiny">
                    比价
                  </Link>
                  <Link to={`/builds/${build.id}`} className="btn-primary !px-4 !py-2 text-sm">
                    详情
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <p className="text-xs text-mist">总价为各零件当前最低现货之和。帧数与温度为演示数据 / demo data。</p>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-mist">{label}</div>
      <div className="font-mono text-base">{value}</div>
    </div>
  )
}
