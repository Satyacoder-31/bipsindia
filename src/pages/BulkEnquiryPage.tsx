import { useState } from 'react'
import { CheckCircle2, PackagePlus, Sparkles } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PRODUCTS } from '@/data/products'
import { VIPS_CONTACT } from '@/lib/utils'

export function BulkEnquiryPage() {
  const [selectedSkus, setSelectedSkus] = useState<string[]>([PRODUCTS[0].sku, PRODUCTS[1].sku])
  const [businessName, setBusinessName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [qtyRange, setQtyRange] = useState('50–150 pieces')
  const [privateLabel, setPrivateLabel] = useState(false)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleSku = (sku: string) => {
    setSelectedSkus((prev) =>
      prev.includes(sku) ? prev.filter((s) => s !== sku) : [...prev, sku],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl">
      <SectionHeading
        eyebrow="Bulk & Custom Manufacturing"
        title="Request a Wholesale Factory Quote"
        subtitle="Select styles below or specify custom volume, fabric GSM, and private-label neck tags. Quotes are issued within 4 business hours."
      />

      {submitted ? (
        <div className="mt-10 p-10 bg-[#FCF9F4] border border-[#C59B5F]/45 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#1F5C42] mx-auto" />
          <h2 className="font-serif text-3xl text-[#1A1615]">
            Enquiry Logged · Reference #BQ-{Math.floor(1000 + Math.random() * 8999)}
          </h2>
          <p className="text-sm text-[#6E635E] max-w-lg mx-auto">
            Thank you, <strong>{businessName || 'Partner'}</strong>. Our Ahmedabad sales desk will
            share a formal PDF proforma quote for <strong>{qtyRange}</strong> on WhatsApp (
            {phone || VIPS_CONTACT.phoneDisplay}) shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-6 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em] cursor-pointer"
          >
            Submit Another Quote
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left: Style Picker */}
          <div className="lg:col-span-5 bg-[#FCF9F4] border border-[#C59B5F]/35 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E6D3F] font-semibold flex items-center gap-2">
                <PackagePlus className="w-4 h-4 text-[#4A0E1B]" /> Select Reference Styles
              </p>
              <span className="text-xs text-[#4A0E1B] font-semibold">
                {selectedSkus.length} Selected
              </span>
            </div>

            <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1" data-lenis-prevent>
              {PRODUCTS.slice(0, 12).map((p) => {
                const active = selectedSkus.includes(p.sku)
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleSku(p.sku)}
                    className={`w-full p-2.5 border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#4A0E1B] bg-[#4A0E1B]/5'
                        : 'border-[#C59B5F]/25 bg-[#F9F5EF]'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-10 h-12 object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#1A1615] truncate">{p.name}</p>
                      <p className="text-[10px] text-[#8E6D3F]">
                        {p.sku} · {p.fabric}
                      </p>
                    </div>
                    <span
                      className={`w-4 h-4 border flex items-center justify-center text-[10px] ${
                        active ? 'bg-[#4A0E1B] border-[#4A0E1B] text-white' : 'border-[#C59B5F]'
                      }`}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Business Form */}
          <div className="lg:col-span-7 bg-[#FCF9F4] border border-[#C59B5F]/35 p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Boutique / Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Vastra Couture Studio"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  WhatsApp / Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  City & State *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Surat, Gujarat"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Estimated Order Volume
                </label>
                <select
                  value={qtyRange}
                  onChange={(e) => setQtyRange(e.target.value)}
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                >
                  <option>20–49 pieces</option>
                  <option>50–150 pieces</option>
                  <option>150–500 pieces (Custom Label Eligible)</option>
                  <option>500+ pieces (Distributor Rate)</option>
                </select>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 border border-[#C59B5F]/30 bg-[#F9F5EF] cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={privateLabel}
                onChange={(e) => setPrivateLabel(e.target.checked)}
                className="mt-0.5 accent-[#4A0E1B]"
              />
              <span>
                <strong className="text-[#1A1615] block">
                  Request Private Label / Custom Brand Tagging
                </strong>
                <span className="text-[#6E635E]">
                  Available for 150+ pcs per design with custom woven neck labels and hangtags.
                </span>
              </span>
            </label>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                Customization, Size Ratio, or Transporter Notes
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention preferred colorways, custom length adjustments, or preferred transport (e.g. VRL Logistics)..."
                className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
              />
            </div>

            <MagneticButton type="submit" variant="maroon" size="lg" className="w-full">
              <Sparkles className="w-4 h-4" /> Submit Bulk Quote Request
            </MagneticButton>
          </div>
        </form>
      )}
    </div>
  )
}
