import { useEffect, useState, type ReactNode } from 'react'
import { historyFor, seriesLows } from '../data/history'
import { categoryById } from '../data/stores'
import type { Category } from '../data/types'

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === '首页' ? '落日坞 LUORI · 澳洲硬件比价' : `${title} · 落日坞 LUORI`
  }, [title])
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Spark({ productId }: { productId: string }) {
  const values = seriesLows(historyFor(productId)).filter((value): value is number => value != null)
  if (values.length < 2) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const d = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 120
      const y = max === min ? 24 : 44 - ((value - min) / (max - min)) * 40
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  return (
    <svg viewBox="0 0 120 48" className="h-12 w-full" aria-hidden="true">
      <path d={d} fill="none" stroke="#ff4d9a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function CategoryMark({ category }: { category: Category }) {
  const meta = categoryById(category)
  return (
    <span className="kicker">
      {meta.zh} · {meta.en}
    </span>
  )
}

export function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="tile-flat px-6 py-14 text-center">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 text-mist">{text}</p>
    </div>
  )
}

export function useLocalFlag(bucket: string) {
  const key = `luori.likes.${bucket}`
  const [flags, setFlags] = useState<Record<string, number>>({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) setFlags(JSON.parse(raw) as Record<string, number>)
    } catch {
      setFlags({})
    }
  }, [key])

  function toggle(id: string) {
    setFlags((current) => {
      const next = { ...current }
      if (next[id]) delete next[id]
      else next[id] = 1
      localStorage.setItem(key, JSON.stringify(next))
      return next
    })
  }

  return {
    liked: (id: string) => Boolean(flags[id]),
    count: (id: string, base: number) => base + (flags[id] ?? 0),
    toggle,
  }
}
