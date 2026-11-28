import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { historyFor } from '../data/history'
import { STORES } from '../data/stores'
import type { StoreId } from '../data/types'
import { aud, audShort, shortDate } from '../lib/format'

function ChartTip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ color?: string; dataKey?: string | number; value?: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#120816]/95 px-3 py-2 text-xs shadow-2xl">
      <div className="mb-1 text-mist">{label}</div>
      {payload.map((item) => {
        const store = STORES.find((entry) => entry.id === item.dataKey)
        return (
          <div key={String(item.dataKey)} className="flex items-center justify-between gap-4 py-0.5">
            <span style={{ color: item.color }}>{store?.name ?? item.dataKey}</span>
            <span className="font-mono text-white">{typeof item.value === 'number' ? aud(item.value) : '—'}</span>
          </div>
        )
      })}
    </div>
  )
}

export function PriceChart({ productId, hidden }: { productId: string; hidden: StoreId[] }) {
  const data = historyFor(productId).map((point) => ({
    ...point,
    label: shortDate(point.date),
  }))
  const visible = STORES.filter((store) => !hidden.includes(store.id))
  const prices = data.flatMap((point) => visible.map((store) => point[store.id])).filter((price): price is number => price != null)
  const low = prices.length ? Math.min(...prices) : 0
  const high = prices.length ? Math.max(...prices) : 100
  const pad = Math.max(8, Math.round((high - low) * 0.18))
  const domain: [number, number] = [Math.max(0, low - pad), high + pad]

  return (
    <div className="h-[340px] w-full min-w-0 sm:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: '#cbbad8', fontSize: 12 }} axisLine={false} tickLine={false} minTickGap={28} />
          <YAxis
            tickFormatter={audShort}
            tick={{ fill: '#cbbad8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={54}
            domain={domain}
            allowDataOverflow
            allowDecimals={false}
            tickCount={5}
          />
          <Tooltip content={<ChartTip />} />
          <Legend
            formatter={(value) => STORES.find((store) => store.id === value)?.name ?? value}
            wrapperStyle={{ fontSize: 12, color: '#cbbad8' }}
          />
          {visible.map((store) => (
            <Line
              key={store.id}
              type="monotone"
              dataKey={store.id}
              name={store.id}
              stroke={store.color}
              strokeWidth={2.2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
