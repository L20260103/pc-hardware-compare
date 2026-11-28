import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { PriceChart } from '../components/PriceChart'
import { CategoryMark, Empty, useTitle } from '../components/ui'
import { getProduct, lowestOffer, PRODUCTS } from '../data/catalog'
import { priceStats } from '../data/metrics'
import { STOCK_LABEL, STORES, storeById, storeSearchUrl } from '../data/stores'
import type { StoreId } from '../data/types'
import { aud } from '../lib/format'

export function ProductDetail() {
  const { id = '' } = useParams()
  const product = getProduct(id)
  useTitle(product?.name ?? '商品')
  const [hidden, setHidden] = useState<StoreId[]>([])

  if (!product) return <Empty title="没找到这件商品" text="目录里没有这件商品。" />

  const stats = priceStats(product)
  const best = lowestOffer(product)
  const related = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3)
  const atLow = best != null && stats.allTimeLow != null && best.price <= stats.allTimeLow

  function toggle(store: StoreId) {
    setHidden((current) => (current.includes(store) ? current.filter((item) => item !== store) : [...current, store]))
  }

  return (
    <div className="space-y-8">
      <div className="text-sm text-mist">
        <Link to="/compare" className="hover:text-white">
          比价
        </Link>
        <span> / {product.brand}</span>
      </div>
      <header className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <CategoryMark category={product.category} />
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 max-w-2xl text-mist">{product.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.highlights.map((item) => (
              <span key={item} className="pill pill-muted">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="tile p-5">
          <div className="text-sm text-mist">当前最低现货</div>
          <div className="grad-text mt-1 font-mono text-4xl font-bold">{best ? aud(best.price) : '缺货'}</div>
          <p className="mt-2 text-sm text-mist">
            {best ? `${storeById(best.store).full} · ${STOCK_LABEL[best.stock]}` : '没有已核实的现货'}
            {atLow ? ' · 触及追踪期最低' : ''}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <Mini label="90 日均价" value={stats.average == null ? '未记录' : aud(stats.average)} />
            <Mini label="历史最低" value={stats.allTimeLow == null ? '未记录' : aud(stats.allTimeLow)} />
            <Mini label="相对均价" value={stats.drop > 0 ? `-${stats.drop}%` : '持平'} />
          </div>
          <Link to={`/alerts?product=${product.id}`} className="btn-primary mt-5 w-full">
            设定目标价
          </Link>
        </div>
      </header>

      <section className="tile-flat overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <h2 className="text-lg font-black">五店报价</h2>
          <span className="text-xs text-mist">已核实现货会高亮 · 核对日 2026-11-28 · 不是实时抓取</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-mist">
              <tr className="border-y border-white/10">
                <th className="px-5 py-3 font-medium">店铺</th>
                <th className="px-3 py-3 font-medium">价格</th>
                <th className="px-3 py-3 font-medium">库存</th>
                <th className="px-3 py-3 font-medium">与最低价</th>
                <th className="px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {STORES.map((store) => {
                const offer = product.offers.find((item) => item.store === store.id)
                const isLow = Boolean(best && offer && offer.price != null && offer.stock !== 'out' && offer.stock !== 'unknown' && offer.price === best.price && offer.store === best.store)
                const gap = best && offer && offer.price != null && offer.stock !== 'out' && offer.stock !== 'unknown' ? offer.price - best.price : null
                return (
                  <tr key={store.id} className={isLow ? 'row-low' : 'border-b border-white/5'}>
                    <td className="px-5 py-4">
                      <div className="font-bold" style={{ color: store.color }}>
                        {store.name}
                      </div>
                      <div className="text-xs text-mist">{store.full}</div>
                    </td>
                    <td className="px-3 py-4 font-mono text-lg">{offer?.price != null ? aud(offer.price) : '价格未核实'}</td>
                    <td className="px-3 py-4">
                      <span className={offer?.stock === 'out' || offer?.stock === 'unknown' ? 'text-mist' : offer?.stock === 'low' ? 'text-ember' : 'text-aqua'}>
                        {offer ? STOCK_LABEL[offer.stock] : '—'}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-mist">{gap == null ? '—' : gap === 0 ? '最低' : `+${aud(gap)}`}</td>
                    <td className="px-5 py-4 text-right">
                      <a className="btn-tiny" href={storeSearchUrl(store.id, product.name)} target="_blank" rel="noreferrer">
                        前往{store.name}
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="tile-flat p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black">90 天价格</h2>
            <p className="text-sm text-mist">
              历史最低 {stats.allTimeLow == null ? '未记录' : aud(stats.allTimeLow)} · 均价 {stats.average == null ? '未记录' : aud(stats.average)}
            </p>
          </div>
          <Link to={`/trends/${product.id}`} className="btn-tiny">
            打开走势页
          </Link>
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          {STORES.map((store) => (
            <button key={store.id} type="button" className="chip" data-on={!hidden.includes(store.id)} onClick={() => toggle(store.id)}>
              {store.name}
            </button>
          ))}
        </div>
        <PriceChart productId={product.id} hidden={hidden} />
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-black">同品类</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {related.map((item) => {
              const low = lowestOffer(item)
              return (
                <Link key={item.id} to={`/compare/${item.id}`} className="tile p-4">
                  <div className="text-sm font-bold leading-snug">{item.name}</div>
                  <div className="mt-2 font-mono text-aqua">{low ? aud(low.price) : '缺货'}</div>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 px-2 py-2">
      <div className="text-xs text-mist">{label}</div>
      <div className="font-mono">{value}</div>
    </div>
  )
}
