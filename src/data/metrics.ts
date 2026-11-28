import { lowestPrice, PRODUCTS } from './catalog'
import { historyFor } from './history'
import { STORE_IDS } from './stores'
import type { Product } from './types'

export interface PriceStats {
  product: Product
  current: number | null
  average: number | null
  allTimeLow: number | null
  drop: number
}

export function priceStats(product: Product): PriceStats {
  const series = historyFor(product.id)
  const prices = series.flatMap((point) => STORE_IDS.map((store) => point[store])).filter((price): price is number => price != null)
  const current = lowestPrice(product)
  if (prices.length === 0) return { product, current, average: null, allTimeLow: null, drop: 0 }
  const average = Math.round(prices.reduce((sum, price) => sum + price, 0) / prices.length)
  const allTimeLow = Math.min(...prices)
  const drop = current == null || average === 0 ? 0 : Math.max(0, Math.round((1 - current / average) * 1000) / 10)
  return { product, current, average, allTimeLow, drop }
}

const FEATURED_CATEGORIES = new Set(['gpu', 'cpu', 'ram', 'ssd'])

function savedDollars(row: PriceStats) {
  return row.current == null || row.average == null ? 0 : row.average - row.current
}

export function topDrops(limit = 6) {
  return PRODUCTS.map((product) => priceStats(product))
    .filter((row) => row.current != null && row.drop >= 2)
    .sort((a, b) => b.drop - a.drop)
    .slice(0, limit)
}

export function featuredDrops(limit = 3) {
  return PRODUCTS.map((product) => priceStats(product))
    .filter((row) => row.product.hotDeal && FEATURED_CATEGORIES.has(row.product.category) && row.current != null && row.drop >= 2)
    .sort((a, b) => savedDollars(b) - savedDollars(a))
    .slice(0, limit)
}

export function tickerDrops() {
  const featured = featuredDrops(6)
  const rest = topDrops(12).filter((row) => !featured.some((item) => item.product.id === row.product.id))
  return [...featured, ...rest].slice(0, 8)
}

export const TRACKED_FROM = historyFor(PRODUCTS[0].id)[0]?.date ?? '2026-08-31'
export const TRACKED_TO = '2026-11-28'
