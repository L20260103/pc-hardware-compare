import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PriceChart } from '../components/PriceChart'
import { useTitle } from '../components/ui'
import { getProduct, PRODUCTS } from '../data/catalog'
import { historyFor } from '../data/history'
import { priceStats, TRACKED_FROM, TRACKED_TO } from '../data/metrics'
import { CATEGORIES, STORES } from '../data/stores'
import type { StoreId } from '../data/types'
import { aud, formatDate } from '../lib/format'

export function Trends() {
  const { id } = useParams()
  const initial = id && getProduct(id) ? id : 'astral-5080'
  const [productId, setProductId] = useState(initial)
  const [hidden, setHidden] = useState<StoreId[]>([])
  const product = getProduct(productId) ?? PRODUCTS[0]
  useTitle('走势')

  useEffect(() => {
    if (id && getProduct(id)) setProductId(id)
  }, [id])

  const stats = priceStats(product)
  const series = historyFor(product.id)
  const spread = useMemo(() => {
    const live = product.offers.filter((offer): offer is typeof offer & { price: number } => offer.price != null && offer.stock !== 'out' && offer.stock !== 'unknown')
    if (live.length < 2) return 0
    const prices = live.map((offer) => offer.price)
    return Math.max(...prices) - Math.min(...prices)
  }, [product])

  const touched = stats.current != null && stats.allTimeLow != null && stats.current <= stats.allTimeLow

  function toggle(store: StoreId) {
    setHidden((current) => (current.includes(store) ? current.filter((item) => item !== store) : [...current, store]))
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">90-day trend</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">每家店一条线</h1>
          <p className="mt-2 max-w-2xl text-mist">
            追踪区间 {formatDate(TRACKED_FROM)} 至 {formatDate(TRACKED_TO)}。均价是这段区间里五店标价的平均，历史最低是其中出现过的最低标价。
          </p>
        </div>
        <Link to={`/compare/${product.id}`} className="btn-ghost">
          看这件商品
        </Link>
      </header>

      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        <label className="block text-sm text-mist">
          商品
          <select className="field mt-1" value={product.id} onChange={(event) => setProductId(event.target.value)}>
            {CATEGORIES.map((category) => (
              <optgroup key={category.id} label={category.zh}>
                {PRODUCTS.filter((item) => item.category === category.id).map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-end gap-2">
          {STORES.map((store) => (
            <button key={store.id} type="button" className="chip" data-on={!hidden.includes(store.id)} onClick={() => toggle(store.id)}>
              {store.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="当前最低" value={stats.current != null ? aud(stats.current) : '缺货'} hint={touched ? '触及历史最低' : '现货最低价'} />
        <Stat label="历史最低" value={stats.allTimeLow == null ? '未记录' : aud(stats.allTimeLow)} hint={series.length ? '已核对区间' : '没有核对过的历史'} />
        <Stat label="90 日均价" value={stats.average == null ? '未记录' : aud(stats.average)} hint={series.length ? `${series.length} 天` : '没有核对过的历史'} />
        <Stat label="店间价差" value={aud(spread)} hint="现货最高减最低" />
      </div>

      <section className="tile-flat p-4 sm:p-5">
        <PriceChart productId={product.id} hidden={hidden} />
        <p className="mt-2 text-xs text-mist">{series.length ? '曲线使用已核对的标价。' : '没有核对过的历史价格，所以这里不画曲线。'}</p>
      </section>
    </div>
  )
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="tile-flat p-4">
      <div className="text-xs text-mist">{label}</div>
      <div className="mt-1 font-mono text-2xl">{value}</div>
      <div className="mt-1 text-xs text-aqua">{hint}</div>
    </div>
  )
}
