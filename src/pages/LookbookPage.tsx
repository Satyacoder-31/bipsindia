import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag } from 'lucide-react'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'

const SPREADS = [
  {
    id: 'spread-1',
    season: 'Autumn / Festive Look 01',
    title: 'Heritage Stepwell Silks',
    caption:
      'Hand-worked Zardozi & Gota Patti silhouettes photographed in Ahmedabad sandstone light.',
    image: '/images/hero-vips.jpg',
    productId: 'vips-101',
  },
  {
    id: 'spread-2',
    season: 'Atelier Minimalist Look 02',
    title: 'Luminous Ivory Chanderi',
    caption: 'Feather-light handloom Chanderi paired with antique gold woven selvedges.',
    image: '/images/editorial-ivory-kurti.jpg',
    productId: 'vips-102',
  },
  {
    id: 'spread-3',
    season: 'Evening Cocktail Look 03',
    title: 'Burgundy Sequin Drape',
    caption: '14-panel georgette movement designed for high-margin festive boutique walls.',
    image: '/images/kurti-georgette-party.jpg',
    productId: 'vips-104',
  },
  {
    id: 'spread-4',
    season: 'Modern Resort Look 04',
    title: 'Sabarmati Modal Co-ords',
    caption: 'Tailored two-piece Liva modal ensembles built for contemporary retail buyers.',
    image: '/images/kurti-coord-mustard.jpg',
    productId: 'vips-105',
  },
  {
    id: 'spread-5',
    season: 'Everyday Craft Look 05',
    title: '60x60 Cambric Block Prints',
    caption: 'Pre-shrunk emerald cotton with artisanal Kutchi mirror-work necklines.',
    image: '/images/kurti-cotton-green.jpg',
    productId: 'vips-103',
  },
  {
    id: 'spread-6',
    season: 'Inclusive Couture Look 06',
    title: 'Navratna 3XL–6XL Edit',
    caption: 'Graded extended-size elegance in midnight navy silk blends and resham embroidery.',
    image: '/images/kurti-plus-navy.jpg',
    productId: 'vips-106',
  },
]

export function LookbookPage() {
  const [quickProduct, setQuickProduct] = useState<KurtiProduct | null>(null)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Editorial Lookbook · 2026"
        title="The Ahmedabad Craft Campaign"
        subtitle="Click any editorial plate to inspect the wholesale SKU, slab rates, and pack availability."
      />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SPREADS.map((spread) => {
          const sku = PRODUCTS.find((p) => p.id === spread.productId) ?? PRODUCTS[0]
          return (
            <article
              key={spread.id}
              className="group bg-[#FCF9F4] border border-[#C59B5F]/30 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE7DB]">
                <img
                  src={spread.image}
                  alt={spread.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <button
                  type="button"
                  onClick={() => setQuickProduct(sku)}
                  className="absolute bottom-4 left-4 right-4 bg-[#1A0B0E]/90 text-[#F9F5EF] border border-[#C59B5F]/50 px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#4A0E1B] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#DFC191] flex items-center gap-1.5">
                      <Tag className="w-3 h-3" /> {sku.sku}
                    </p>
                    <p className="text-xs font-medium truncate mt-0.5">{sku.name}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#DFC191] shrink-0">
                    {isWholesaleApproved ? `${formatINR(sku.basePrice)}/pc` : 'Trade Rate'}
                  </span>
                </button>
              </div>

              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E6D3F]">
                  {spread.season}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#1A1615]">
                  {spread.title}
                </h2>
                <p className="mt-2 text-xs text-[#6E635E] leading-relaxed">
                  {spread.caption}
                </p>
                <Link
                  to={`/product/${sku.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#4A0E1B] hover:text-[#C59B5F]"
                >
                  Inspect Full SKU <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <QuickViewModal product={quickProduct} onClose={() => setQuickProduct(null)} />
    </div>
  )
}
