import type { DigestPrefs, PriceAlert } from '../data/types'

const ALERTS_KEY = 'luori.alerts'
const DIGEST_KEY = 'luori.digests'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadAlerts() {
  return read<PriceAlert[]>(ALERTS_KEY, [])
}

export function saveAlerts(alerts: PriceAlert[]) {
  write(ALERTS_KEY, alerts)
}

export function loadDigest() {
  return read<DigestPrefs | null>(DIGEST_KEY, null)
}

export function saveDigest(prefs: DigestPrefs | null) {
  if (!prefs) localStorage.removeItem(DIGEST_KEY)
  else write(DIGEST_KEY, prefs)
}

export function loadLikes(bucket: string) {
  return read<Record<string, number>>(`luori.likes.${bucket}`, {})
}

export function saveLikes(bucket: string, likes: Record<string, number>) {
  write(`luori.likes.${bucket}`, likes)
}
