export function aud(value: number) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function audShort(value: number) {
  if (value >= 1000) {
    const digits = value >= 10000 ? 0 : 1
    const compact = (value / 1000).toFixed(digits).replace(/\.0$/, '')
    return `$${compact}k`
  }
  return `$${Math.round(value)}`
}

export function coins(value: number) {
  return new Intl.NumberFormat('zh-CN').format(value)
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return `${year}年${month}月${day}日`
}

export function shortDate(iso: string) {
  const [, month, day] = iso.split('-')
  return `${Number(month)}/${Number(day)}`
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}
