import { CheckCircle2, XCircle } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

export function CustomersModule() {
  const { buyers, updateBuyerStatus, updateBuyerCredit } = useAdminStore()

  return (
    <div className="space-y-4">
      {buyers.map((buyer) => (
        <div
          key={buyer.id}
          className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-serif text-2xl font-medium text-[#1A1615]">
                {buyer.businessName}
              </h3>
              <span
                className={`px-2.5 py-0.5 uppercase tracking-[0.16em] text-[10px] font-semibold ${
                  buyer.status === 'approved'
                    ? 'bg-[#1F5C42] text-white'
                    : buyer.status === 'pending'
                      ? 'bg-[#C59B5F] text-[#1A1615]'
                      : 'bg-[#4A0E1B] text-white'
                }`}
              >
                {buyer.status}
              </span>
              {buyer.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-[#EFE7DB] text-[#1A1615] text-[10px]">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-[#6E635E]">
              {buyer.contactName} · {buyer.phone} · {buyer.email}
            </p>
            <p className="text-[#1A1615]">
              {buyer.city}, {buyer.state} · GSTIN:{' '}
              <strong className="font-mono">{buyer.gstin}</strong> · Lifetime Spend:{' '}
              <strong>{formatINR(buyer.totalSpend)}</strong> ({buyer.totalOrders} orders)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="block text-[9px] uppercase tracking-[0.16em] text-[#8E6D3F]">
                Credit Limit (₹)
              </label>
              <input
                type="number"
                step={25000}
                value={buyer.creditLimit}
                onChange={(e) =>
                  updateBuyerCredit(buyer.id, Number(e.target.value), buyer.customDiscountPct)
                }
                className="w-28 bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-1.5"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-[0.16em] text-[#8E6D3F]">
                Custom Disc %
              </label>
              <input
                type="number"
                min={0}
                max={20}
                value={buyer.customDiscountPct}
                onChange={(e) =>
                  updateBuyerCredit(buyer.id, buyer.creditLimit, Number(e.target.value))
                }
                className="w-20 bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-1.5"
              />
            </div>

            <div className="flex gap-2 pt-3">
              <button
                type="button"
                onClick={() => updateBuyerStatus(buyer.id, 'approved')}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#1F5C42] text-white uppercase tracking-[0.14em] text-[10px] cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                type="button"
                onClick={() => updateBuyerStatus(buyer.id, 'rejected')}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#4A0E1B]/45 text-[#4A0E1B] uppercase tracking-[0.14em] text-[10px] cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
