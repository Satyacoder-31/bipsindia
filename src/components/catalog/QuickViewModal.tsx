import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Lock, Minus, Plus, X } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import type { KurtiProduct } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'

interface QuickViewModalProps {
  product: KurtiProduct | null
  onClose: () => void
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [packCount, setPackCount] = useState(1)
  const addItem = useCartStore((s) => s.addItem)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)

  if (!product) return null

  const effectivePacks = Math.max(product.moqPacks, packCount)
  const totalPieces = effectivePacks * product.pcsPerPack
  const activeTier =
    [...product.tiers].reverse().find((t) => totalPieces >= t.minQty) ?? product.tiers[0]

  const handleAdd = () => {
    addItem({
      id: product.id,
      sku: product.sku,
      name: product.name,
      fabric: product.fabric,
      image: product.image,
      packLabel: product.packLabel,
      pcsPerPack: product.pcsPerPack,
      packCount: effectivePacks,
      unitPrice: activeTier.price,
      moqPacks: product.moqPacks,
    })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#1A0B0E]/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#F9F5EF] text-[#1A1615] border border-[#C59B5F]/40 grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#F9F5EF]/90 border border-[#C59B5F]/40 flex items-center justify-center hover:bg-[#4A0E1B] hover:text-[#F9F5EF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-5 bg-[#EFE7DB] aspect-[3/4] md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E6D3F]">
                {product.sku} · {product.category} · {product.fabric}
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1A1615]">
                {product.name}
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#6E635E] leading-relaxed">
                {product.description}
              </p>

              {/* Tier Pricing Table */}
              <div className="mt-5 border border-[#C59B5F]/30 bg-[#FCF9F4] p-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
                  Wholesale Slab Pricing
                </p>
                {isWholesaleApproved ? (
                  <div className="grid grid-cols-3 gap-2">
                    {product.tiers.map((tier) => {
                      const active = tier.label === activeTier.label
                      return (
                        <div
                          key={tier.label}
                          className={`p-2.5 border text-center transition-colors ${
                            active
                              ? 'border-[#4A0E1B] bg-[#4A0E1B]/5'
                              : 'border-[#C59B5F]/20'
                          }`}
                        >
                          <p className="text-[10px] uppercase tracking-[0.12em] text-[#6E635E]">
                            {tier.label}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#4A0E1B]">
                            {formatINR(tier.price)}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 py-2 text-xs">
                    <span className="inline-flex items-center gap-2 text-[#4A0E1B]">
                      <Lock className="w-3.5 h-3.5" /> Wholesale slabs visible to verified buyers
                    </span>
                    <Link
                      to="/wholesale-register"
                      onClick={onClose}
                      className="underline font-medium text-[#1A1615]"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#6E635E]">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A0E1B]" />
                  <span>Pack: {product.packLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A0E1B]" />
                  <span>Ready Stock: {product.stockPacks} Sets</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C59B5F]/25 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center border border-[#C59B5F]/45 bg-[#FCF9F4]">
                  <button
                    type="button"
                    onClick={() => setPackCount(Math.max(product.moqPacks, effectivePacks - 1))}
                    className="px-3 py-2 cursor-pointer"
                    aria-label="Decrease sets"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-medium">
                    {effectivePacks} {effectivePacks === 1 ? 'Set' : 'Sets'} ({totalPieces} pcs)
                  </span>
                  <button
                    type="button"
                    onClick={() => setPackCount(effectivePacks + 1)}
                    className="px-3 py-2 cursor-pointer"
                    aria-label="Increase sets"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {isWholesaleApproved && (
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#6E635E]">
                      Estimated Total
                    </p>
                    <p className="text-lg font-semibold text-[#1A1615]">
                      {formatINR(activeTier.price * totalPieces)}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <MagneticButton variant="maroon" className="flex-1" onClick={handleAdd}>
                  Add {totalPieces} Pieces to Order
                </MagneticButton>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#C59B5F]/60 text-xs uppercase tracking-[0.18em] hover:bg-[#C59B5F]/10"
                >
                  Full Specs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
