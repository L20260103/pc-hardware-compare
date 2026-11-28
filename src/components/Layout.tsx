import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { tickerDrops } from '../data/metrics'
import { storeById } from '../data/stores'
import { aud } from '../lib/format'

const NAV = [
  { to: '/', label: '首页', end: true },
  { to: '/compare', label: '比价', end: false },
  { to: '/trends', label: '走势', end: false },
  { to: '/alerts', label: '提醒', end: false },
  { to: '/fps', label: '帧数', end: false },
  { to: '/builds', label: '装机', end: false },
  { to: '/codes', label: '改枪码', end: false },
]

function Logo() {
  return (
    <NavLink to="/" className="flex items-center gap-3" end>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad" x1="4" y1="6" x2="32" y2="30">
            <stop stopColor="#c084fc" />
            <stop offset="0.45" stopColor="#ff4d9a" />
            <stop offset="0.75" stopColor="#ff8a5b" />
            <stop offset="1" stopColor="#2ee6d6" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="11" fill="#140816" stroke="url(#logo-grad)" />
        <path d="M7 23c5-9 17-9 22 0" fill="none" stroke="url(#logo-grad)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="25" cy="13" r="2.4" fill="url(#logo-grad)" />
      </svg>
      <span className="leading-tight">
        <span className="block text-base font-black tracking-wide">落日坞</span>
        <span className="block font-display text-[10px] font-bold tracking-[0.22em] text-mist">LUORI</span>
      </span>
    </NavLink>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const drops = tickerDrops()

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
  }, [pathname])

  const ticker = [...drops, ...drops]

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-ink">
        跳到正文
      </a>
      <header className="sticky top-0 z-40">
        <div className="border-b border-white/5 bg-black/40 text-xs text-mist">
          <div className="marquee py-2">
            <div className="marquee-track px-6">
              {ticker.map((row, index) => {
                const offer = row.product.offers
                  .filter((item) => item.stock !== 'out')
                  .sort((a, b) => a.price - b.price)[0]
                return (
                  <span key={`${row.product.id}-${index}`} className="inline-flex items-center gap-2 whitespace-nowrap">
                    <span className="text-pink">降 {row.drop}%</span>
                    <span className="text-white/90">{row.product.name}</span>
                    <span className="font-mono text-aqua">{offer ? aud(offer.price) : ''}</span>
                    <span>{offer ? storeById(offer.store).name : ''}</span>
                  </span>
                )
              })}
            </div>
          </div>
        </div>
        <div className="glass">
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3">
            <Logo />
            <nav className="hidden items-center gap-5 lg:flex" aria-label="主导航">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? 'nav-link is-on' : 'nav-link')}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="justify-self-end">
              <button type="button" className="btn-tiny only-mobile" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
                {open ? '关闭' : '菜单'}
              </button>
            </div>
          </div>
          {open && (
            <nav className="grid gap-1 border-t border-white/10 px-4 py-3 lg:hidden" aria-label="移动导航">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className="rounded-xl px-3 py-2 text-mist aria-[current=page]:bg-white/5 aria-[current=page]:text-white"
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main id="content" className="page-in mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="text-lg font-black">落日坞 LUORI</div>
            <p className="mt-1 font-mono text-sm text-aqua">luori.com.au</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-mist">
              Jack 在悉尼做的演示站。比价、走势、降价提醒、帧数估算、装机和烽火改枪码都在前端里，没有购物车，也没有结账。
            </p>
            <p className="mt-4 text-sm font-bold text-white">演示数据 / demo data</p>
          </div>
          <div>
            <div className="kicker">页面</div>
            <ul className="mt-3 space-y-2 text-sm text-mist">
              {NAV.slice(1).map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="hover:text-white">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="kicker">说明</div>
            <p className="mt-3 text-sm leading-6 text-mist">
              价格、库存、帧数和改枪码都是模拟。前往店铺会打开零售商自己的搜索页。落日坞与 PC Case Gear、Scorptec、Mwave、Umart、JB Hi-Fi 以及各游戏厂商没有隶属关系。
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
