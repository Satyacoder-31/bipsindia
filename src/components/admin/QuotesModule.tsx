import { ArrowRightCircle, MessageCircle } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

export function QuotesModule() {
  const { quotes, updateQuoteStatus, convertQuoteToOrder } = useAdminStore()

  return (
    <div className="space-y-4">
      {quotes.map((q) => (
        <div
          key={q.id}
          className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold text-[#4A0E1B]">{q.quoteNumber}</span>
              <span className="px-2.5 py-0.5 bg-[#EFE7DB] text-[#1A1615] uppercase tracking-[0.16em] text-[10px] font-semibold">
                {q.status}
              </span>
              {q.privateLabel && (
                <span className="px-2.5 py-0.5 bg-[#4A0E1B] text-[#DFC191] uppercase tracking-[0.14em] text-[10px]">
                  Private Label
                </span>
              )}
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#1A1615]">
              {q.businessName} · {q.city}
            </h3>
            <p className="text-[#6E635E]">
              {q.contactName} ({q.phone}) · {q.estimatedPcs} Pcs · SKUs: {q.skus.join(', ')}
            </p>
            <p className="text-[#1A1615] italic">“{q.notes}”</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="block text-[9px] uppercase tracking-[0.16em] text-[#8E6D3F]">
                Quoted Value (₹)
              </label>
              <input
                type="number"
                value={q.quotedAmount}
                onChange={(e) =>
                  updateQuoteStatus(q.id, 'Quoted', Number(e.target.value))
                }
                className="w-32 bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2 font-semibold"
              />
            </div>

            <a
              href={`https://wa.me/${q.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                `Hello ${q.contactName}, VIPS India has prepared quote ${q.quoteNumber} for ${formatINR(q.quotedAmount)} (${q.estimatedPcs} pcs).`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#C59B5F]/50 bg-[#F9F5EF] hover:bg-[#EFE7DB]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#1F5C42]" /> Send Quote
            </a>

            {q.status !== 'Converted' && (
              <button
                type="button"
                onClick={() => convertQuoteToOrder(q.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] uppercase tracking-[0.16em] text-[10px] font-semibold cursor-pointer"
              >
                <ArrowRightCircle className="w-3.5 h-3.5" /> Convert to Order
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
