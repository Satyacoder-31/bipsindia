import { Printer, X } from 'lucide-react'
import { VIPS_CONTACT, formatINR } from '@/lib/utils'
import type { BuyerOrder, BuyerProfile } from '@/store/useAuthStore'

interface GstInvoiceModalProps {
  order: BuyerOrder | null
  buyer: BuyerProfile | null
  onClose: () => void
}

export function GstInvoiceModal({ order, buyer, onClose }: GstInvoiceModalProps) {
  if (!order) return null

  const isGujarat = buyer?.state?.toLowerCase() === 'gujarat'
  const cgst = isGujarat ? Math.round(order.gstAmount / 2) : 0
  const sgst = isGujarat ? order.gstAmount - cgst : 0
  const igst = isGujarat ? 0 : order.gstAmount

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1A0B0E]/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-white text-[#1A1615] border border-[#C59B5F] shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-10"
      >
        <div className="flex items-center justify-between border-b border-[#C59B5F]/35 pb-4 mb-6 print:hidden">
          <span className="text-xs uppercase tracking-[0.22em] text-[#8E6D3F] font-semibold">
            GST Tax Invoice Preview
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 border border-[#C59B5F]/40 cursor-pointer"
              aria-label="Close invoice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Tax Invoice Body */}
        <div className="space-y-6 text-xs">
          <div className="flex flex-col sm:flex-row justify-between gap-4 border-b border-gray-200 pb-5">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#4A0E1B]">VIPS INDIA</h2>
              <p className="font-medium">VIPS India Apparel Pvt. Ltd.</p>
              <p className="text-gray-600 max-w-xs mt-1">{VIPS_CONTACT.address}</p>
              <p className="mt-1 font-semibold">Supplier GSTIN: 24AABCB9412K1Z8</p>
            </div>
            <div className="sm:text-right space-y-1">
              <p className="text-sm font-bold uppercase tracking-wider">Tax Invoice</p>
              <p>Invoice No: <strong>{order.invoiceNumber}</strong></p>
              <p>Order Ref: {order.orderNumber}</p>
              <p>Date: {order.createdAt}</p>
              <p>LR / Docket: {order.lrNumber || 'Pending Dispatch'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F9F5EF] p-4 border border-[#C59B5F]/30">
            <div>
              <p className="uppercase tracking-wider text-[10px] text-[#8E6D3F] font-semibold">
                Billed & Shipped To
              </p>
              <p className="font-bold text-sm mt-1">{buyer?.businessName ?? 'Wholesale Buyer'}</p>
              <p>{order.shippingAddress}</p>
              <p className="mt-1 font-medium">Buyer GSTIN: {order.buyerGstin || 'Unregistered'}</p>
            </div>
            <div className="sm:text-right">
              <p className="uppercase tracking-wider text-[10px] text-[#8E6D3F] font-semibold">
                Transport & Payment
              </p>
              <p className="mt-1">Carrier: {order.transporterName}</p>
              <p>Payment: {order.paymentMethod} ({order.paymentStatus})</p>
              <p>Place of Supply: {buyer?.state ?? 'Gujarat'}</p>
            </div>
          </div>

          <table className="w-full border-collapse border border-gray-200">
            <thead className="bg-[#1A1615] text-[#F9F5EF]">
              <tr>
                <th className="p-2.5 text-left">SKU & Item Description</th>
                <th className="p-2.5 text-center">HSN</th>
                <th className="p-2.5 text-center">Sets / Pcs</th>
                <th className="p-2.5 text-right">Rate/Pc</th>
                <th className="p-2.5 text-right">Taxable Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {order.items.map((item) => {
                const pcs = item.pcsPerPack * item.packCount
                return (
                  <tr key={item.id}>
                    <td className="p-2.5">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-[11px] text-gray-500">
                        {item.sku} · {item.packLabel}
                      </p>
                    </td>
                    <td className="p-2.5 text-center">6204</td>
                    <td className="p-2.5 text-center">
                      {item.packCount} Sets ({pcs} pcs)
                    </td>
                    <td className="p-2.5 text-right">{formatINR(item.unitPrice)}</td>
                    <td className="p-2.5 text-right font-medium">
                      {formatINR(item.unitPrice * pcs)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-full sm:w-72 space-y-1.5 border border-gray-200 p-4">
              <div className="flex justify-between">
                <span>Taxable Subtotal</span>
                <span>{formatINR(order.subtotal)}</span>
              </div>
              {isGujarat ? (
                <>
                  <div className="flex justify-between text-gray-600">
                    <span>CGST (2.5%)</span>
                    <span>{formatINR(cgst)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>SGST (2.5%)</span>
                    <span>{formatINR(sgst)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-gray-600">
                  <span>IGST (5%)</span>
                  <span>{formatINR(igst)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Freight / Transport</span>
                <span>{order.shippingAmount === 0 ? 'Complimentary' : formatINR(order.shippingAmount)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm border-t border-gray-300 pt-2">
                <span>Grand Total (INR)</span>
                <span className="text-[#4A0E1B]">{formatINR(order.totalAmount)}</span>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-gray-500 border-t border-gray-200 pt-3">
            Computer-generated GST Tax Invoice · Subject to Ahmedabad, Gujarat jurisdiction · VIPS India Wholesale Desk {VIPS_CONTACT.phoneDisplay}
          </p>
        </div>
      </div>
    </div>
  )
}
