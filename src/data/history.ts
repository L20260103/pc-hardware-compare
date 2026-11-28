import { getProduct, PRODUCTS } from './catalog'
import { STORE_IDS } from './stores'
import type { HistoryPoint, Product, StoreId } from './types'

const DAY = '2026-11-28'

function hash(value: string) {
  let h = 2166136261
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function isoDaysAgo(days: number) {
  const date = new Date(`${DAY}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() - days)
  return date.toISOString().slice(0, 10)
}

function generate(product: Product): HistoryPoint[] {
  const rand = mulberry32(hash(product.id))
  const walk: Record<StoreId, number> = {
    pccg: 0,
    scorptec: 0,
    mwave: 0,
    umart: 0,
    jbhifi: 0,
  }
  const points: HistoryPoint[] = []

  for (let age = 89; age >= 0; age -= 1) {
    const progress = (89 - age) / 89
    const point: HistoryPoint = {
      date: isoDaysAgo(age),
      pccg: 0,
      scorptec: 0,
      mwave: 0,
      umart: 0,
      jbhifi: 0,
    }
    for (const offer of product.offers) {
      walk[offer.store] = walk[offer.store] * 0.86 + (rand() - 0.5) * 0.018
      const lift = (product.hotDeal ? 0.13 : 0.045) * (1 - progress)
      const wave = Math.sin((age / 90) * Math.PI * 2 + hash(offer.store) / 1e9) * 0.012
      const raw = offer.price * (1 + lift + wave + walk[offer.store])
      point[offer.store] = Math.max(Math.round(offer.price * 0.93), Math.round(raw))
    }
    points.push(point)
  }

  const last = points[points.length - 1]
  for (const offer of product.offers) last[offer.store] = offer.price
  return points
}

const cache = new Map<string, HistoryPoint[]>()

export function historyFor(id: string) {
  const cached = cache.get(id)
  if (cached) return cached
  const product = getProduct(id)
  if (!product) return []
  const series = generate(product)
  cache.set(id, series)
  return series
}

export function warmHistory() {
  for (const product of PRODUCTS) historyFor(product.id)
}

export function seriesLows(points: HistoryPoint[]) {
  return points.map((point) => Math.min(...STORE_IDS.map((store) => point[store])))
}
