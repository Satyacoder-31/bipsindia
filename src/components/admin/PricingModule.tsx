import { useState } from 'react'
import { Plus, Tag } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

export function PricingModule() {
  const {
    products,
    coupons,
    seasonalSaleActive,
    seasonalSalePct,
    updateProductPricing,
    toggleCoupon,
    addCoupon,
    toggleSeasonalSale,
  } = useAdminStore()

  const [newCode, setNewCode] = useState('')
  const [newValue, setNewValue] = useState(5)

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCode.trim()) return
    addCoupon({
      code: newCode.trim().toUpperCase(),
      description: `${newValue}% wholesale trade discount`,
      type: 'percentage',
      value: newValue,
      minOrder: 20000,
      active: true,
    })
    setNewCode('')
  }

  return (
    <div className="space-y-6">
      {/* Seasonal Sale & Coupons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC191]">
            Global Trade Campaign
          </p>
          <h3 className="font-serif text-2xl">Seasonal Wholesale Markdown</h3>
          <p className="text-xs text-[#F9F5EF]/75">
            Activate a site-wide {seasonalSalePct}% festive trade rebate across all 32 kurti SKUs
            without altering base MRP.
          </p>
          <button
            type="button"
            onClick={toggleSeasonalSale}
            className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer ${
              seasonalSaleActive
                ? 'bg-[#1F5C42] text-[#F9F5EF]'
                : 'bg-[#C59B5F] text-[#1A1615]'
            }`}
          >
            {seasonalSaleActive
              ? `Seasonal Sale ACTIVE (-${seasonalSalePct}%)`
              : 'Enable Seasonal Sale'}
          </button>
        </div>

        <div className="lg:col-span-7 p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-medium">Wholesale Discount Coupons</h3>
            <Tag className="w-4 h-4 text-[#C59B5F]" />
          </div>

          <form onSubmit={handleAddCoupon} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Coupon code (e.g. DIWALI10)"
              className="flex-1 min-w-[160px] bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2 text-xs uppercase"
            />
            <input
              type="number"
              min={1}
              max={40}
              value={newValue}
              onChange={(e) => setNewValue(Number(e.target.value))}
              className="w-20 bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add % Code
            </button>
          </form>

          <div className="divide-y divide-[#C59B5F]/20 text-xs">
            {coupons.map((c) => (
              <div key={c.id} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono font-bold text-[#4A0E1B]">{c.code}</span>
                  <span className="ml-2 text-[#6E635E]">{c.description}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCoupon(c.id)}
                  className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] cursor-pointer ${
                    c.active
                      ? 'bg-[#1F5C42] text-white'
                      : 'bg-[#EFE7DB] text-[#6E635E]'
                  }`}
                >
                  {c.active ? 'Active' : 'Paused'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wholesale Tier & MOQ Matrix */}
      <div className="bg-[#FCF9F4] border border-[#C59B5F]/35 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#1A1615] text-[#F9F5EF] uppercase tracking-[0.14em] text-[10px]">
            <tr>
              <th className="p-3.5">SKU & Kurti</th>
              <th className="p-3.5">6–11 Pcs (Base ₹)</th>
              <th className="p-3.5">12–49 Pcs (-7%)</th>
              <th className="p-3.5">50+ Pcs (-13%)</th>
              <th className="p-3.5">MOQ (Sets)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C59B5F]/20">
            {products.slice(0, 12).map((p) => (
              <tr key={p.id}>
                <td className="p-3.5">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-[10px] font-mono text-[#8E6D3F]">{p.sku}</p>
                </td>
                <td className="p-3.5">
                  <input
                    type="number"
                    value={p.basePrice}
                    onChange={(e) =>
                      updateProductPricing(p.id, Math.max(100, Number(e.target.value)), p.moqPacks)
                    }
                    className="w-24 bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-1.5 font-semibold"
                  />
                </td>
                <td className="p-3.5 text-[#6E635E]">{formatINR(p.tiers[1].price)}</td>
                <td className="p-3.5 text-[#1F5C42] font-semibold">
                  {formatINR(p.tiers[2].price)}
                </td>
                <td className="p-3.5">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={p.moqPacks}
                    onChange={(e) =>
                      updateProductPricing(p.id, p.basePrice, Math.max(1, Number(e.target.value)))
                    }
                    className="w-16 bg-[#F9F5EF] border border-[#C59B5F]/40 px-2 py-1.5"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
