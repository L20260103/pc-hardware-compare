import { Link } from 'react-router-dom'
import { BUILDS } from '../data/builds'
import { getProduct, lowestOffer, PRODUCTS } from '../data/catalog'
import { estimateFps } from '../data/fps'
import { featuredDrops } from '../data/metrics'
import { CATEGORIES, storeById } from '../data/stores'
import { aud } from '../lib/format'
import { CategoryMark, Reveal, Spark, useTitle } from '../components/ui'

const MODULES = [
  { to: '/compare', en: 'COMPARE', zh: '全站比价', text: '品类、品牌和价格区间，五家店摊在同一张列表里。' },
  { to: '/trends', en: 'TRENDS', zh: '九十天走势', text: '每家店一条线，旁边标着均价和历史最低。' },
  { to: '/alerts', en: 'ALERTS', zh: '降价提醒', text: '写下目标价和邮箱。到价会在这台浏览器里亮起来。' },
  { to: '/fps', en: 'FPS', zh: '帧数查询', text: 'CPU、显卡、分辨率、画质，估算八款游戏能跑多少帧。' },
  { to: '/builds', en: 'BUILDS', zh: '装机分享', text: '零件、总价、温度和帧数。顺手把整机再比一次价。' },
]

export function Home() {
  useTitle('首页')
  const drops = featuredDrops(3)
  const showcase = BUILDS[0]
  const parts = showcase.partIds.map((id) => getProduct(id)).filter((item) => item != null)
  const priced = parts.map((part) => lowestOffer(part)?.price ?? null)
  const unverified = priced.filter((price) => price == null).length
  const total = priced.reduce<number>((sum, price) => sum + (price ?? 0), 0)
  const fps = estimateFps({ cpu: showcase.cpu, gpu: showcase.gpu, resolution: '1440p', preset: 'high' })
  const cyber = fps.find((row) => row.game.id === 'cyberpunk')
  const spotlight = ['gpu', 'cpu', 'ram', 'ssd'] as const

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <h1 className="text-4xl font-black leading-[1.08] sm:text-6xl">
            <span className="grad-text">同一件硬件</span>
            <br />
            五家店，一个最低价。
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-mist sm:text-lg">
            落日坞把 PC Case Gear、Scorptec、Mwave、Umart 和 JB Hi-Fi 的现货澳元价格放在一起。商品名保持英文，界面是简体中文。这里没有购物车，最低价旁边只有「前往店铺」。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/compare" className="btn-primary">
              开始比价
            </Link>
            <Link to="/fps" className="btn-ghost">
              估算帧数
            </Link>
            <Link to="/builds/sunset-flagship" className="btn-ghost">
              看旗舰装机
            </Link>
          </div>
          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3">
            {[
              ['追踪商品', String(PRODUCTS.length)],
              ['零售商', '5'],
              ['走势', '90 天'],
            ].map(([label, value]) => (
              <div key={label} className="tile-flat px-3 py-3">
                <dt className="text-xs text-mist">{label}</dt>
                <dd className="mt-1 font-mono text-xl text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={120}>
          <div className="tile relative min-h-[360px] p-6">
            <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-pink/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-6 h-40 w-40 rounded-full bg-aqua/20 blur-3xl" />
            <RigArt />
            {drops[0] && (
              <div className="relative mt-4">
                <p className="kicker">今夜最值钱的降价</p>
                <p className="mt-2 text-lg font-bold leading-snug">{drops[0].product.name}</p>
                <div className="mt-3 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-3xl">{drops[0].current != null ? aud(drops[0].current) : '—'}</div>
                    <div className="text-sm text-mist">相对 90 日均价 {drops[0].drop}%</div>
                  </div>
                  <Link to={`/compare/${drops[0].product.id}`} className="btn-tiny">
                    看五家报价
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="kicker">Drops</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">今夜降价</h2>
          </div>
          <Link to="/compare" className="text-sm text-aqua">
            全部商品
          </Link>
        </div>
        {drops.length === 0 && <p className="text-sm text-mist">还没有核对过的降价历史。</p>}
        <div className="grid gap-4 md:grid-cols-3">
          {drops.map((row, index) => {
            const offer = lowestOffer(row.product)
            return (
              <Reveal key={row.product.id} delay={index * 80}>
                <Link to={`/compare/${row.product.id}`} className="tile block h-full p-5">
                  <div className="flex items-center justify-between">
                    <CategoryMark category={row.product.category} />
                    <span className="pill pill-hot">-{row.drop}%</span>
                  </div>
                  <h3 className="mt-3 min-h-14 text-lg font-bold leading-snug">{row.product.name}</h3>
                  <Spark productId={row.product.id} />
                  <div className="mt-2 flex items-end justify-between">
                    <div className="font-mono text-2xl">{offer ? aud(offer.price) : '缺货'}</div>
                    <div className="text-right text-xs text-mist">
                      <div>{offer ? storeById(offer.store).name : ''}</div>
                      <div>均价 {row.average == null ? '未记录' : aud(row.average)}</div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section>
        <p className="kicker">Categories</p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">从品类进去</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          {spotlight.map((id, index) => {
            const meta = CATEGORIES.find((item) => item.id === id)!
            const count = PRODUCTS.filter((product) => product.category === id).length
            const wide = index === 0 || index === 3
            return (
              <Link
                key={id}
                to={`/compare?cat=${id}`}
                className={`tile group p-5 ${wide ? 'md:col-span-2' : ''} ${index === 0 ? 'md:row-span-2 min-h-56' : 'min-h-36'}`}
              >
                <div className="font-display text-xs font-bold tracking-[0.2em] text-mist">{meta.en}</div>
                <div className={`mt-3 font-black ${index === 0 ? 'text-4xl' : 'text-2xl'}`}>{meta.zh}</div>
                <p className="mt-2 max-w-xs text-sm text-mist">{meta.blurb}</p>
                <div className="mt-6 text-sm text-aqua">{count} 件在册</div>
              </Link>
            )
          })}
        </div>
      </section>

      <section>
        <p className="kicker">Modules</p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">五个入口</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((item) => (
            <Link key={item.to} to={item.to} className="tile p-5">
              <div className="font-display text-xs font-bold tracking-[0.18em] text-pink">{item.en}</div>
              <h3 className="mt-2 text-xl font-black">{item.zh}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="tile grid gap-6 overflow-hidden p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
        <div>
          <p className="kicker">Showcase · {showcase.city}</p>
          <h2 className="mt-2 text-3xl font-black">{showcase.name}</h2>
          <p className="mt-3 text-mist">{showcase.tagline}</p>
          <ul className="mt-5 space-y-1.5 text-sm text-white/90">
            {parts.map((part) => (
              <li key={part.id} className="flex justify-between gap-4 border-b border-white/5 py-1.5">
                <span>{part.name}</span>
                <span className="shrink-0 font-mono text-mist">{lowestOffer(part) ? aud(lowestOffer(part)!.price) : '未核实'}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/30 p-5">
          <div>
            <div className="text-sm text-mist">已核实现货合计</div>
            <div className="mt-1 font-mono text-4xl">{aud(total)}</div>
            {unverified > 0 && <p className="mt-1 text-xs text-mist">{unverified} 件价格未核实，不计入</p>}
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <Stat label="CPU" value={`${showcase.temps.cpu}°C`} />
              <Stat label="GPU" value={`${showcase.temps.gpu}°C`} />
              <Stat label="赛博朋克" value={cyber ? `${cyber.avg}` : '—'} />
            </div>
            <p className="mt-3 text-xs text-mist">帧数为 1440p 高画质估算，温度为负载读数。</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/builds/${showcase.id}`} className="btn-primary">
              打开这台装机
            </Link>
            <Link to={`/compare?build=${showcase.id}`} className="btn-ghost">
              按此配置比价
            </Link>
          </div>
        </div>
      </section>

      <section className="tile-flat flex flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-black">品类降价周报</h2>
          <p className="mt-1 text-sm text-mist">订阅保存在这台浏览器里。</p>
        </div>
        <Link to="/alerts" className="btn-primary">
          去设定提醒
        </Link>
      </section>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 px-2 py-2">
      <div className="text-xs text-mist">{label}</div>
      <div className="font-mono text-lg">{value}</div>
    </div>
  )
}

function RigArt() {
  return (
    <svg viewBox="0 0 360 180" className="relative w-full" role="img" aria-label="抽象机箱插画">
      <defs>
        <linearGradient id="rig" x1="20" y1="10" x2="340" y2="170">
          <stop stopColor="#c084fc" />
          <stop offset="0.4" stopColor="#ff4d9a" />
          <stop offset="0.72" stopColor="#ff8a5b" />
          <stop offset="1" stopColor="#2ee6d6" />
        </linearGradient>
      </defs>
      <rect x="78" y="18" width="150" height="146" rx="16" fill="#0c0714" stroke="url(#rig)" strokeWidth="2" />
      <rect x="96" y="36" width="86" height="28" rx="6" fill="none" stroke="#ff4d9a" strokeOpacity="0.8" />
      <rect x="96" y="74" width="114" height="52" rx="8" fill="rgba(255,77,154,0.08)" stroke="#ff8a5b" />
      <circle cx="196" cy="48" r="10" fill="none" stroke="#2ee6d6" />
      <path d="M248 48h70M248 100h54" stroke="url(#rig)" strokeWidth="3" strokeLinecap="round" />
      <rect x="300" y="36" width="36" height="24" rx="6" fill="none" stroke="#c084fc" />
      <rect x="286" y="88" width="50" height="24" rx="6" fill="none" stroke="#2ee6d6" />
    </svg>
  )
}
