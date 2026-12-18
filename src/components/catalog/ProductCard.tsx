import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, Lock, Plus, Sparkles } from 'lucide-react'
import type { KurtiProduct } from '@/data/products'
import { cn, formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'

interface ProductCardProps {
  product: KurtiProduct
  onQuickView?: (product: KurtiProduct) => void
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [loaded, setLoaded] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)
  const isWishlisted = useWishlistStore((s) => s.ids.includes(product.id))
  const toggleWishlist = useWishlistStore((s) => s.toggle)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      sku: product.sku,
      name: product.name,
      fabric: product.fabric,
      image: product.image,
      packLabel: product.packLabel,
      pcsPerPack: product.pcsPerPack,
      packCount: product.moqPacks,
      unitPrice: product.basePrice,
      moqPacks: product.moqPacks,
    })
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1200)
  }

  return (
    <article className="group flex flex-col bg-[#FCF9F4] border border-[#C59B5F]/25 hover:border-[#C59B5F]/65 transition-colors duration-300">
      {/* Image Container with Secondary Swap + Quick Actions */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE7DB]">
        <Link
          to={`/product/${product.slug}`}
          data-cursor-text="VIEW"
          className="block w-full h-full"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={cn(
              'w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105',
              loaded ? 'blur-0 opacity-100' : 'blur-md opacity-80',
            )}
          />
          <img
            src={product.secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isNewArrival && (
            <span className="bg-[#1A0B0E]/88 text-[#DFC191] text-[9px] uppercase tracking-[0.22em] px-2.5 py-1">
              New Arrival
            </span>
          )}
          {product.isBestSeller && !product.isNewArrival && (
            <span className="bg-[#4A0E1B]/90 text-[#F9F5EF] text-[9px] uppercase tracking-[0.22em] px-2.5 py-1">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={cn(
              'w-8 h-8 flex items-center justify-center border backdrop-blur-md transition-colors cursor-pointer',
              isWishlisted
                ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF]'
                : 'bg-[#F9F5EF]/85 border-[#C59B5F]/40 text-[#1A1615] hover:bg-[#4A0E1B] hover:text-[#F9F5EF]',
            )}
          >
            <Heart className={cn('w-3.5 h-3.5', isWishlisted && 'fill-current')} />
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="w-8 h-8 flex items-center justify-center bg-[#F9F5EF]/85 border border-[#C59B5F]/40 text-[#1A1615] hover:bg-[#1A1615] hover:text-[#F9F5EF] backdrop-blur-md transition-colors cursor-pointer opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Hover Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-[#1A0B0E]/92 hover:bg-[#4A0E1B] text-[#F9F5EF] border border-[#C59B5F]/50 text-[10px] uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            {addedFeedback ? (
              <>
                <Sparkles className="w-3 h-3 text-[#DFC191]" /> Added {product.moqPieces} Pcs
              </>
            ) : (
              <>
                <Plus className="w-3 h-3 text-[#DFC191]" /> Add {product.moqPacks}{' '}
                {product.moqPacks === 1 ? 'Set' : 'Sets'} ({product.moqPieces} Pcs)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F]">
            <span>{product.fabric}</span>
            <span>MOQ {product.moqPieces} Pcs</span>
          </div>

          <Link to={`/product/${product.slug}`} className="block mt-1.5">
            <h3 className="font-serif text-lg sm:text-xl font-medium leading-snug text-[#1A1615] group-hover:text-[#4A0E1B] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 pt-3 border-t border-[#C59B5F]/20 flex items-center justify-between gap-2">
          {isWholesaleApproved ? (
            <div>
              <p className="text-sm sm:text-base font-semibold text-[#4A0E1B]">
                {formatINR(product.basePrice)}
                <span className="text-[11px] font-normal text-[#6E635E]"> / pc</span>
              </p>
              <p className="text-[10px] text-[#6E635E]">
                Bulk 50+: {formatINR(product.tiers[2].price)}/pc · MRP {formatINR(product.mrp)}
              </p>
            </div>
          ) : (
            <Link
              to="/wholesale-register"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#4A0E1B] hover:underline"
            >
              <Lock className="w-3 h-3 text-[#C59B5F]" /> Unlock Trade Rate
            </Link>
          )}

          <span className="text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 bg-[#EFE7DB] text-[#1A1615] shrink-0">
            {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
          </span>
        </div>
      </div>
    </article>
  )
}
