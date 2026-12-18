import { useState } from 'react'
import { AlertTriangle, IndianRupee, ShoppingBag, TrendingUp, Users } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

const SALES_SERIES = {
  daily: [
    { label: 'Mon', amount: 84000 },
    { label: 'Tue', amount: 112000 },
    { label: 'Wed', amount: 96500 },
    { label: 'Thu', amount: 148000 },
    { label: 'Fri', amount: 174000 },
    { label: 'Sat', amount: 215000 },
    { label: 'Sun', amount: 68000 },
  ],
  weekly: [
    { label: 'Wk 1', amount: 520000 },
    { label: 'Wk 2', amount: 640000 },
    { label: 'Wk 3', amount: 715000 },
    { label: 'Wk 4', amount: 897500 },
  ],
  monthly: [
    { label: 'Jul', amount: 1840000 },
    { label: 'Aug', amount: 2150000 },
    { label: 'Sep', amount: 2680000 },
    { label: 'Oct', amount: 3420000 },
    { label: 'Nov', amount: 3190000 },
    { label: 'Dec', amount: 2772500 },
  ],
}

const STATE_SALES = [
  { state: 'Gujarat', code: 'GJ', revenue: 942000, share: 34 },
  { state: 'Maharashtra', code: 'MH', revenue: 610000, share: 22 },
  { state: 'Rajasthan', code: 'RJ', revenue: 443000, share: 16 },
  { state: 'Telangana', code: 'TS', revenue: 305000, share: 11 },
  { state: 'Kerala', code: 'KL', revenue: 249000, share: 9 },
  { state: 'Uttar Pradesh', code: 'UP', revenue: 223500, share: 8 },
]

export function DashboardModule() {
  const { orders, buyers, products } = useAdminStore()
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily')

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 2658000
  const pendingApprovals = buyers.filter((b) => b.status === 'pending').length
  const lowStockList = products.filter((p) => p.stockPacks < 35)

  const chartData = SALES_SERIES[period]
  const maxVal = Math.max(...chartData.map((d) => d.amount))

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <div className="flex items-center justify-between text-xs text-[#8E6D3F] uppercase tracking-[0.18em]">
            <span>Monthly Revenue</span>
            <IndianRupee className="w-4 h-4 text-[#4A0E1B]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#1A1615]">
            {formatINR(totalRevenue)}
          </p>
          <p className="mt-1 text-xs text-[#1F5C42] flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs last month
          </p>
        </div>

        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <div className="flex items-center justify-between text-xs text-[#8E6D3F] uppercase tracking-[0.18em]">
            <span>Wholesale Orders</span>
            <ShoppingBag className="w-4 h-4 text-[#4A0E1B]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#1A1615]">
            {orders.length + 142}
          </p>
          <p className="mt-1 text-xs text-[#6E635E]">
            {orders.filter((o) => o.status === 'Pending').length} awaiting confirmation
          </p>
        </div>

        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <div className="flex items-center justify-between text-xs text-[#8E6D3F] uppercase tracking-[0.18em]">
            <span>Pending Approvals</span>
            <Users className="w-4 h-4 text-[#4A0E1B]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#4A0E1B]">
            {pendingApprovals}
          </p>
          <p className="mt-1 text-xs text-[#6E635E]">New GST buyer applications</p>
        </div>

        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <div className="flex items-center justify-between text-xs text-[#8E6D3F] uppercase tracking-[0.18em]">
            <span>Low-Stock Alerts</span>
            <AlertTriangle className="w-4 h-4 text-[#C59B5F]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#1A1615]">
            {lowStockList.length}
          </p>
          <p className="mt-1 text-xs text-[#6E635E]">SKUs below 35 sets threshold</p>
        </div>
      </div>

      {/* Chart + State-Wise Sales Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F]">
                Wholesale Velocity
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#1A1615]">
                Order Revenue Trend
              </h3>
            </div>
            <div className="inline-flex border border-[#C59B5F]/40 bg-[#F9F5EF] p-0.5 text-xs">
              {(['daily', 'weekly', 'monthly'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 uppercase tracking-[0.14em] text-[10px] cursor-pointer ${
                    period === p ? 'bg-[#4A0E1B] text-[#F9F5EF]' : 'text-[#1A1615]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="h-56 flex items-end gap-3 pt-4 border-b border-[#C59B5F]/25 pb-2">
            {chartData.map((d) => {
              const heightPct = Math.round((d.amount / maxVal) * 100)
              return (
                <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] text-[#6E635E] opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatINR(d.amount)}
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full max-w-[44px] bg-gradient-to-t from-[#4A0E1B] to-[#C59B5F] transition-all duration-500"
                  />
                  <span className="text-[11px] font-medium text-[#1A1615]">{d.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* State-Wise Sales Distribution */}
        <div className="lg:col-span-5 p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F]">
              Pan-India Dispatch Heatmap
            </p>
            <h3 className="font-serif text-2xl font-medium text-[#1A1615]">
              State-Wise Wholesale Share
            </h3>
          </div>

          <div className="space-y-3 pt-1">
            {STATE_SALES.map((s) => (
              <div key={s.code} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#1A1615]">
                    {s.state} <span className="text-[#8E6D3F]">({s.code})</span>
                  </span>
                  <span className="text-[#6E635E]">
                    {formatINR(s.revenue)} · {s.share}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#EFE7DB] overflow-hidden">
                  <div
                    className="h-full bg-[#4A0E1B]"
                    style={{ width: `${s.share * 2.5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products & Top Buyers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <h3 className="font-serif text-2xl font-medium mb-4">Top Performing Kurtis</h3>
          <div className="divide-y divide-[#C59B5F]/20 text-xs">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={p.image} alt={p.name} className="w-10 h-12 object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="font-medium text-[#1A1615] truncate">{p.name}</p>
                    <p className="text-[10px] text-[#8E6D3F]">
                      {p.sku} · {p.stockPacks} sets left
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#4A0E1B] shrink-0">
                  {formatINR(p.basePrice)}/pc
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <h3 className="font-serif text-2xl font-medium mb-4">Top Wholesale Buyers</h3>
          <div className="divide-y divide-[#C59B5F]/20 text-xs">
            {buyers.map((b) => (
              <div key={b.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-[#1A1615]">{b.businessName}</p>
                  <p className="text-[10px] text-[#6E635E]">
                    {b.city}, {b.state} · {b.totalOrders} orders
                  </p>
                </div>
                <span className="font-semibold text-[#1A1615]">
                  {formatINR(b.totalSpend)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
