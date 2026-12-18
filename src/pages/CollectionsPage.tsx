import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '@/components/catalog/ProductCard'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type CollectionSlug, type KurtiProduct, PRODUCTS } from '@/data/products'
import { COLLECTIONS } from '@/data/siteContent'
import { formatINR } from '@/lib/utils'

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeParam = (searchParams.get('type') as CollectionSlug) || 'festive'
  const activeCollection =
    COLLECTIONS.find((c) => c.slug === activeParam) ?? COLLECTIONS[0]

  const [quickProduct, setQuickProduct] = useState<KurtiProduct | null>(null)

  const items = PRODUCTS.filter((p) => p.collection === activeCollection.slug)

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Curated Wholesale Edits"
        title="Seasonal Kurti Collections"
        subtitle="Select an edit below to explore category-specific ratio packs, fabrics, and price slabs."
      />

      {/* Collection Selector Pills */}
      <div className="mt-7 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2.5 pb-1">
        {COLLECTIONS.map((col) => {
          const active = col.slug === activeCollection.slug
          return (
            <button
              key={col.slug}
              type="button"
              onClick={() => setSearchParams({ type: col.slug })}
              className={`shrink-0 px-4 sm:px-5 py-2.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF] font-medium'
                  : 'bg-[#FCF9F4] border-[#C59B5F]/35 text-[#1A1615] hover:border-[#4A0E1B]'
              }`}
            >
              {col.title}
            </button>
          )
        })}
      </div>

      {/* Editorial Collection Banner */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 overflow-hidden">
        <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto">
          <img
            src={activeCollection.image}
            alt={activeCollection.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#DFC191]">
            {activeCollection.eyebrow} · {activeCollection.moqNote}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium">
            {activeCollection.title}
          </h2>
          <p className="mt-2 text-sm text-[#DFC191]/90">{activeCollection.subtitle}</p>
          <p className="mt-4 text-sm text-[#F9F5EF]/75 max-w-xl leading-relaxed">
            {activeCollection.description}
          </p>
          <div className="mt-6 pt-5 border-t border-[#C59B5F]/25 flex flex-wrap gap-8 text-xs">
            <div>
              <span className="text-[#DFC191] uppercase tracking-[0.18em] block text-[10px]">
                Starting Wholesale
              </span>
              <span className="font-serif text-2xl">
                {formatINR(activeCollection.startingPrice)} / pc
              </span>
            </div>
            <div>
              <span className="text-[#DFC191] uppercase tracking-[0.18em] block text-[10px]">
                Available Styles
              </span>
              <span className="font-serif text-2xl">{items.length} Designs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Grid */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickProduct}
          />
        ))}
      </div>

      <QuickViewModal product={quickProduct} onClose={() => setQuickProduct(null)} />
    </div>
  )
}
