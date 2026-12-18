import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  FileText,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Truck,
} from 'lucide-react'
import { GstInvoiceModal } from '@/components/account/GstInvoiceModal'
import { ProductCard } from '@/components/catalog/ProductCard'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { type BuyerOrder, useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'

export function AccountPage() {
  const {
    buyer,
    addresses,
    orders,
    signInDemoBuyer,
    logout,
    addAddress,
    setDefaultAddress,
    removeAddress,
  } = useAuthStore()

  const addItem = useCartStore((s) => s.addItem)
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen)
  const wishlistIds = useWishlistStore((s) => s.ids)

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist' | 'profile'>('orders')
  const [invoiceOrder, setInvoiceOrder] = useState<BuyerOrder | null>(null)
  const [quickProduct, setQuickProduct] = useState<KurtiProduct | null>(null)

  // New Address Form
  const [showAddrForm, setShowAddrForm] = useState(false)
  const [addrLabel, setAddrLabel] = useState('')
  const [addrLine, setAddrLine] = useState('')
  const [addrCity, setAddrCity] = useState('')
  const [addrState, setAddrState] = useState('Gujarat')
  const [addrPin, setAddrPin] = useState('')
  const [addrTransporter, setAddrTransporter] = useState('VRL Logistics')

  if (!buyer) {
    return (
      <div className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-2xl text-center">
        <div className="p-10 bg-[#FCF9F4] border border-[#C59B5F]/40 space-y-5">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#8E6D3F]">
            B2B Buyer Portal
          </p>
          <h1 className="font-serif text-4xl font-medium text-[#1A1615]">
            Sign In to Your Trade Account
          </h1>
          <p className="text-sm text-[#6E635E]">
            Access order tracking, GST tax invoices, one-click reorders, and saved boutique addresses.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <MagneticButton variant="maroon" onClick={signInDemoBuyer}>
              Sign In as Demo Buyer (Vastra Couture)
            </MagneticButton>
            <Link to="/wholesale-register">
              <MagneticButton variant="outline" className="text-[#4A0E1B] border-[#4A0E1B]/45">
                Register / Login
              </MagneticButton>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id))

  const handleReorder = (order: BuyerOrder) => {
    order.items.forEach((item) => {
      addItem({ ...item })
    })
    setDrawerOpen(true)
  }

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault()
    addAddress({
      label: addrLabel || 'Branch Store',
      recipientName: buyer.contactName,
      phone: buyer.phone,
      line1: addrLine,
      city: addrCity,
      state: addrState,
      pincode: addrPin,
      transporterPreference: addrTransporter,
      isDefault: addresses.length === 0,
    })
    setShowAddrForm(false)
    setAddrLabel('')
    setAddrLine('')
    setAddrCity('')
    setAddrPin('')
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C59B5F]/25">
        <div>
          <SectionHeading
            eyebrow={`Buyer Portal · ${buyer.city}, ${buyer.state}`}
            title={buyer.businessName}
            subtitle={`Contact: ${buyer.contactName} · GSTIN: ${buyer.gstin || 'Unregistered Boutique'}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold ${
              buyer.approvalStatus === 'approved'
                ? 'bg-[#1F5C42] text-[#F9F5EF]'
                : 'bg-[#C59B5F] text-[#1A1615]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> {buyer.approvalStatus} Trade Account
          </span>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#C59B5F]/45 text-xs hover:bg-[#4A0E1B] hover:text-[#F9F5EF] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 py-6 border-b border-[#C59B5F]/20">
        {[
          { id: 'orders', label: `Orders & Tracking (${orders.length})`, icon: Package },
          { id: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
          { id: 'wishlist', label: `Wishlist (${savedProducts.length})`, icon: Heart },
          { id: 'profile', label: 'Business & Credit', icon: Building2 },
        ].map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF] font-medium'
                  : 'bg-[#FCF9F4] border-[#C59B5F]/35 text-[#1A1615] hover:border-[#4A0E1B]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#FCF9F4] border border-[#C59B5F]/35 p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#C59B5F]/20">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F]">
                    Order {order.orderNumber} · {order.createdAt}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#1A1615]">
                    {formatINR(order.totalAmount)}{' '}
                    <span className="text-xs font-sans text-[#6E635E]">
                      ({order.paymentMethod} · {order.paymentStatus})
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 bg-[#4A0E1B]/10 text-[#4A0E1B] text-[10px] uppercase tracking-[0.2em] font-semibold">
                    {order.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInvoiceOrder(order)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C59B5F]/50 text-xs hover:bg-[#EFE7DB] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#4A0E1B]" /> GST Invoice
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.16em] hover:bg-[#6E182B] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reorder in 1 Click
                  </button>
                </div>
              </div>

              {/* Tracking & Line Items */}
              <div className="flex flex-wrap items-center gap-6 text-xs bg-[#F9F5EF] p-3.5 border border-[#C59B5F]/20">
                <span className="inline-flex items-center gap-2 text-[#1A1615]">
                  <Truck className="w-4 h-4 text-[#4A0E1B]" />
                  Transporter: <strong>{order.transporterName}</strong>
                </span>
                <span>
                  LR / Docket Number:{' '}
                  <strong className="font-mono text-[#4A0E1B]">{order.lrNumber}</strong>
                </span>
                <span className="text-[#6E635E]">Ship to: {order.shippingAddress}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 p-3 border border-[#C59B5F]/20 bg-[#F9F5EF]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-16 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#8E6D3F]">{item.sku}</p>
                      <p className="text-sm font-medium text-[#1A1615] truncate">{item.name}</p>
                      <p className="text-xs text-[#6E635E]">
                        {item.packCount} Sets ({item.packCount * item.pcsPerPack} pcs) @{' '}
                        {formatINR(item.unitPrice)}/pc
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: SAVED ADDRESSES */}
      {activeTab === 'addresses' && (
        <div className="mt-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-serif text-2xl font-medium">Delivery & Warehouse Addresses</h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Address
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={handleAddAddress}
              className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/40 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <input
                type="text"
                required
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                placeholder="Label (e.g. Second Branch)"
                className="bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={addrTransporter}
                onChange={(e) => setAddrTransporter(e.target.value)}
                placeholder="Preferred Transporter (e.g. VRL Logistics)"
                className="bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={addrLine}
                onChange={(e) => setAddrLine(e.target.value)}
                placeholder="Street Address / Market Shop No."
                className="sm:col-span-2 bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                placeholder="City"
                className="bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={addrState}
                  onChange={(e) => setAddrState(e.target.value)}
                  placeholder="State"
                  className="bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  value={addrPin}
                  onChange={(e) => setAddrPin(e.target.value)}
                  placeholder="Pincode"
                  className="bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddrForm(false)}
                  className="px-4 py-2 border border-[#C59B5F]/40 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-6 border bg-[#FCF9F4] flex flex-col justify-between gap-4 ${
                  addr.isDefault ? 'border-[#4A0E1B]' : 'border-[#C59B5F]/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl font-medium">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#4A0E1B] text-[#F9F5EF]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-[#6E635E]">
                    {addr.recipientName} · {addr.phone}
                  </p>
                  <p className="mt-1 text-sm text-[#1A1615]">
                    {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="mt-2 text-xs text-[#8E6D3F]">
                    Preferred Transporter: {addr.transporterPreference}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-[#C59B5F]/20 text-xs">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-[#4A0E1B] hover:underline cursor-pointer"
                    >
                      Set as Default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeAddress(addr.id)}
                    className="ml-auto text-[#6E635E] hover:text-[#4A0E1B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: WISHLIST */}
      {activeTab === 'wishlist' && (
        <div className="mt-8">
          {savedProducts.length === 0 ? (
            <div className="p-12 bg-[#FCF9F4] border border-[#C59B5F]/30 text-center">
              <p className="font-serif text-2xl">No saved kurtis yet</p>
              <Link
                to="/shop"
                className="mt-4 inline-block px-6 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em]"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickProduct} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PROFILE & CREDIT */}
      {activeTab === 'profile' && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-3 text-sm">
            <h3 className="font-serif text-2xl font-medium">Registered Trade Entity</h3>
            <p><span className="text-[#6E635E]">Company:</span> {buyer.businessName}</p>
            <p><span className="text-[#6E635E]">Buyer:</span> {buyer.contactName}</p>
            <p><span className="text-[#6E635E]">Email:</span> {buyer.email}</p>
            <p><span className="text-[#6E635E]">Phone:</span> {buyer.phone}</p>
            <p><span className="text-[#6E635E]">GSTIN:</span> {buyer.gstin || 'Unregistered'}</p>
            <p><span className="text-[#6E635E]">Address:</span> {buyer.businessAddress}</p>
          </div>

          <div className="p-7 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 space-y-4">
            <h3 className="font-serif text-2xl font-medium text-[#DFC191]">
              Credit Line & Trade Terms
            </h3>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#281116] border border-[#C59B5F]/25">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC191]">
                  Approved Credit Limit
                </p>
                <p className="mt-1 font-serif text-3xl">{formatINR(buyer.creditLimit)}</p>
              </div>
              <div className="p-4 bg-[#281116] border border-[#C59B5F]/25">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC191]">
                  Outstanding Balance
                </p>
                <p className="mt-1 font-serif text-3xl">{formatINR(buyer.outstandingBalance)}</p>
              </div>
            </div>
            <p className="text-xs text-[#F9F5EF]/75">
              Preferred Carrier: <strong>{buyer.preferredTransporter}</strong> · Net 15-day credit
              settlement available on repeat dispatches.
            </p>
          </div>
        </div>
      )}

      <GstInvoiceModal
        order={invoiceOrder}
        buyer={buyer}
        onClose={() => setInvoiceOrder(null)}
      />
      <QuickViewModal product={quickProduct} onClose={() => setQuickProduct(null)} />
    </div>
  )
}
