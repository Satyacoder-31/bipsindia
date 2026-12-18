import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Lock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    isWholesaleApproved,
    setDrawerOpen,
    toggleWholesaleApproved,
    updatePackCount,
    removeItem,
    getTotalPieces,
    getSubtotal,
  } = useCartStore()

  const totalPieces = getTotalPieces()
  const subtotal = getSubtotal()
  const gstEstimate = Math.round(subtotal * 0.05)

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-[#1A0B0E]/60 backdrop-blur-xs"
          />

          {/* Slide-out Sheet */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#F9F5EF] text-[#1A1615] shadow-2xl border-l border-[#C59B5F]/30 flex flex-col"
            aria-label="Wholesale Order Bag"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#C59B5F]/25 flex items-center justify-between bg-[#FCF9F4]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#8E6D3F]">
                  Wholesale Order Manifest
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1615]">
                  Order Bag ({totalPieces} pcs)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 hover:text-[#4A0E1B] transition-colors cursor-pointer"
                aria-label="Close order bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wholesale Gate Notice if unapproved */}
            {!isWholesaleApproved && (
              <div className="px-6 py-3 bg-[#4A0E1B] text-[#F9F5EF] text-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-[#C59B5F] shrink-0" />
                  <span>Wholesale trade pricing requires buyer approval.</span>
                </div>
                <button
                  type="button"
                  onClick={toggleWholesaleApproved}
                  className="underline text-[#DFC191] shrink-0 cursor-pointer"
                >
                  Preview Approved
                </button>
              </div>
            )}

            {/* Line Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5" data-lenis-prevent>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#C59B5F]/50 mb-4" />
                  <h3 className="font-serif text-2xl text-[#1A1615]">
                    Your Wholesale Bag is Empty
                  </h3>
                  <p className="mt-2 text-sm text-[#6E635E] max-w-xs">
                    Browse our Ahmedabad-crafted kurti sets to add full ratio packs to your trade order.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-6 px-6 py-3 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em]"
                  >
                    Explore Catalog
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const itemPieces = item.pcsPerPack * item.packCount
                  const lineTotal = item.unitPrice * itemPieces
                  return (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-5 border-b border-[#C59B5F]/20 last:border-b-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-24 object-cover border border-[#C59B5F]/25 shrink-0 bg-[#EFE7DB]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F]">
                              {item.sku} · {item.fabric}
                            </p>
                            <h3 className="font-serif text-base font-medium leading-snug text-[#1A1615]">
                              {item.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-[#6E635E] hover:text-[#4A0E1B] p-1 cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="mt-1 text-xs text-[#6E635E]">{item.packLabel}</p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#C59B5F]/40 bg-[#FCF9F4]">
                            <button
                              type="button"
                              onClick={() => updatePackCount(item.id, item.packCount - 1)}
                              disabled={item.packCount <= item.moqPacks}
                              className="px-2 py-1 text-[#1A1615] disabled:opacity-30 cursor-pointer"
                              aria-label="Decrease packs"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-medium">
                              {item.packCount} {item.packCount === 1 ? 'Set' : 'Sets'} ({itemPieces} pcs)
                            </span>
                            <button
                              type="button"
                              onClick={() => updatePackCount(item.id, item.packCount + 1)}
                              className="px-2 py-1 text-[#1A1615] cursor-pointer"
                              aria-label="Increase packs"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            {isWholesaleApproved ? (
                              <>
                                <p className="text-sm font-semibold text-[#1A1615]">
                                  {formatINR(lineTotal)}
                                </p>
                                <p className="text-[10px] text-[#6E635E]">
                                  {formatINR(item.unitPrice)} / pc
                                </p>
                              </>
                            ) : (
                              <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E6D3F]">
                                Price Locked
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#C59B5F]/25 bg-[#FCF9F4] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6E635E]">
                    <span>Total Quantity</span>
                    <span className="font-medium text-[#1A1615]">{totalPieces} Pieces</span>
                  </div>
                  <div className="flex justify-between text-[#6E635E]">
                    <span>Wholesale Subtotal</span>
                    <span className="font-medium text-[#1A1615]">
                      {isWholesaleApproved ? formatINR(subtotal) : 'Approval Required'}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#6E635E]">
                    <span>Est. GST (5% Apparel Slab)</span>
                    <span>{isWholesaleApproved ? formatINR(gstEstimate) : '—'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <Link to="/checkout" onClick={() => setDrawerOpen(false)} className="w-full">
                    <MagneticButton variant="maroon" className="w-full">
                      Proceed to B2B Checkout <ArrowRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                  </Link>
                  <Link
                    to="/bulk-enquiry"
                    onClick={() => setDrawerOpen(false)}
                    className="w-full text-center py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#4A0E1B] border border-[#C59B5F]/45 hover:bg-[#C59B5F]/10 transition-colors"
                  >
                    Request Custom Bulk Quote
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
