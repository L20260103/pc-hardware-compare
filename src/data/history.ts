import { getProduct, PRODUCTS } from './catalog'
import { STORE_IDS } from './stores'
import type { HistoryPoint, Product } from './types'

function generate(_product: Product): HistoryPoint[] {
  return []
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
  return points.map((point) => {
    const values = STORE_IDS.map((store) => point[store]).filter((price): price is number => price != null)
    return values.length ? Math.min(...values) : null
  })
}
