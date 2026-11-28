import { useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTitle } from '../components/ui'
import { getProduct, lowestPrice, PRODUCTS } from '../data/catalog'
import { CATEGORIES } from '../data/stores'
import type { Category, DigestPrefs, PriceAlert } from '../data/types'
import { aud, formatDate, isEmail } from '../lib/format'
import { loadAlerts, loadDigest, saveAlerts, saveDigest } from '../lib/storage'

export function Alerts() {
  useTitle('降价提醒')
  const [params] = useSearchParams()
  const [alerts, setAlerts] = useState<PriceAlert[]>(() => loadAlerts())
  const [digest, setDigest] = useState<DigestPrefs | null>(() => loadDigest())
  const [productId, setProductId] = useState(params.get('product') || '9800x3d')
  const [target, setTarget] = useState('900')
  const [email, setEmail] = useState(digest?.email ?? '')
  const [message, setMessage] = useState('')
  const [digestEmail, setDigestEmail] = useState(digest?.email ?? '')
  const [picked, setPicked] = useState<Category[]>(digest?.categories ?? ['gpu'])
  const [digestNote, setDigestNote] = useState('')

  const product = getProduct(productId)
  const current = product ? lowestPrice(product) : null

  const decorated = useMemo(
    () =>
      alerts.map((alert) => {
        const item = getProduct(alert.productId)
        const low = item ? lowestPrice(item) : null
        return { alert, item, low, hit: low != null && low <= alert.target }
      }),
    [alerts],
  )

  function persist(next: PriceAlert[]) {
    setAlerts(next)
    saveAlerts(next)
  }

  function addAlert(event: FormEvent) {
    event.preventDefault()
    if (!product) return
    const price = Number(target)
    if (!Number.isFinite(price) || price <= 0) {
      setMessage('目标价要是一个大于 0 的澳元数字。')
      return
    }
    if (!isEmail(email)) {
      setMessage('邮箱看起来不完整。')
      return
    }
    const next = alerts.filter((alert) => !(alert.productId === product.id && alert.email.toLowerCase() === email.trim().toLowerCase()))
    next.unshift({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      target: Math.round(price),
      email: email.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    })
    persist(next)
    setMessage('已记在这台浏览器里。演示环境不会发信。')
  }

  function removeAlert(id: string) {
    persist(alerts.filter((alert) => alert.id !== id))
  }

  function toggleCategory(category: Category) {
    setPicked((currentCats) =>
      currentCats.includes(category) ? currentCats.filter((item) => item !== category) : [...currentCats, category],
    )
  }

  function saveDigestForm(event: FormEvent) {
    event.preventDefault()
    if (!isEmail(digestEmail)) {
      setDigestNote('先写一个能看的邮箱。')
      return
    }
    if (picked.length === 0) {
      setDigestNote('至少选一个品类。')
      return
    }
    const prefs = { email: digestEmail.trim(), categories: picked }
    saveDigest(prefs)
    setDigest(prefs)
    setDigestNote('周报订阅已保存在本地。不会真正寄出。')
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Alerts</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">降到这个数，就提醒我</h1>
        <p className="mt-2 max-w-2xl text-mist">
          目标价和邮箱只写进 localStorage。换一台电脑就没了，我们也没有服务器去寄信。到价与否，用当前演示最低价当场判断。
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form className="tile-flat space-y-4 p-5" onSubmit={addAlert}>
          <h2 className="text-lg font-black">新建提醒</h2>
          <label className="block text-sm text-mist">
            商品
            <select className="field mt-1" value={productId} onChange={(event) => setProductId(event.target.value)}>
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
          <label className="block text-sm text-mist">
            目标价（AUD）
            <input className="field mt-1 font-mono" inputMode="numeric" value={target} onChange={(event) => setTarget(event.target.value)} />
          </label>
          <p className="text-xs text-mist">当前最低 {current != null ? aud(current) : '缺货'}。低于或等于目标价会标成已到达。</p>
          <label className="block text-sm text-mist">
            邮箱
            <input className="field mt-1" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <button type="submit" className="btn-primary w-full">
            保存提醒
          </button>
          {message && <p className="text-sm text-aqua">{message}</p>}
        </form>

        <div className="space-y-3">
          <h2 className="text-lg font-black">我的提醒</h2>
          {decorated.length === 0 && <p className="text-sm text-mist">还没有。左边写一条，刷新之后还在。</p>}
          {decorated.map(({ alert, item, low, hit }) => (
            <article key={alert.id} className="tile-flat p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={hit ? 'pill pill-aqua' : 'pill pill-muted'}>{hit ? '已到目标价' : '观察中'}</span>
                    <span className="text-xs text-mist">{formatDate(alert.createdAt)}</span>
                  </div>
                  <h3 className="mt-2 font-bold">{item?.name ?? '商品已下架'}</h3>
                  <p className="mt-1 text-sm text-mist">
                    目标 {aud(alert.target)} · 现价 {low != null ? aud(low) : '缺货'} · {alert.email}
                  </p>
                </div>
                <div className="flex gap-2">
                  {item && (
                    <Link to={`/compare/${item.id}`} className="btn-tiny">
                      查看
                    </Link>
                  )}
                  <button type="button" className="btn-tiny" onClick={() => removeAlert(alert.id)}>
                    删除
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <form className="tile p-5" onSubmit={saveDigestForm}>
        <p className="kicker">Digest</p>
        <h2 className="mt-1 text-2xl font-black">品类降价周报</h2>
        <p className="mt-2 max-w-2xl text-sm text-mist">勾选想看的品类。同样只存在这台浏览器，用来演示订阅，不会群发。</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button key={category.id} type="button" className="chip" data-on={picked.includes(category.id)} onClick={() => toggleCategory(category.id)}>
              {category.zh}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input className="field" type="email" placeholder="you@example.com" value={digestEmail} onChange={(event) => setDigestEmail(event.target.value)} aria-label="周报邮箱" />
          <button type="submit" className="btn-primary shrink-0">
            订阅周报
          </button>
        </div>
        {digest && (
          <p className="mt-3 text-sm text-mist">
            当前订阅：{digest.email} · {digest.categories.map((id) => CATEGORIES.find((item) => item.id === id)?.zh).join('、')}
          </p>
        )}
        {digestNote && <p className="mt-2 text-sm text-aqua">{digestNote}</p>}
      </form>
    </div>
  )
}
