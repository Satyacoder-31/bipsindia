import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Banknote,
  Building,
  CheckCircle2,
  CreditCard,
  FileText,
  Lock,
  MessageCircle,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react'
import { GstInvoiceModal } from '@/components/account/GstInvoiceModal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VIPS_CONTACT, formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'
import { type BuyerOrder, useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void }
  }
}

type PaymentOption = 'Razorpay' | 'Bank Transfer / NEFT' | 'Credit Terms' | 'COD'

export function CheckoutPage() {
  const { items, isWholesaleApproved, getSubtotal, getTotalPieces, clearCart } =
    useCartStore()
  const { buyer, addresses, placeOrder } = useAuthStore()
  const coupons = useAdminStore((s) => s.coupons)
  const settings = useAdminStore((s) => s.settings)

  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0]

  const [selectedAddrId, setSelectedAddrId] = useState(defaultAddr?.id ?? 'custom')
  const [customAddress, setCustomAddress] = useState('')
  const [gstin, setGstin] = useState(buyer?.gstin ?? '')
  const [transporter, setTransporter] = useState(
    defaultAddr?.transporterPreference ?? 'VRL Logistics',
  )
  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>('Razorpay')
  const [utrRef, setUtrRef] = useState('')
  const [couponInput, setCouponInput] = useState('')
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null)
  const [couponMessage, setCouponMessage] = useState('')
  const [processing, setProcessing] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<BuyerOrder | null>(null)
  const [showInvoice, setShowInvoice] = useState(false)

  const subtotal = getSubtotal()
  const totalPieces = getTotalPieces()

  const activeCoupon = coupons.find(
    (c) => c.code === appliedCouponCode && c.active && subtotal >= c.minOrder,
  )
  const discountAmount = activeCoupon
    ? activeCoupon.type === 'percentage'
      ? Math.round((subtotal * activeCoupon.value) / 100)
      : activeCoupon.value
    : 0

  const taxableSubtotal = Math.max(0, subtotal - discountAmount)
  const gstAmount = Math.round(taxableSubtotal * 0.05)
  const shippingAmount =
    taxableSubtotal >= settings.freeTransportThreshold || taxableSubtotal === 0 ? 0 : 450
  const grandTotal = taxableSubtotal + gstAmount + shippingAmount

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    const match = coupons.find((c) => c.code === code && c.active)
    if (!match) {
      setCouponMessage('Invalid or inactive coupon code.')
      return
    }
    if (subtotal < match.minOrder) {
      setCouponMessage(`Minimum order of ${formatINR(match.minOrder)} required for ${code}.`)
      return
    }
    setAppliedCouponCode(match.code)
    setCouponMessage(`Applied ${match.code} (${match.description})`)
  }

  const finalizeOrder = (paid: boolean) => {
    const addrObj = addresses.find((a) => a.id === selectedAddrId)
    const shippingAddressStr =
      selectedAddrId !== 'custom' && addrObj
        ? `${addrObj.line1}, ${addrObj.city} - ${addrObj.pincode}, ${addrObj.state}`
        : customAddress || buyer?.businessAddress || 'Ahmedabad Dispatch'

    const orderNum = `VIPS-2026-${Math.floor(1050 + Math.random() * 899)}`
    const newOrder: BuyerOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      invoiceNumber: `INV/26-27/${Math.floor(430 + Math.random() * 500)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: paid ? 'Confirmed' : 'Pending',
      paymentMethod,
      paymentStatus: paid ? 'Paid' : 'Pending',
      transporterName: transporter,
      lrNumber: '',
      subtotal: taxableSubtotal,
      gstAmount,
      shippingAmount,
      totalAmount: grandTotal,
      shippingAddress: shippingAddressStr,
      buyerGstin: gstin || 'Unregistered',
      items: items.map((i) => ({ ...i })),
    }

    placeOrder(newOrder)

    // Sync into Admin Console Orders & Notifications
    useAdminStore.setState((state) => ({
      orders: [newOrder, ...state.orders],
      notifications: [
        {
          id: `n-${Date.now()}`,
          type: 'order',
          title: `New Wholesale Order #${orderNum}`,
          detail: `${buyer?.businessName ?? 'Wholesale Buyer'} · ${formatINR(grandTotal)} (${paymentMethod})`,
          time: 'Just now',
          read: false,
        },
        ...state.notifications,
      ],
    }))

    clearCart()
    setConfirmedOrder(newOrder)
    setProcessing(false)
  }

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isWholesaleApproved || items.length === 0) return

    setProcessing(true)

    const rzpKey = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined
    if (paymentMethod === 'Razorpay' && rzpKey && !rzpKey.includes('xxxxx') && window.Razorpay) {
      const options = {
        key: rzpKey,
        amount: grandTotal * 100,
        currency: 'INR',
        name: 'VIPS India Wholesale',
        description: `Wholesale Kurti Order (${totalPieces} pcs)`,
        prefill: {
          name: buyer?.contactName,
          email: buyer?.email,
          contact: buyer?.phone,
        },
        theme: { color: '#4A0E1B' },
        handler: () => finalizeOrder(true),
        modal: { ondismiss: () => setProcessing(false) },
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
      return
    }

    window.setTimeout(() => {
      finalizeOrder(paymentMethod === 'Razorpay')
    }, 650)
  }

  if (confirmedOrder) {
    return (
      <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-3xl">
        <div className="p-8 sm:p-12 bg-[#FCF9F4] border border-[#C59B5F]/45 text-center space-y-5">
          <CheckCircle2 className="w-14 h-14 text-[#1F5C42] mx-auto" />
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#8E6D3F]">
            Wholesale Order Confirmed
          </p>
          <h1 className="font-serif text-4xl font-medium text-[#1A1615]">
            Order #{confirmedOrder.orderNumber}
          </h1>
          <p className="text-sm text-[#6E635E] max-w-lg mx-auto">
            Your parcel manifest ({formatINR(confirmedOrder.totalAmount)} incl. GST) has been
            sent to our Maskati Market, Ahmedabad dispatch floor via{' '}
            <strong>{confirmedOrder.transporterName}</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <MagneticButton variant="maroon" onClick={() => setShowInvoice(true)}>
              <FileText className="w-4 h-4" /> View / Download GST Invoice
            </MagneticButton>
            <a
              href={`https://wa.me/${VIPS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                `Hello VIPS India, I just placed wholesale order ${confirmedOrder.orderNumber} (${formatINR(confirmedOrder.totalAmount)}). Please share LR update once dispatched.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MagneticButton variant="gold">
                <MessageCircle className="w-4 h-4" /> Notify Desk on WhatsApp
              </MagneticButton>
            </a>
            <Link
              to="/account"
              className="px-5 py-3 border border-[#C59B5F]/50 text-xs uppercase tracking-[0.18em]"
            >
              Track in Buyer Portal
            </Link>
          </div>
        </div>

        <GstInvoiceModal
          order={showInvoice ? confirmedOrder : null}
          buyer={buyer}
          onClose={() => setShowInvoice(false)}
        />
      </div>
    )
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="B2B Checkout · Ahmedabad Dispatch"
        title="GST Billing & Freight Checkout"
        subtitle="Select your delivery hub, preferred Indian transporter, and wholesale payment mode."
      />

      {!isWholesaleApproved && (
        <div className="mt-6 p-5 bg-[#4A0E1B] text-[#F9F5EF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <Lock className="w-5 h-5 text-[#DFC191] shrink-0" />
            <span>
              Wholesale buyer approval is required before placing orders. Complete GST
              verification or toggle Trade Tier in the navigation bar to preview.
            </span>
          </div>
          <Link
            to="/wholesale-register"
            className="px-5 py-2.5 bg-[#C59B5F] text-[#1A1615] text-xs uppercase tracking-[0.18em] font-semibold shrink-0"
          >
            Verify Account
          </Link>
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-10 p-12 bg-[#FCF9F4] border border-[#C59B5F]/35 text-center space-y-4">
          <h2 className="font-serif text-3xl">Your Wholesale Bag is Empty</h2>
          <Link
            to="/shop"
            className="inline-block px-6 py-3 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em]"
          >
            Browse Kurti Catalog
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleCheckoutSubmit}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Column: Address, GST, Transporter, Payment */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Shipping Address */}
            <section className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
              <h2 className="font-serif text-2xl font-medium">1. Delivery Address & GSTIN</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setSelectedAddrId(addr.id)
                      setTransporter(addr.transporterPreference)
                    }}
                    className={`p-4 border text-left text-xs cursor-pointer transition-colors ${
                      selectedAddrId === addr.id
                        ? 'border-[#4A0E1B] bg-[#4A0E1B]/5'
                        : 'border-[#C59B5F]/30 bg-[#F9F5EF]'
                    }`}
                  >
                    <p className="font-semibold text-[#1A1615]">{addr.label}</p>
                    <p className="mt-1 text-[#6E635E]">
                      {addr.line1}, {addr.city} - {addr.pincode}
                    </p>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedAddrId('custom')}
                  className={`p-4 border text-left text-xs cursor-pointer ${
                    selectedAddrId === 'custom'
                      ? 'border-[#4A0E1B] bg-[#4A0E1B]/5'
                      : 'border-[#C59B5F]/30 bg-[#F9F5EF]'
                  }`}
                >
                  <p className="font-semibold">+ Enter Alternate Delivery Address</p>
                  <p className="mt-1 text-[#6E635E]">Ship to another branch or godown</p>
                </button>
              </div>

              {selectedAddrId === 'custom' && (
                <textarea
                  rows={2}
                  required
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  placeholder="Enter complete delivery address with city, state, and pincode"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
                />
              )}

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Billing GSTIN (for Input Tax Credit)
                </label>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="24AAHCV4921M1Z4"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm font-mono uppercase"
                />
              </div>
            </section>

            {/* 2. Transporter */}
            <section className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-medium">2. Transport & Freight Mode</h2>
                <Truck className="w-4 h-4 text-[#4A0E1B]" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {['VRL Logistics', 'TCI Express', 'SafeExpress', 'Delhivery B2B', 'Trackon', 'Self Pickup (Ahmedabad)'].map(
                  (carrier) => (
                    <button
                      key={carrier}
                      type="button"
                      onClick={() => setTransporter(carrier)}
                      className={`p-3 border text-left cursor-pointer ${
                        transporter === carrier
                          ? 'border-[#4A0E1B] bg-[#4A0E1B] text-[#F9F5EF]'
                          : 'border-[#C59B5F]/30 bg-[#F9F5EF]'
                      }`}
                    >
                      {carrier}
                    </button>
                  ),
                )}
              </div>
            </section>

            {/* 3. Payment Method */}
            <section className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
              <h2 className="font-serif text-2xl font-medium">3. Wholesale Payment Option</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    id: 'Razorpay' as const,
                    title: 'Razorpay Online (UPI / NetBanking / Card)',
                    sub: 'Instant confirmation & priority dispatch',
                    icon: CreditCard,
                    enabled: settings.razorpayEnabled,
                  },
                  {
                    id: 'Bank Transfer / NEFT' as const,
                    title: 'NEFT / RTGS Bank Transfer',
                    sub: 'Zero gateway fees for large cartons',
                    icon: Building,
                    enabled: settings.bankTransferEnabled,
                  },
                  {
                    id: 'Credit Terms' as const,
                    title: 'Approved Credit Line (Net 15 Days)',
                    sub: `Available limit: ${formatINR(Math.max(0, (buyer?.creditLimit ?? 0) - (buyer?.outstandingBalance ?? 0)))}`,
                    icon: ShieldCheck,
                    enabled: true,
                  },
                  {
                    id: 'COD' as const,
                    title: 'Cash on Delivery (Transport To-Pay)',
                    sub: 'For verified repeat wholesale buyers',
                    icon: Banknote,
                    enabled: settings.codEnabled,
                  },
                ]
                  .filter((p) => p.enabled)
                  .map((opt) => {
                    const Icon = opt.icon
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`p-4 border text-left flex items-start gap-3 cursor-pointer ${
                          paymentMethod === opt.id
                            ? 'border-[#4A0E1B] bg-[#4A0E1B]/5'
                            : 'border-[#C59B5F]/30 bg-[#F9F5EF]'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#4A0E1B] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#1A1615]">{opt.title}</p>
                          <p className="text-[11px] text-[#6E635E] mt-0.5">{opt.sub}</p>
                        </div>
                      </button>
                    )
                  })}
              </div>

              {paymentMethod === 'Bank Transfer / NEFT' && (
                <div className="p-4 bg-[#1A0B0E] text-[#F9F5EF] text-xs space-y-2">
                  <p className="text-[#DFC191] uppercase tracking-[0.18em] text-[10px]">
                    VIPS India Current Account (ICICI Bank, Maskati Market)
                  </p>
                  <p>A/C Name: VIPS India Apparel Pvt. Ltd. · A/C No: 002405019482 · IFSC: ICIC0000024</p>
                  <input
                    type="text"
                    value={utrRef}
                    onChange={(e) => setUtrRef(e.target.value)}
                    placeholder="Optional UTR / Reference Number (can also share on WhatsApp)"
                    className="w-full bg-[#281116] border border-[#C59B5F]/35 px-3 py-2 text-xs text-[#F9F5EF] mt-1"
                  />
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Summary & Coupons */}
          <aside className="lg:col-span-5 bg-[#FCF9F4] border border-[#C59B5F]/40 p-6 sm:p-8 space-y-5 sticky top-28">
            <h2 className="font-serif text-2xl font-medium border-b border-[#C59B5F]/25 pb-3">
              Order Summary ({totalPieces} Pieces)
            </h2>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 text-xs">
              {items.map((item) => {
                const pcs = item.pcsPerPack * item.packCount
                return (
                  <div key={item.id} className="flex justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#1A1615]">{item.name}</p>
                      <p className="text-[11px] text-[#6E635E]">
                        {item.packCount} Sets ({pcs} pcs) × {formatINR(item.unitPrice)}
                      </p>
                    </div>
                    <span className="font-semibold shrink-0">
                      {formatINR(item.unitPrice * pcs)}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Coupon */}
            <div className="pt-3 border-t border-[#C59B5F]/20 space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#8E6D3F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (Try VIPS500 or FESTIVE5)"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 pl-8 pr-3 py-2 text-xs uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-[#1A1615] text-[#F9F5EF] text-xs uppercase tracking-[0.16em] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponMessage && <p className="text-[11px] text-[#4A0E1B]">{couponMessage}</p>}
            </div>

            {/* Totals */}
            <div className="pt-3 border-t border-[#C59B5F]/25 space-y-2 text-xs">
              <div className="flex justify-between text-[#6E635E]">
                <span>Wholesale Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1F5C42]">
                  <span>Trade Coupon ({appliedCouponCode})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6E635E]">
                <span>GST (5% Apparel Slab · HSN 6204)</span>
                <span>{formatINR(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-[#6E635E]">
                <span>
                  Transport Handling (Free ≥ {formatINR(settings.freeTransportThreshold)})
                </span>
                <span>{shippingAmount === 0 ? 'Complimentary' : formatINR(shippingAmount)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#1A1615] pt-3 border-t border-[#C59B5F]/30">
                <span>Grand Total (INR)</span>
                <span className="text-[#4A0E1B]">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <MagneticButton
              type="submit"
              variant="maroon"
              size="lg"
              className="w-full"
              disabled={!isWholesaleApproved || processing}
            >
              {processing
                ? 'Confirming Wholesale Order...'
                : paymentMethod === 'Razorpay'
                  ? `Pay ${formatINR(grandTotal)} via Razorpay`
                  : `Place Order (${formatINR(grandTotal)})`}
            </MagneticButton>
          </aside>
        </form>
      )}
    </div>
  )
}
