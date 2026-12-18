import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Lock,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Unlock,
  User,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { PRODUCTS } from '@/data/products'
import { COLLECTIONS } from '@/data/siteContent'
import { VIPS_CONTACT, cn, formatINR } from '@/lib/utils'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Catalog', to: '/shop' },
  { label: 'Collections', to: '/collections', hasMega: true },
  { label: 'Lookbook', to: '/lookbook' },
  { label: 'About', to: '/about' },
  { label: 'Bulk Quote', to: '/bulk-enquiry' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const searchInputRef = useRef<HTMLInputElement>(null)
  const megaTimeoutRef = useRef<number | null>(null)
  const accountTimeoutRef = useRef<number | null>(null)

  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen)
  const getTotalPieces = useCartStore((s) => s.getTotalPieces)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)
  const toggleWholesaleApproved = useCartStore((s) => s.toggleWholesaleApproved)
  const buyer = useAuthStore((s) => s.buyer)
  const totalPieces = getTotalPieces()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
    setSearchOpen(false)
    setAccountMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setSearchOpen(false)
        setMegaOpen(false)
        setAccountMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60)
    } else {
      setSearchQuery('')
    }
  }, [searchOpen])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 4)
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    ).slice(0, 6)
  }, [searchQuery])

  const openMega = () => {
    if (megaTimeoutRef.current) window.clearTimeout(megaTimeoutRef.current)
    setMegaOpen(true)
  }

  const closeMega = () => {
    megaTimeoutRef.current = window.setTimeout(() => setMegaOpen(false), 140)
  }

  const openAccountMenu = () => {
    if (accountTimeoutRef.current) window.clearTimeout(accountTimeoutRef.current)
    setAccountMenuOpen(true)
  }

  const closeAccountMenu = () => {
    accountTimeoutRef.current = window.setTimeout(() => setAccountMenuOpen(false), 150)
  }

  const isTransparentHero = isHome && !scrolled && !megaOpen && !searchOpen

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchResults[0]) {
      navigate(`/product/${searchResults[0].slug}`)
      setSearchOpen(false)
    } else {
      navigate('/shop')
      setSearchOpen(false)
    }
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            'relative transition-all duration-500',
            isTransparentHero
              ? 'bg-gradient-to-b from-[#1A0B0E]/75 via-[#1A0B0E]/35 to-transparent text-[#F9F5EF]'
              : 'bg-[#F9F5EF]/92 backdrop-blur-md text-[#1A1615] border-b border-[#C59B5F]/20 shadow-[0_6px_30px_-15px_rgba(26,22,21,0.12)]',
          )}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-18 sm:h-20 flex items-center justify-between gap-6">
            {/* Left: Mobile Trigger + Clean Brand Wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-1.5 -ml-1.5 hover:text-[#C59B5F] transition-colors cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link to="/" aria-label="VIPS India Home">
                <BrandLogo
                  variant={isTransparentHero ? 'light' : 'dark'}
                  showSubtitle={false}
                />
              </Link>
            </div>

            {/* Center: Serene Editorial Navigation Links */}
            <div className="hidden lg:flex items-center gap-9">
              {NAV_LINKS.map((item) => {
                const isCollections = Boolean(item.hasMega)
                return (
                  <div
                    key={item.to}
                    onMouseEnter={isCollections ? openMega : undefined}
                    onMouseLeave={isCollections ? closeMega : undefined}
                    className="relative"
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          'relative text-[13px] tracking-[0.04em] font-normal transition-colors py-2',
                          isActive
                            ? isTransparentHero
                              ? 'text-[#DFC191]'
                              : 'text-[#4A0E1B] font-medium'
                            : isTransparentHero
                              ? 'text-[#F9F5EF]/85 hover:text-[#F9F5EF]'
                              : 'text-[#1A1615]/75 hover:text-[#1A1615]',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {isActive && (
                            <motion.span
                              layoutId="nav-active-underline"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#C59B5F]"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </div>
                )
              })}
            </div>

            {/* Right: Minimal Utility Icons (Search, Account Popover, Bag with Badge) */}
            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Search Catalog (Ctrl+K)"
                aria-label="Search wholesale catalog"
                className="p-1.5 opacity-85 hover:opacity-100 hover:text-[#C59B5F] transition-all cursor-pointer"
              >
                <Search className="w-[18px] h-[18px] stroke-[1.6]" />
              </button>

              {/* Account & Trade Tier Popover */}
              <div
                className="relative"
                onMouseEnter={openAccountMenu}
                onMouseLeave={closeAccountMenu}
              >
                <Link
                  to="/account"
                  aria-label="Buyer Portal & Account"
                  className="p-1.5 inline-flex items-center opacity-85 hover:opacity-100 hover:text-[#C59B5F] transition-all"
                >
                  <User className="w-[18px] h-[18px] stroke-[1.6]" />
                </Link>

                <AnimatePresence>
                  {accountMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="hidden lg:block absolute right-0 top-full mt-2 w-64 bg-[#FCF9F4] text-[#1A1615] border border-[#C59B5F]/35 shadow-2xl p-2 z-50"
                    >
                      <div className="px-3 py-2.5 border-b border-[#C59B5F]/20">
                        <p className="text-[9px] uppercase tracking-[0.22em] text-[#8E6D3F]">
                          B2B Trade Account
                        </p>
                        <p className="text-xs font-semibold truncate mt-0.5">
                          {buyer ? buyer.businessName : 'Guest Retail Visitor'}
                        </p>
                      </div>

                      <div className="py-1.5 text-xs space-y-0.5">
                        <button
                          type="button"
                          onClick={toggleWholesaleApproved}
                          className="w-full flex items-center justify-between px-3 py-2 hover:bg-[#EFE7DB] transition-colors cursor-pointer text-left"
                        >
                          <span className="inline-flex items-center gap-2">
                            {isWholesaleApproved ? (
                              <Unlock className="w-3.5 h-3.5 text-[#1F5C42]" />
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-[#8E6D3F]" />
                            )}
                            <span>{isWholesaleApproved ? 'Trade Pricing: ON' : 'Guest Mode: ON'}</span>
                          </span>
                          <span className="text-[10px] text-[#8E6D3F] uppercase">Toggle</span>
                        </button>

                        <Link
                          to="/account"
                          className="flex items-center justify-between px-3 py-2 hover:bg-[#EFE7DB] transition-colors"
                        >
                          <span>Buyer Dashboard</span>
                          <ArrowRight className="w-3 h-3 text-[#C59B5F]" />
                        </Link>
                        <Link
                          to="/wholesale-register"
                          className="flex items-center justify-between px-3 py-2 hover:bg-[#EFE7DB] transition-colors"
                        >
                          <span>Wholesale Registration</span>
                          <ArrowRight className="w-3 h-3 text-[#C59B5F]" />
                        </Link>
                        <Link
                          to="/contact"
                          className="flex items-center justify-between px-3 py-2 hover:bg-[#EFE7DB] transition-colors"
                        >
                          <span>Ahmedabad Trade Desk</span>
                          <ArrowRight className="w-3 h-3 text-[#C59B5F]" />
                        </Link>
                        <Link
                          to="/admin"
                          className="flex items-center justify-between px-3 py-2 text-[#4A0E1B] font-medium hover:bg-[#EFE7DB] transition-colors border-t border-[#C59B5F]/15 mt-1 pt-2"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#C59B5F]" />
                            Admin Console
                          </span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Clean Wholesale Bag Icon with Minimal Numeric Badge */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="relative p-1.5 opacity-90 hover:opacity-100 hover:text-[#C59B5F] transition-all cursor-pointer"
                aria-label={`Open wholesale order bag (${totalPieces} pieces)`}
              >
                <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
                {totalPieces > 0 && (
                  <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C59B5F] text-[#1A1615] text-[9px] font-bold flex items-center justify-center leading-none">
                    {totalPieces}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Desktop Collections Editorial Mega Menu */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
                className="hidden lg:block absolute left-0 right-0 top-full bg-[#FCF9F4]/98 backdrop-blur-xl text-[#1A1615] border-b border-[#C59B5F]/30 shadow-2xl"
              >
                <div className="mx-auto max-w-7xl px-10 py-8 grid grid-cols-5 gap-5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      to={`/collections?type=${col.slug}`}
                      className="group block text-center"
                    >
                      <div className="mx-auto w-28 h-28 rounded-full overflow-hidden border border-[#C59B5F]/35 bg-[#EFE7DB]">
                        <img
                          src={col.image}
                          alt={col.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg font-medium text-[#1A1615] group-hover:text-[#4A0E1B]">
                        {col.title}
                      </p>
                      <p className="text-[11px] text-[#6E635E] mt-0.5">{col.moqNote}</p>
                      <p className="text-[11px] text-[#8E6D3F] mt-0.5">
                        From {formatINR(col.startingPrice)}/pc →
                      </p>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* Quick Search Modal Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-[#1A0B0E]/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#F9F5EF] text-[#1A1615] border border-[#C59B5F]/45 shadow-2xl overflow-hidden"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 px-5 py-4 border-b border-[#C59B5F]/25 bg-[#FCF9F4]"
              >
                <Search className="w-4 h-4 text-[#8E6D3F] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search kurtis by SKU, Chanderi, Cotton, Anarkali..."
                  className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-[#6E635E]/60"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-[#6E635E] hover:text-[#4A0E1B] cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              <div className="p-4 max-h-[60vh] overflow-y-auto divide-y divide-[#C59B5F]/15">
                {searchResults.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#6E635E]">
                    No designs matched “{searchQuery}”.
                  </p>
                ) : (
                  searchResults.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      className="flex items-center justify-between gap-4 p-2.5 hover:bg-[#EFE7DB]/70 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-11 h-14 object-cover shrink-0 border border-[#C59B5F]/25"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono text-[#8E6D3F]">
                            {p.sku} · {p.fabric}
                          </p>
                          <p className="font-serif text-base font-medium truncate text-[#1A1615]">
                            {p.name}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#4A0E1B] shrink-0">
                        {isWholesaleApproved ? `${formatINR(p.basePrice)}/pc` : 'Trade Rate'}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#1A0B0E]/96 backdrop-blur-xl text-[#F9F5EF] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#DFC191]"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-4 my-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <Link
                    to={item.to}
                    className="font-serif text-3xl tracking-wide hover:text-[#C59B5F] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C59B5F]/70" />
                  </Link>
                </motion.div>
              ))}

              <div className="hairline-gold my-2" />

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={toggleWholesaleApproved}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C59B5F]/60 text-xs uppercase tracking-[0.16em] text-[#DFC191]"
                >
                  {isWholesaleApproved ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  {isWholesaleApproved ? 'Trade Tier' : 'Guest Mode'}
                </button>
                <Link
                  to="/wholesale-register"
                  className="px-4 py-2 bg-[#C59B5F] text-[#1A1615] text-xs uppercase tracking-[0.18em] font-semibold"
                >
                  Register GST
                </Link>
                <Link
                  to="/account"
                  className="px-4 py-2 border border-[#C59B5F]/50 text-xs uppercase tracking-[0.18em]"
                >
                  Buyer Portal
                </Link>
                <Link
                  to="/admin"
                  className="px-4 py-2 border border-[#C59B5F]/50 text-xs uppercase tracking-[0.18em]"
                >
                  Admin
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C59B5F]/20 flex items-center justify-between gap-4 text-xs text-[#DFC191]/85">
              <div>
                <p className="uppercase tracking-[0.2em]">Maskati Market, Ahmedabad</p>
                <p className="mt-0.5">{VIPS_CONTACT.phoneDisplay}</p>
              </div>
              <a
                href={VIPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#25D366]/15 border border-[#25D366]/45 text-[#F9F5EF] text-[10px] uppercase tracking-[0.16em]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
