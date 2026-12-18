import { Download, Printer } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

const CATEGORY_SALES = [
  { category: 'Festive Sets & Anarkali', units: 4820, revenue: 4380000, marginPct: 34 },
  { category: 'Daily Wear Cotton', units: 9410, revenue: 3764000, marginPct: 28 },
  { category: 'Designer Co-ord Sets', units: 3120, revenue: 2246400, marginPct: 36 },
  { category: 'Party Wear Georgette', units: 2290, revenue: 2198400, marginPct: 38 },
  { category: 'Plus Size (3XL–6XL)', units: 1840, revenue: 1398400, marginPct: 35 },
]

export function ReportsModule() {
  const { orders } = useAdminStore()

  const orderGstTotal = orders.reduce((s, o) => s + o.gstAmount, 0) + 148200
  const taxableTotal = orders.reduce((s, o) => s + o.subtotal, 0) + 2964000

  const exportCsv = () => {
    const header = 'Category,PiecesSold,RevenueINR,GrossMarginPct\n'
    const rows = CATEGORY_SALES.map(
      (c) => `"${c.category}",${c.units},${c.revenue},${c.marginPct}%`,
    ).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'vips-india-gst-sales-report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F]">
            Financial & Tax Analytics
          </p>
          <h3 className="font-serif text-2xl font-medium">Sales, Profit Margin & GST Report</h3>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#C59B5F]/50 bg-[#FCF9F4] text-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#4A0E1B]" /> Export Excel / CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* GST Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F]">
            Taxable Wholesale Value (Q4)
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold">{formatINR(taxableTotal)}</p>
        </div>
        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F]">
            Total Output GST (5% Slab · HSN 6204)
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#4A0E1B]">
            {formatINR(orderGstTotal)}
          </p>
        </div>
        <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F]">
            Blended Factory Gross Margin
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#1F5C42]">33.8%</p>
        </div>
      </div>

      {/* Category & Margin Breakdown */}
      <div className="bg-[#FCF9F4] border border-[#C59B5F]/35 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#1A1615] text-[#F9F5EF] uppercase tracking-[0.14em] text-[10px]">
            <tr>
              <th className="p-3.5">Category</th>
              <th className="p-3.5 text-right">Pieces Dispatched</th>
              <th className="p-3.5 text-right">Wholesale Revenue</th>
              <th className="p-3.5 text-right">Gross Margin</th>
              <th className="p-3.5 text-right">Est. Profit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C59B5F]/20">
            {CATEGORY_SALES.map((row) => (
              <tr key={row.category}>
                <td className="p-3.5 font-medium">{row.category}</td>
                <td className="p-3.5 text-right">{row.units.toLocaleString('en-IN')}</td>
                <td className="p-3.5 text-right font-semibold">{formatINR(row.revenue)}</td>
                <td className="p-3.5 text-right text-[#1F5C42] font-semibold">
                  {row.marginPct}%
                </td>
                <td className="p-3.5 text-right">
                  {formatINR(Math.round((row.revenue * row.marginPct) / 100))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
