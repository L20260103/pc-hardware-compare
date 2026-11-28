import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getBuild } from '../data/builds'
import { brandsFor, getProduct, lowestOffer, PRODUCTS } from '../data/catalog'
import { priceStats } from '../data/metrics'
import { CATEGORIES, STORES, storeById } from '../data/stores'
import type { Category } from '../data/types'
import { aud } from '../lib/format'
import { CategoryMark, Empty, Spark, useTitle } from '../components/ui'

const PRICE_BANDS = [
  { id: 'any', label: '不限' },
  { id: '500', label: '≤ $500' },
  { id: '1500', label: '$500–1500' },
  { id: '3000', label: '$1500–3000' },
  { id: '3000p', label: '$3000+' },
]

type SortKey = 'price' | 'drop' | 'name'

function inBand(price: number, band: string) {
  if (band === '500') return price <= 500
  if (band === '1500') return price > 500 && price <= 1500
  if (band === '3000') return price > 1500 && price <= 3000
  if (band === '3000p') return price > 3000
  return true
}

export function Compare() {
  useTitle('比价')
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? 'all'
  const brand = params.get('brand') ?? 'all'
  const band = params.get('band') ?? 'any'
  const q = params.get('q') ?? ''
  const sort = (params.get('sort') as SortKey) || 'price'
  const stocked = params.get('stock') === '1'
  const buildId = params.get('build')
  const build = buildId ? getBuild(buildId) : undefined

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === 'any') next.delete(key)
    else next.set(key, value)
    if (key === 'cat') next.delete('brand')
    setParams(next)
  }

  const rows = useMemo(() => {
    const buildIds = build ? new Set(build.partIds) : null
    return PRODUCTS.map((product) => ({ product, stats: priceStats(product), low: lowestOffer(product) }))
      .filter((row) => (buildIds ? buildIds.has(row.product.id) : true))
      .filter((row) => (cat === 'all' || buildIds ? true : row.product.category === cat))
      .filter((row) => (brand === 'all' || buildIds ? true : row.product.brand === brand))
      .filter((row) => {
        if (!q.trim() || buildIds) return true
        const hay = `${row.product.name} ${row.product.brand} ${row.product.summary}`.toLowerCase()
        return hay.includes(q.trim().toLowerCase())
      })
      .filter((row) => (stocked ? row.low != null : true))
      .filter((row) => {
        if (buildIds || band === 'any') return true
        if (!row.low) return false
        return inBand(row.low.price, band)
      })
      .sort((a, b) => {
        if (sort === 'name') return a.product.name.localeCompare(b.product.name)
        if (sort === 'drop') return b.stats.drop - a.stats.drop
        return (a.low?.price ?? 999999) - (b.low?.price ?? 999999)
      })
  }, [band, brand, build, cat, q, sort, stocked])

  const brands = brandsFor(cat === 'all' ? undefined : cat)
  const buildParts = build ? build.partIds.map((id) => getProduct(id)).filter((item) => item != null) : []

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Price compare</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">五家店，一张列表</h1>
        <p className="mt-2 max-w-2xl text-mist">按品类、品牌和价格筛。点进商品看每一家的澳元现货，再决定要不要跳去那家店。</p>
      </header>

      {build && (
        <div className="tile-flat space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="kicker">Build</p>
              <h2 className="text-xl font-black">正在为「{build.name}」比价</h2>
              <p className="text-sm text-mist">{build.author} · {build.city}</p>
            </div>
            <button type="button" className="btn-tiny" onClick={() => setParam('build', '')}>
              退出装机视图
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-5">
            {STORES.map((store) => {
              let sum = 0
              let missing = 0
              for (const part of buildParts) {
                const offer = part.offers.find((item) => item.store === store.id)
                if (!offer || offer.price == null || offer.stock === 'out' || offer.stock === 'unknown') missing += 1
                else sum += offer.price
              }
              return (
                <div key={store.id} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-sm" style={{ color: store.color }}>
                    {store.name}
                  </div>
                  <div className="mt-1 font-mono text-lg">{missing ? '未凑齐' : aud(sum)}</div>
                  <div className="text-xs text-mist">{missing ? `未计入 ${missing} 件 · 已核实 ${aud(sum)}` : '八件都有货'}</div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!build && (
        <div className="tile-flat space-y-4 p-4">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="chip" data-on={cat === 'all'} onClick={() => setParam('cat', 'all')}>
              全部
            </button>
            {CATEGORIES.map((item) => (
              <button key={item.id} type="button" className="chip" data-on={cat === item.id} onClick={() => setParam('cat', item.id)}>
                {item.zh}
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_160px_160px_auto]">
            <input
              className="field"
              value={q}
              placeholder="搜索 RTX 5080、9950X3D、9100 PRO…"
              onChange={(event) => setParam('q', event.target.value)}
              aria-label="搜索商品"
            />
            <select className="field" value={brand} aria-label="品牌" onChange={(event) => setParam('brand', event.target.value)}>
              <option value="all">全部品牌</option>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select className="field" value={sort} aria-label="排序" onChange={(event) => setParam('sort', event.target.value)}>
              <option value="price">按最低价</option>
              <option value="drop">按降幅</option>
              <option value="name">按名称</option>
            </select>
            <label className="check px-1">
              <input type="checkbox" checked={stocked} onChange={(event) => setParam('stock', event.target.checked ? '1' : '')} />
              只看有货
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRICE_BANDS.map((item) => (
              <button key={item.id} type="button" className="chip" data-on={band === item.id} onClick={() => setParam('band', item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-sm text-mist">{rows.length} 件 · 标价对照零售商页面，核对日 2026-11-28，打开页面时不会重新抓取</p>

      {rows.length === 0 ? (
        <Empty title="没有对上的商品" text="放宽价格区间，或把品牌改回全部。" />
      ) : (
        <div className="space-y-3">
          {rows.map(({ product, stats, low }) => (
            <Link key={product.id} to={`/compare/${product.id}`} className="tile grid items-center gap-3 p-4 md:grid-cols-[1.5fr_140px_90px_120px]">
              <div>
                <CategoryMark category={product.category as Category} />
                <h2 className="mt-1 font-bold leading-snug">{product.name}</h2>
                <p className="mt-1 line-clamp-1 text-sm text-mist">{product.summary}</p>
              </div>
              <div>
                <div className="text-xs text-mist">最低现货</div>
                <div className="font-mono text-xl">{low ? aud(low.price) : '缺货'}</div>
                <div className="text-xs text-aqua">{low ? storeById(low.store).name : '五家都没货'}</div>
              </div>
              <div>
                <div className="text-xs text-mist">相对均价</div>
                <div className="font-mono text-lg text-ember">{stats.drop > 0 ? `-${stats.drop}%` : '持平'}</div>
              </div>
              <Spark productId={product.id} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
