import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Minus,
  Package,
  Play,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
  ZoomIn,
} from 'lucide-react'
import { ProductCard } from '@/components/catalog/ProductCard'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'

const SIZE_CHART = [
  { size: 'S', bust: '36"', waist: '32"', hip: '39"', length: '43–45"' },
  { size: 'M', bust: '38"', waist: '34"', hip: '41"', length: '43–45"' },
  { size: 'L', bust: '40"', waist: '36"', hip: '43"', length: '44–46"' },
  { size: 'XL', bust: '42"', waist: '38"', hip: '45"', length: '44–46"' },
  { size: 'XXL', bust: '44"', waist: '40"', hip: '47"', length: '45–47"' },
  { size: '3XL–6XL', bust: '46–52"', waist: '42–48"', hip: '49–55"', length: '45–48"' },
]

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0]

  const [activeImg, setActiveImg] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [packCount, setPackCount] = useState(product.moqPacks)
  const [activeTab, setActiveTab] = useState<'specs' | 'size-chart' | 'video'>('specs')
  const [sampleRequested, setSampleRequested] = useState(false)
  const [quickProduct, setQuickProduct] = useState<KurtiProduct | null>(null)

  const addItem = useCartStore((s) => s.addItem)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)

  useEffect(() => {
    setActiveImg(0)
    setZoomed(false)
    setPackCount(product.moqPacks)
    setSampleRequested(false)
  }, [product])

  const totalPieces = packCount * product.pcsPerPack
  const activeTier =
    [...product.tiers].reverse().find((t) => totalPieces >= t.minQty) ?? product.tiers[0]

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category),
  ).slice(0, 4)

  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    brand: { '@type': 'Brand', name: 'VIPS India' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.basePrice,
      availability: 'https://schema.org/InStock',
    },
  }

  const handleAddToOrder = () => {
    addItem({
      id: product.id,
      sku: product.sku,
      name: product.name,
      fabric: product.fabric,
      image: product.image,
      packLabel: product.packLabel,
      pcsPerPack: product.pcsPerPack,
      packCount,
      unitPrice: activeTier.price,
      moqPacks: product.moqPacks,
    })
  }

  const handleRequestSample = () => {
    addItem({
      id: `${product.id}-sample`,
      sku: `${product.sku}-SMP`,
      name: `${product.name} (1-Pc Sample)`,
      fabric: product.fabric,
      image: product.image,
      packLabel: 'Single Evaluation Sample (Size M)',
      pcsPerPack: 1,
      packCount: 1,
      unitPrice: Math.round(product.basePrice * 1.15),
      moqPacks: 1,
    })
    setSampleRequested(true)
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6E635E] mb-8">
        <Link to="/" className="hover:text-[#4A0E1B]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#4A0E1B]">Catalog</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#1A1615] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => setZoomed((z) => !z)}
            className="relative aspect-[3/4] overflow-hidden bg-[#EFE7DB] border border-[#C59B5F]/35 cursor-zoom-in"
          >
            <img
              src={product.gallery[activeImg] ?? product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                zoomed ? 'scale-150' : 'scale-100'
              }`}
            />
            <span className="absolute bottom-4 right-4 bg-[#1A0B0E]/80 text-[#DFC191] px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] inline-flex items-center gap-1.5">
              <ZoomIn className="w-3.5 h-3.5" /> {zoomed ? 'Click to Reset' : 'Click to Zoom'}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => {
                  setActiveImg(i)
                  setZoomed(false)
                }}
                className={`aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${
                  activeImg === i
                    ? 'border-[#4A0E1B] ring-1 ring-[#4A0E1B]'
                    : 'border-[#C59B5F]/30 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}

            {product.hasVideo && (
              <button
                type="button"
                onClick={() => setActiveTab('video')}
                className="aspect-[3/4] bg-[#1A0B0E] text-[#DFC191] border border-[#C59B5F]/40 flex flex-col items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.18em] cursor-pointer hover:bg-[#4A0E1B] transition-colors"
              >
                <Play className="w-5 h-5" />
                <span>Drape Video</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Wholesale Ordering Panel */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8E6D3F]">
              <span>SKU: {product.sku}</span>
              <span className="inline-flex items-center gap-1.5 text-[#1F5C42] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready Stock ({product.stockPacks} Sets)
              </span>
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1A1615] leading-[1.1]">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-[#6E635E] leading-relaxed">{product.description}</p>
          </div>

          {/* Wholesale Tier Pricing */}
          <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E6D3F] font-semibold">
                Factory Tier Pricing (Ex-Ahmedabad, +5% GST)
              </p>
              <span className="text-xs text-[#6E635E]">Retail MRP: {formatINR(product.mrp)}</span>
            </div>

            {isWholesaleApproved ? (
              <div className="grid grid-cols-3 gap-3">
                {product.tiers.map((tier) => {
                  const isCurrent = tier.label === activeTier.label
                  return (
                    <div
                      key={tier.label}
                      className={`p-3 border transition-all ${
                        isCurrent
                          ? 'border-[#4A0E1B] bg-[#4A0E1B] text-[#F9F5EF]'
                          : 'border-[#C59B5F]/30 bg-[#F9F5EF]'
                      }`}
                    >
                      <p
                        className={`text-[10px] uppercase tracking-[0.16em] ${
                          isCurrent ? 'text-[#DFC191]' : 'text-[#6E635E]'
                        }`}
                      >
                        {tier.label}
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold">
                        {formatINR(tier.price)}
                      </p>
                      <p
                        className={`text-[10px] ${
                          isCurrent ? 'text-[#F9F5EF]/75' : 'text-[#6E635E]'
                        }`}
                      >
                        per piece
                      </p>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="p-4 bg-[#1A0B0E] text-[#F9F5EF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <Lock className="w-4 h-4 text-[#C59B5F] shrink-0" />
                  <span>Register your GSTIN/Shop to unlock factory tier pricing.</span>
                </div>
                <Link
                  to="/wholesale-register"
                  className="px-4 py-2 bg-[#C59B5F] text-[#1A1615] text-[10px] uppercase tracking-[0.18em] font-semibold shrink-0"
                >
                  Apply Now
                </Link>
              </div>
            )}
          </div>

          {/* Size-Set / Ratio Pack Info */}
          <div className="p-5 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.2em] text-[#8E6D3F] font-semibold flex items-center gap-2">
                <Package className="w-4 h-4 text-[#4A0E1B]" /> Size Ratio Pack
              </span>
              <span className="font-medium text-[#1A1615]">{product.packLabel}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <div
                  key={s}
                  className="px-3.5 py-2 border border-[#C59B5F]/40 bg-[#F9F5EF] text-xs font-medium text-[#1A1615]"
                >
                  {s} · 1 pc
                </div>
              ))}
            </div>

            {/* MOQ Enforced Pack Stepper */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C59B5F]/20">
              <div>
                <p className="text-xs font-medium text-[#1A1615]">
                  Quantity (MOQ: {product.moqPacks} {product.moqPacks === 1 ? 'Set' : 'Sets'} /{' '}
                  {product.moqPieces} Pcs)
                </p>
                <p className="text-[11px] text-[#6E635E]">
                  Order 12+ or 50+ pieces to unlock deeper slab rates.
                </p>
              </div>

              <div className="inline-flex items-center border border-[#C59B5F]/50 bg-[#F9F5EF] self-start">
                <button
                  type="button"
                  onClick={() => setPackCount(Math.max(product.moqPacks, packCount - 1))}
                  disabled={packCount <= product.moqPacks}
                  className="px-3.5 py-2.5 disabled:opacity-35 cursor-pointer"
                  aria-label="Decrease sets"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-semibold">
                  {packCount} {packCount === 1 ? 'Set' : 'Sets'} ({totalPieces} pcs)
                </span>
                <button
                  type="button"
                  onClick={() => setPackCount(packCount + 1)}
                  className="px-3.5 py-2.5 cursor-pointer"
                  aria-label="Increase sets"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <MagneticButton
                variant="maroon"
                size="lg"
                className="flex-1"
                onClick={handleAddToOrder}
              >
                Add to Order ({totalPieces} Pcs
                {isWholesaleApproved ? ` · ${formatINR(activeTier.price * totalPieces)}` : ''})
              </MagneticButton>
              <MagneticButton
                variant="outline"
                size="lg"
                onClick={handleRequestSample}
                className="text-[#4A0E1B] border-[#4A0E1B]/45"
              >
                <Sparkles className="w-4 h-4" />
                {sampleRequested ? 'Sample Added' : 'Request Sample (1 Pc)'}
              </MagneticButton>
            </div>
            <p className="text-[11px] text-[#6E635E] flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4A0E1B]" />
              Dispatches from Ahmedabad within 24–48 hrs · 100% Defect Replacement Guarantee
            </p>
          </div>

          {/* Specs / Size Chart / Video Tabs */}
          <div className="pt-4 border-t border-[#C59B5F]/25">
            <div className="flex gap-6 border-b border-[#C59B5F]/20 text-xs uppercase tracking-[0.2em]">
              {[
                { id: 'specs', label: 'Fabric & Craft' },
                { id: 'size-chart', label: 'Size Chart' },
                { id: 'video', label: 'Garment Reel' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                    activeTab === t.id
                      ? 'border-[#4A0E1B] text-[#4A0E1B] font-semibold'
                      : 'border-transparent text-[#6E635E]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'specs' && (
              <dl className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-xs">
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Fabric</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Weight / Lining</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.gsm}</dd>
                </div>
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Craftsmanship</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.embroidery}</dd>
                </div>
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Garment Length</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.lengthInches}</dd>
                </div>
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Color</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.color}</dd>
                </div>
                <div>
                  <dt className="text-[#8E6D3F] uppercase tracking-[0.16em]">Wash Care</dt>
                  <dd className="mt-0.5 font-medium text-[#1A1615]">{product.care}</dd>
                </div>
              </dl>
            )}

            {activeTab === 'size-chart' && (
              <div className="mt-4 overflow-x-auto">
                <p className="text-[11px] text-[#6E635E] mb-2 flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#8E6D3F]" /> Standard Indian Garment Measurements (in inches)
                </p>
                <table className="w-full text-xs text-left border border-[#C59B5F]/30">
                  <thead className="bg-[#EFE7DB] text-[#1A1615]">
                    <tr>
                      <th className="p-2.5">Size</th>
                      <th className="p-2.5">Bust</th>
                      <th className="p-2.5">Waist</th>
                      <th className="p-2.5">Hip</th>
                      <th className="p-2.5">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C59B5F]/20 bg-[#FCF9F4]">
                    {SIZE_CHART.map((row) => (
                      <tr key={row.size}>
                        <td className="p-2.5 font-semibold">{row.size}</td>
                        <td className="p-2.5">{row.bust}</td>
                        <td className="p-2.5">{row.waist}</td>
                        <td className="p-2.5">{row.hip}</td>
                        <td className="p-2.5">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="mt-4 p-6 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 text-center space-y-2">
                <Play className="w-8 h-8 text-[#DFC191] mx-auto" />
                <p className="font-serif text-xl">Atelier 360° Fabric Drape Preview</p>
                <p className="text-xs text-[#F9F5EF]/70 max-w-md mx-auto">
                  Video reels are uploaded per style from the Admin Inventory module, or request a
                  live WhatsApp fabric showcase at +91 93744 42511.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <GoldDivider ornament className="my-20" />

      {/* Related Products */}
      <section className="pb-20 lg:pb-0">
        <h2 className="font-serif text-3xl font-medium text-[#1A1615] mb-8">
          Recommended Wholesale Pairings
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onQuickView={setQuickProduct}
            />
          ))}
        </div>
      </section>

      {/* Sticky Mobile Wholesale Order Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FCF9F4]/95 backdrop-blur-md border-t border-[#C59B5F]/40 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_30px_rgba(26,22,21,0.12)]">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#8E6D3F] truncate">
            {packCount} {packCount === 1 ? 'Set' : 'Sets'} · {totalPieces} Pcs
          </p>
          <p className="text-sm font-semibold text-[#1A1615]">
            {isWholesaleApproved
              ? `${formatINR(activeTier.price)}/pc · ${formatINR(activeTier.price * totalPieces)}`
              : 'Trade Rate Locked'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToOrder}
          className="px-5 py-3 bg-[#4A0E1B] text-[#F9F5EF] text-[11px] uppercase tracking-[0.18em] font-medium shrink-0 cursor-pointer"
        >
          Add to Order
        </button>
      </div>

      <QuickViewModal product={quickProduct} onClose={() => setQuickProduct(null)} />
    </div>
  )
}
