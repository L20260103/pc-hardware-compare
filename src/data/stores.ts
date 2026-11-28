import type { Category, StoreId } from './types'

export const STORES: { id: StoreId; name: string; full: string; color: string }[] = [
  { id: 'pccg', name: 'PCCG', full: 'PC Case Gear', color: '#c084fc' },
  { id: 'scorptec', name: 'Scorptec', full: 'Scorptec', color: '#ff4d9a' },
  { id: 'mwave', name: 'Mwave', full: 'Mwave', color: '#ff8a5b' },
  { id: 'umart', name: 'Umart', full: 'Umart', color: '#2ee6d6' },
  { id: 'jbhifi', name: 'JB Hi-Fi', full: 'JB Hi-Fi', color: '#f0abfc' },
]

export const STORE_IDS = STORES.map((store) => store.id)

export function storeById(id: StoreId) {
  return STORES.find((store) => store.id === id) ?? STORES[0]
}

export function storeSearchUrl(store: StoreId, query: string) {
  const q = encodeURIComponent(query)
  switch (store) {
    case 'pccg':
      return `https://www.pccasegear.com/search?query=${q}`
    case 'scorptec':
      return `https://www.scorptec.com.au/search?w=${q}`
    case 'mwave':
      return `https://www.mwave.com.au/search?q=${q}`
    case 'umart':
      return `https://www.umart.com.au/search?q=${q}`
    case 'jbhifi':
      return `https://www.jbhifi.com.au/search?query=${q}`
  }
}

export const CATEGORIES: { id: Category; zh: string; en: string; blurb: string }[] = [
  { id: 'gpu', zh: '显卡', en: 'GPU', blurb: 'RTX 50 系与 RX 9070 XT' },
  { id: 'cpu', zh: '处理器', en: 'CPU', blurb: 'X3D、Ryzen 9000、Core Ultra' },
  { id: 'ram', zh: '内存', en: 'RAM', blurb: 'DDR5-6000 与皇家散热马甲' },
  { id: 'ssd', zh: '固态', en: 'SSD', blurb: 'PCIe 5.0，9100 PRO 与 SN8100' },
  { id: 'board', zh: '主板', en: 'BOARD', blurb: 'X870E、B850 与 Z890' },
  { id: 'cooler', zh: '散热', en: 'COOLING', blurb: '360 水冷与风冷塔' },
  { id: 'psu', zh: '电源', en: 'PSU', blurb: 'ATX 3.1，白金与金牌' },
  { id: 'case', zh: '机箱', en: 'CASE', blurb: '海景房、静音与 ITX' },
]

export function categoryById(id: Category) {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0]
}

export const STOCK_LABEL: Record<'in' | 'low' | 'out' | 'unknown', string> = {
  in: '现货',
  low: '库存紧张',
  out: '缺货',
  unknown: '未核实',
}
