import { useState } from 'react'
import { FileText, Printer, Truck } from 'lucide-react'
import { GstInvoiceModal } from '@/components/account/GstInvoiceModal'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'
import type { BuyerOrder, OrderStatus } from '@/store/useAuthStore'

const STATUS_FLOW: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Packed',
  'Dispatched',
  'Delivered',
  'Cancelled',
  'Returned',
]

export function OrdersModule() {
  const { orders, updateOrderDetails } = useAdminStore()
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All')
  const [invoiceOrder, setInvoiceOrder] = useState<BuyerOrder | null>(null)
  const [packingSlipOrder, setPackingSlipOrder] = useState<BuyerOrder | null>(null)

  const filtered =
    statusFilter === 'All' ? orders : orders.filter((o) => o.status === statusFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(['All', ...STATUS_FLOW] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
              statusFilter === st
                ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF]'
                : 'bg-[#FCF9F4] border-[#C59B5F]/35 text-[#1A1615]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((order) => (
          <div
            key={order.id}
            className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C59B5F]/20 pb-3">
              <div>
                <p className="font-mono font-bold text-sm text-[#4A0E1B]">
                  {order.orderNumber}
                </p>
                <p className="text-[#6E635E]">
                  {order.createdAt} · GSTIN: {order.buyerGstin} · {order.shippingAddress}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-xl font-semibold text-[#1A1615] mr-2">
                  {formatINR(order.totalAmount)}
                </span>
                <button
                  type="button"
                  onClick={() => setPackingSlipOrder(order)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C59B5F]/45 hover:bg-[#EFE7DB] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Packing Slip
                </button>
                <button
                  type="button"
                  onClick={() => setInvoiceOrder(order)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4A0E1B] text-[#F9F5EF] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> GST Invoice
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#8E6D3F] mb-1">
                  Order Status
                </label>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateOrderDetails(order.id, { status: e.target.value as OrderStatus })
                  }
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-2"
                >
                  {STATUS_FLOW.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#8E6D3F] mb-1">
                  Payment Status
                </label>
                <select
                  value={order.paymentStatus}
                  onChange={(e) =>
                    updateOrderDetails(order.id, {
                      paymentStatus: e.target.value as BuyerOrder['paymentStatus'],
                    })
                  }
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-2"
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#8E6D3F] mb-1">
                  Transporter
                </label>
                <select
                  value={order.transporterName}
                  onChange={(e) =>
                    updateOrderDetails(order.id, { transporterName: e.target.value })
                  }
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-2"
                >
                  <option>VRL Logistics</option>
                  <option>TCI Express</option>
                  <option>SafeExpress</option>
                  <option>Delhivery B2B</option>
                  <option>Trackon</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#8E6D3F] mb-1 flex items-center gap-1">
                  <Truck className="w-3 h-3" /> LR / Tracking No.
                </label>
                <input
                  type="text"
                  value={order.lrNumber}
                  onChange={(e) => updateOrderDetails(order.id, { lrNumber: e.target.value })}
                  placeholder="Enter LR / Docket"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-2.5 py-2 font-mono"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <GstInvoiceModal
        order={invoiceOrder}
        buyer={null}
        onClose={() => setInvoiceOrder(null)}
      />

      {/* Packing Slip Modal */}
      {packingSlipOrder && (
        <div
          onClick={() => setPackingSlipOrder(null)}
          className="fixed inset-0 z-50 bg-[#1A0B0E]/65 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white p-6 border border-[#C59B5F] space-y-4 text-xs"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <p className="font-serif text-2xl font-bold text-[#4A0E1B]">
                  VIPS INDIA · PACKING SLIP
                </p>
                <p>Dispatch Ref: {packingSlipOrder.orderNumber}</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-[#4A0E1B] text-white uppercase tracking-[0.16em] cursor-pointer"
              >
                Print Slip
              </button>
            </div>
            <p>
              <strong>Ship To:</strong> {packingSlipOrder.shippingAddress}
            </p>
            <p>
              <strong>Carrier:</strong> {packingSlipOrder.transporterName} (LR:{' '}
              {packingSlipOrder.lrNumber || 'Pending'})
            </p>
            <table className="w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">SKU</th>
                  <th className="p-2 text-left">Item</th>
                  <th className="p-2 text-center">Sets</th>
                  <th className="p-2 text-center">Total Pcs</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {packingSlipOrder.items.map((item) => (
                  <tr key={item.id}>
                    <td className="p-2 font-mono">{item.sku}</td>
                    <td className="p-2">{item.name}</td>
                    <td className="p-2 text-center">{item.packCount}</td>
                    <td className="p-2 text-center">{item.packCount * item.pcsPerPack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
