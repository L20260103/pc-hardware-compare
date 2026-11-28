export type Category = 'gpu' | 'cpu' | 'ram' | 'ssd' | 'board' | 'cooler' | 'psu' | 'case'

export type StoreId = 'pccg' | 'scorptec' | 'mwave' | 'umart' | 'jbhifi'

export type Stock = 'in' | 'low' | 'out' | 'unknown'

export interface Offer {
  store: StoreId
  price: number | null
  stock: Stock
}

export interface Product {
  id: string
  name: string
  brand: string
  category: Category
  highlights: string[]
  summary: string
  hotDeal?: boolean
  offers: Offer[]
}

export interface HistoryPoint {
  date: string
  pccg: number | null
  scorptec: number | null
  mwave: number | null
  umart: number | null
  jbhifi: number | null
}

export interface PriceAlert {
  id: string
  productId: string
  target: number
  email: string
  createdAt: string
}

export interface DigestPrefs {
  email: string
  categories: Category[]
}
