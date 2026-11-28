import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Alerts } from './pages/Alerts'
import { BuildDetail } from './pages/BuildDetail'
import { Builds } from './pages/Builds'
import { Codes } from './pages/Codes'
import { Compare } from './pages/Compare'
import { Fps } from './pages/Fps'
import { Home } from './pages/Home'
import { ProductDetail } from './pages/ProductDetail'
import { Trends } from './pages/Trends'
import { Empty } from './components/ui'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="compare" element={<Compare />} />
          <Route path="compare/:id" element={<ProductDetail />} />
          <Route path="trends" element={<Trends />} />
          <Route path="trends/:id" element={<Trends />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="fps" element={<Fps />} />
          <Route path="builds" element={<Builds />} />
          <Route path="builds/:id" element={<BuildDetail />} />
          <Route path="codes" element={<Codes />} />
          <Route path="*" element={<Empty title="这条巷子没有灯" text="页面不存在。回到首页，从比价或装机再走进去。" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
