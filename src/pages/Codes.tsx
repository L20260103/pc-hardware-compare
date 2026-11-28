import { useMemo, useState } from 'react'
import { useTitle } from '../components/ui'
import { CODE_PURPOSES, CODE_SERVERS, CODE_TABS, CODE_WEAPONS, WEAPON_CODES, type CodePurpose, type CodeServer } from '../data/codes'
import { coins } from '../lib/format'
import { loadLikes, saveLikes } from '../lib/storage'

export function Codes() {
  useTitle('改枪码')
  const [tab, setTab] = useState<(typeof CODE_TABS)[number]['id']>('delta')
  const [weapon, setWeapon] = useState('all')
  const [purpose, setPurpose] = useState<'all' | CodePurpose>('all')
  const [server, setServer] = useState<'all' | CodeServer>('all')
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState('')
  const [likes, setLikes] = useState<Record<string, number>>(() => loadLikes('codes'))
  const active = CODE_TABS.find((item) => item.id === tab) ?? CODE_TABS[0]

  const rows = useMemo(() => {
    return WEAPON_CODES.filter((item) => (weapon === 'all' ? true : item.weapon === weapon))
      .filter((item) => (purpose === 'all' ? true : item.purpose === purpose))
      .filter((item) => (server === 'all' ? true : item.server === server))
      .filter((item) => {
        if (!q.trim()) return true
        const hay = `${item.weapon} ${item.author} ${item.purpose} ${item.code} ${item.note}`.toLowerCase()
        return hay.includes(q.trim().toLowerCase())
      })
  }, [purpose, q, server, weapon])

  async function copy(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const area = document.createElement('textarea')
      area.value = code
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(id)
  }

  function like(id: string) {
    setLikes((current) => {
      const next = { ...current }
      if (next[id]) delete next[id]
      else next[id] = 1
      saveLikes('codes', next)
      return next
    })
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Loadout codes</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">烽火地带改枪码</h1>
        <p className="mt-2 max-w-2xl text-mist">
          三角洲行动 · Havoc Zone 的武器配装分享。码的格式是 DEMO- 开头的占位符，不能导入游戏。费用是游戏内演示币，不是澳元。
        </p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {CODE_TABS.map((item) => (
          <button key={item.id} type="button" className="chip shrink-0" data-on={tab === item.id} onClick={() => setTab(item.id)}>
            {item.label}
            <span className="ml-2 text-xs opacity-70">{item.sub}</span>
          </button>
        ))}
      </div>

      {!active.ready ? (
        <div className="tile-flat px-6 py-16 text-center">
          <h2 className="text-2xl font-black">{active.label} 的栏目先留着</h2>
          <p className="mx-auto mt-2 max-w-md text-mist">改枪码目前只放了三角洲行动 · 烽火地带的演示数据。这个分页是预留位。</p>
        </div>
      ) : (
        <>
          <div className="tile-flat grid gap-3 p-4 md:grid-cols-4">
            <select className="field" aria-label="武器" value={weapon} onChange={(event) => setWeapon(event.target.value)}>
              <option value="all">全部武器</option>
              {CODE_WEAPONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select className="field" aria-label="用途" value={purpose} onChange={(event) => setPurpose(event.target.value as 'all' | CodePurpose)}>
              <option value="all">全部用途</option>
              {CODE_PURPOSES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select className="field" aria-label="服务器" value={server} onChange={(event) => setServer(event.target.value as 'all' | CodeServer)}>
              <option value="all">全部服务器</option>
              {CODE_SERVERS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <input className="field" placeholder="搜作者或码" value={q} onChange={(event) => setQ(event.target.value)} aria-label="搜索改枪码" />
          </div>
          <p className="text-sm text-mist">{rows.length} 条 · 演示数据 / demo data</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {rows.map((item) => (
              <article key={item.id} className="tile-flat p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-black">{item.weapon}</h2>
                  <span className="pill pill-hot">{item.purpose}</span>
                  <span className={item.server === '国服' ? 'pill pill-muted' : 'pill pill-aqua'}>{item.server}</span>
                </div>
                <p className="mt-2 text-sm text-mist">{item.note}</p>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-black/40 px-3 py-2">
                  <code className="font-mono text-sm text-aqua">{item.code}</code>
                  <button type="button" className="btn-tiny" onClick={() => copy(item.id, item.code)}>
                    {copied === item.id ? '已复制' : '复制'}
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-mist">
                  <span>
                    {item.author} · {coins(item.cost)} 演示币
                  </span>
                  <button type="button" className="btn-tiny" onClick={() => like(item.id)} aria-pressed={Boolean(likes[item.id])}>
                    {likes[item.id] ? '已喜欢' : '喜欢'} {item.likes + (likes[item.id] ?? 0)}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {rows.length === 0 && <p className="text-sm text-mist">这个筛选下没有码。把武器改回全部试试。</p>}
        </>
      )}
    </div>
  )
}
