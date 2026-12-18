import { useMemo, useState } from 'react'
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '@/components/catalog/ProductCard'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import { useWishlistStore } from '@/store/useWishlistStore'

const CATEGORIES = ['All', 'Anarkali', 'Straight-Cut', 'Co-ord Sets', 'A-Line', 'Festive Sets', 'Plus Size']
const FABRICS = ['All', 'Pure Cotton', 'Modal Rayon', 'Georgette', 'Chanderi Silk', 'Silk Blend', 'Muslin']
const OCCASIONS = ['All', 'Festive', 'Daily Wear', 'Party Wear', 'Office & Resort']
const SIZES = ['All', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL']
const COLORS = ['All', 'Deep Maroon', 'Warm Ivory', 'Emerald', 'Burgundy', 'Mustard Gold', 'Midnight Navy']

export function ShopPage() {
  const [search, setSearch] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [category, setCategory] = useState('All')
  const [fabric, setFabric] = useState('All')
  const [occasion, setOccasion] = useState('All')
  const [size, setSize] = useState('All')
  const [color, setColor] = useState('All')
  const [maxPrice, setMaxPrice] = useState<number>(1200)
  const [moqFilter, setMoqFilter] = useState<'all' | '1-set' | '2-plus'>('all')
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'moq-asc'>('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<KurtiProduct | null>(null)

  const wishlistIds = useWishlistStore((s) => s.ids)

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q),
    ).slice(0, 5)
  }, [search])

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => {
      if (q && !(
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )) {
        return false
      }
      if (category !== 'All' && p.category !== category) return false
      if (fabric !== 'All' && p.fabric !== fabric) return false
      if (occasion !== 'All' && p.occasion !== occasion) return false
      if (color !== 'All' && p.color !== color) return false
      if (size !== 'All' && !p.sizes.includes(size)) return false
      if (p.basePrice > maxPrice) return false
      if (moqFilter === '1-set' && p.moqPacks !== 1) return false
      if (moqFilter === '2-plus' && p.moqPacks < 2) return false
      if (wishlistOnly && !wishlistIds.includes(p.id)) return false
      return true
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.basePrice - b.basePrice)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.basePrice - a.basePrice)
    if (sortBy === 'moq-asc') return [...list].sort((a, b) => a.moqPieces - b.moqPieces)
    return list
  }, [search, category, fabric, occasion, size, color, maxPrice, moqFilter, wishlistOnly, wishlistIds, sortBy])

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setFabric('All')
    setOccasion('All')
    setSize('All')
    setColor('All')
    setMaxPrice(1200)
    setMoqFilter('all')
    setWishlistOnly(false)
  }

  const filterPanel = (
    <div className="space-y-6 text-xs">
      <div className="flex items-center justify-between border-b border-[#C59B5F]/25 pb-3">
        <span className="uppercase tracking-[0.22em] font-semibold text-[#1A1615]">
          Refine Catalog
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[11px] text-[#4A0E1B] hover:underline cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* Category */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          Silhouette / Category
        </p>
        <div className="space-y-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`block w-full text-left px-2.5 py-1.5 transition-colors cursor-pointer ${
                category === c
                  ? 'bg-[#4A0E1B] text-[#F9F5EF] font-medium'
                  : 'text-[#1A1615]/80 hover:bg-[#EFE7DB]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          Fabric Grade
        </p>
        <div className="flex flex-wrap gap-1.5">
          {FABRICS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFabric(f)}
              className={`px-2.5 py-1 border text-[11px] cursor-pointer transition-colors ${
                fabric === f
                  ? 'border-[#4A0E1B] bg-[#4A0E1B] text-[#F9F5EF]'
                  : 'border-[#C59B5F]/35 bg-[#FCF9F4] text-[#1A1615]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion & MOQ */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          Occasion
        </p>
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="w-full bg-[#FCF9F4] border border-[#C59B5F]/35 px-3 py-2 text-xs focus:outline-none focus:border-[#4A0E1B]"
        >
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          Color Palette
        </p>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full bg-[#FCF9F4] border border-[#C59B5F]/35 px-3 py-2 text-xs focus:outline-none focus:border-[#4A0E1B]"
        >
          {COLORS.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </select>
      </div>

      {/* Size Availability */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          Size Included in Pack
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`px-2 py-1 border text-[11px] cursor-pointer ${
                size === s
                  ? 'border-[#4A0E1B] bg-[#4A0E1B] text-[#F9F5EF]'
                  : 'border-[#C59B5F]/35 bg-[#FCF9F4]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Price Ceiling */}
      <div>
        <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2">
          <span>Max Wholesale / Pc</span>
          <span className="font-semibold text-[#1A1615]">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={400}
          max={1200}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#4A0E1B]"
        />
      </div>

      {/* MOQ */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] mb-2.5">
          MOQ Filter
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: '1-set', label: '1 Set' },
            { id: '2-plus', label: '2+ Sets' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMoqFilter(m.id as 'all' | '1-set' | '2-plus')}
              className={`py-1.5 border text-[11px] cursor-pointer ${
                moqFilter === m.id
                  ? 'border-[#4A0E1B] bg-[#4A0E1B] text-[#F9F5EF]'
                  : 'border-[#C59B5F]/35 bg-[#FCF9F4]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C59B5F]/25">
        <SectionHeading
          eyebrow="B2B Wholesale Catalog · 32 Designs"
          title="Ahmedabad Factory Collection"
          subtitle="All styles ship in full ratio packs with barcode tags, 4-point QC, and GST invoicing."
        />

        {/* Search with Live Suggestions */}
        <div className="relative w-full lg:w-96">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E6D3F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search SKU, fabric, Zardozi, Chanderi..."
              className="w-full bg-[#FCF9F4] border border-[#C59B5F]/40 pl-10 pr-9 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#4A0E1B]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E635E] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-[#FCF9F4] border border-[#C59B5F]/45 shadow-xl divide-y divide-[#C59B5F]/15">
              {suggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={() => {
                    setSearch(item.name)
                    setShowSuggestions(false)
                  }}
                  className="w-full px-3.5 py-2.5 text-left flex items-center gap-3 hover:bg-[#EFE7DB]/70 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-8 h-10 object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#1A1615] truncate">{item.name}</p>
                    <p className="text-[10px] text-[#8E6D3F]">
                      {item.sku} · {item.fabric}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#C59B5F]/45 bg-[#FCF9F4] text-xs uppercase tracking-[0.18em]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>

          <p className="text-xs text-[#6E635E]">
            Showing <span className="font-semibold text-[#1A1615]">{filteredProducts.length}</span>{' '}
            wholesale styles
          </p>

          <button
            type="button"
            onClick={() => setWishlistOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-[11px] uppercase tracking-[0.14em] cursor-pointer transition-colors ${
              wishlistOnly
                ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF]'
                : 'border-[#C59B5F]/35 bg-[#FCF9F4] text-[#1A1615]'
            }`}
          >
            <Heart className={`w-3 h-3 ${wishlistOnly ? 'fill-current' : ''}`} />
            Saved ({wishlistIds.length})
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6E635E] uppercase tracking-[0.16em] text-[10px]">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2 text-xs focus:outline-none focus:border-[#4A0E1B]"
          >
            <option value="featured">Featured Wholesale</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="moq-asc">Lowest MOQ First</option>
          </select>
        </div>
      </div>

      {/* Main Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 p-5 bg-[#FCF9F4] border border-[#C59B5F]/30">
            {filterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#C59B5F]/30 bg-[#FCF9F4] p-12 text-center">
              <h3 className="font-serif text-2xl text-[#1A1615]">No matching kurtis found</h3>
              <p className="mt-2 text-sm text-[#6E635E]">
                Try clearing a fabric or price filter to inspect all 32 wholesale styles.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-6 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#1A0B0E]/60 flex">
          <div className="w-80 max-w-[88vw] bg-[#F9F5EF] h-full flex flex-col">
            <div className="px-6 py-4 border-b border-[#C59B5F]/25 flex items-center justify-between bg-[#FCF9F4]">
              <span className="font-serif text-xl font-medium text-[#1A1615]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 border border-[#C59B5F]/40"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{filterPanel}</div>
            <div className="p-4 border-t border-[#C59B5F]/25 bg-[#FCF9F4]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em] font-medium"
              >
                Show {filteredProducts.length} Styles
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileFiltersOpen(false)} />
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  )
}
