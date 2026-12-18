import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { ProductCard } from '@/components/catalog/ProductCard'
import { QuickViewModal } from '@/components/catalog/QuickViewModal'
import { AnimatedCounter } from '@/components/home/AnimatedCounter'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import {
  COLLECTIONS,
  METRICS,
  PROCESS_STEPS,
  RETAILER_PARTNERS,
  TESTIMONIALS,
  WHY_VIPS,
} from '@/data/siteContent'
import { VIPS_CONTACT, formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'

gsap.registerPlugin(ScrollTrigger)

const WHY_ICONS = [Layers, ShieldCheck, Truck, Award]

const HERO_SLIDES = [
  {
    image: '/images/hero-vips.jpg',
    eyebrow: 'Ahmedabad B2B Wholesale House',
    titleTop: 'Wholesale Kurtis,',
    titleBottom: 'Crafted in Ahmedabad.',
    subtitle:
      'Rooted in heritage. Designed for modern boutiques across India—crafted in pure cotton, modal rayon, georgette, and festive silk blends.',
    ctaTo: '/collections?type=festive',
  },
  {
    image: '/images/kurti-georgette-party.jpg',
    eyebrow: 'Festive & Evening Edit · 2026',
    titleTop: 'Timeless Silhouettes',
    titleBottom: 'for Modern Boutiques.',
    subtitle:
      'Low set-wise MOQs starting at 1 ratio pack (4–6 pcs), 4-stage quality checks, and 48-hour pan-India transport dispatch.',
    ctaTo: '/collections?type=party',
  },
  {
    image: '/images/editorial-ivory-kurti.jpg',
    eyebrow: 'Direct Mill-to-Rack Craft',
    titleTop: 'Luminous Chanderi',
    titleBottom: '& Pure Cambric.',
    subtitle:
      'Consistent Indian grading from S to 6XL with verified GST billing and private-label support for established retail partners.',
    ctaTo: '/shop',
  },
]

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const heroBgRef = useRef<HTMLDivElement>(null)
  const horizontalWrapRef = useRef<HTMLDivElement>(null)
  const horizontalTrackRef = useRef<HTMLDivElement>(null)

  const [activeTab, setActiveTab] = useState<'new' | 'best'>('new')
  const [heroIndex, setHeroIndex] = useState(0)
  const [quickViewProduct, setQuickViewProduct] = useState<KurtiProduct | null>(null)
  const isWholesaleApproved = useCartStore((s) => s.isWholesaleApproved)
  const wishlistIds = useWishlistStore((s) => s.ids)
  const toggleWishlist = useWishlistStore((s) => s.toggle)

  const featuredProduct = PRODUCTS[0]
  const currentSlide = HERO_SLIDES[heroIndex]

  const displayedProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((p) =>
      activeTab === 'new' ? p.isNewArrival : p.isBestSeller,
    )
    return filtered.slice(0, 4)
  }, [activeTab])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      // Hero Staggered Line Reveal
      gsap.from('.hero-line', {
        y: 44,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      })

      // Hero Parallax
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Section Fade-Up Reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        })
      })

      // Clip-path Image Reveal
      gsap.utils.toArray<HTMLElement>('.gsap-clip-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 12% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          },
        )
      })

      // Desktop Horizontal Scroll Collection Showcase
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const wrap = horizontalWrapRef.current
        const track = horizontalTrackRef.current
        if (!wrap || !track) return

        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120)

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 14%',
            end: () => `+=${Math.max(400, track.scrollWidth - window.innerWidth + 120)}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef}>
      {/* 1. FULL-SCREEN EDITORIAL PARALLAX HERO */}
      <section className="hero-section relative min-h-[88vh] sm:min-h-screen flex items-end sm:items-center pt-24 pb-12 sm:pt-28 sm:pb-20 overflow-hidden bg-[#1A0B0E] text-[#F9F5EF]">
        <div
          ref={heroBgRef}
          className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
        >
          <img
            src={currentSlide.image}
            alt="VIPS India luxury wholesale kurti editorial in Ahmedabad"
            className="w-full h-full object-cover object-[70%_20%] sm:object-center scale-105 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B0E] via-[#1A0B0E]/75 to-[#1A0B0E]/35 sm:bg-gradient-to-r sm:from-[#1A0B0E]/92 sm:via-[#1A0B0E]/55 sm:to-transparent" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1A0B0E]/90 via-transparent to-[#1A0B0E]/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <div className="overflow-hidden">
              <p className="hero-line inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.3em] text-[#DFC191]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#C59B5F]"
                >
                  <path
                    d="M16 3C16 9.5 19.5 13 26 16C19.5 19 16 22.5 16 29C16 22.5 12.5 19 6 16C12.5 13 16 9.5 16 3Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                {currentSlide.eyebrow}
              </p>
            </div>

            <h1 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.06] tracking-tight">
              <span className="block overflow-hidden">
                <span className="hero-line block">{currentSlide.titleTop}</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-[#F9F5EF]">
                  {currentSlide.titleBottom}
                </span>
              </span>
            </h1>

            <div className="overflow-hidden">
              <p className="hero-line mt-5 text-sm sm:text-[15px] text-[#F9F5EF]/78 leading-relaxed max-w-md">
                {currentSlide.subtitle}
              </p>
            </div>

            <div className="hero-line mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={currentSlide.ctaTo}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#E5CFA7] text-[#1A1615] text-xs font-medium tracking-[0.06em] rounded-[2px] hover:bg-[#DFC191] transition-colors"
              >
                Explore Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/wholesale-register"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#DFC191]/45 text-[#F9F5EF] text-xs tracking-[0.08em] hover:border-[#DFC191] hover:bg-white/5 transition-colors"
              >
                Apply for GST Account
              </Link>
            </div>
          </div>

          {/* Minimal Slide Counter Controls (01 — 03 < >) */}
          <div className="mt-16 sm:mt-20 flex items-center gap-4 text-xs text-[#DFC191]/85">
            <span className="font-mono tracking-[0.2em]">0{heroIndex + 1}</span>
            <span className="w-8 h-[1px] bg-[#C59B5F]/55" />
            <span className="font-mono tracking-[0.2em] opacity-60">0{HERO_SLIDES.length}</span>
            <div className="flex items-center gap-2 ml-2">
              <button
                type="button"
                onClick={() =>
                  setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero look"
                className="p-1.5 hover:text-[#F9F5EF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)}
                aria-label="Next hero look"
                className="p-1.5 hover:text-[#F9F5EF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. SHOP BY CATEGORY — CIRCULAR MEDALLIONS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-[#FCF9F4] border-b border-[#C59B5F]/15">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-center text-[#1A1615]">
            Shop by Category
          </h2>

          <div className="mt-8 sm:mt-10 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-5 pb-2 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-8 sm:overflow-visible">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                to={`/collections?type=${col.slug}`}
                className="group shrink-0 w-36 sm:w-auto snap-start flex flex-col items-center text-center"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-[#C59B5F]/35 bg-[#EFE7DB] shadow-sm">
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-4 font-serif text-lg font-medium text-[#1A1615] group-hover:text-[#4A0E1B] transition-colors">
                  {col.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#6E635E]">{col.moqNote}</p>
                <span className="mt-1.5 text-xs text-[#8E6D3F] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 1C. FEATURED COLLECTION EDITORIAL SPLIT + TRUST STRIP */}
      <section className="bg-[#EFE7DB]/65 border-b border-[#C59B5F]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Overlapping Editorial Duo */}
          <div className="lg:col-span-5 relative pb-8 sm:pb-12">
            <div className="w-4/5 aspect-[4/5] overflow-hidden border border-[#C59B5F]/30 shadow-md">
              <img
                src="/images/hero-vips.jpg"
                alt="VIPS India Festive Zardozi Kurti"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-3/5 aspect-[4/3] overflow-hidden border-4 border-[#F9F5EF] shadow-xl absolute right-0 bottom-0">
              <img
                src="/images/fabric-craft.jpg"
                alt="Zari and mirror embroidery detail"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Story */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E6D3F]">
              Featured Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#1A1615]">
              Zardozi Heritage Kurtis
            </h2>
            <p className="text-sm text-[#6E635E] leading-relaxed">
              A signature weave crafted in Ahmedabad, renowned for breathable silk-blend drape,
              hand-tacked gota borders, and effortless boutique sell-through.
            </p>
            <div className="pt-2">
              <Link
                to="/collections?type=festive"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#4A0E1B] text-[#F9F5EF] text-xs tracking-[0.08em] rounded-[2px] hover:bg-[#6E182B] transition-colors"
              >
                View Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Floating Product Card */}
          <div className="lg:col-span-3 bg-[#FCF9F4] p-4 border border-[#C59B5F]/30 shadow-lg">
            <div className="relative aspect-square overflow-hidden bg-[#EFE7DB]">
              <Link to={`/product/${featuredProduct.slug}`}>
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <button
                type="button"
                onClick={() => toggleWishlist(featuredProduct.id)}
                aria-label="Save featured kurti"
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#1A0B0E]/60 text-[#F9F5EF] flex items-center justify-center cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    wishlistIds.includes(featuredProduct.id) ? 'fill-current text-[#DFC191]' : ''
                  }`}
                />
              </button>
            </div>
            <div className="pt-3.5 space-y-1.5">
              <Link to={`/product/${featuredProduct.slug}`} className="block">
                <h3 className="font-serif text-lg font-medium text-[#1A1615] hover:text-[#4A0E1B]">
                  {featuredProduct.name}
                </h3>
              </Link>
              <p className="text-xs font-semibold text-[#4A0E1B]">
                {isWholesaleApproved
                  ? `${formatINR(featuredProduct.basePrice)} / pc (Set of ${featuredProduct.pcsPerPack})`
                  : 'Login for Trade Rate'}
              </p>
              <div className="flex items-center gap-1.5 pt-1">
                {['#4A0E1B', '#18243E', '#C58B2B', '#1F5C42'].map((hex) => (
                  <span
                    key={hex}
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Icon Trust Strip */}
        <div className="bg-[#FCF9F4] border-t border-[#C59B5F]/20 py-7 px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-xs">
            {[
              { icon: Sparkles, title: 'Authentic Weaves', sub: '100% Ahmedabad mill-sourced' },
              { icon: ShieldCheck, title: 'GST Compliant Billing', sub: 'Verified B2B tax invoices' },
              { icon: Truck, title: '48-Hr Dispatch', sub: 'Pan-India transport network' },
              { icon: MessageCircle, title: 'Dedicated Trade Desk', sub: VIPS_CONTACT.phoneDisplay },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-1.5">
                <item.icon className="w-4 h-4 text-[#8E6D3F] stroke-[1.5]" />
                <p className="font-serif text-base font-medium text-[#1A1615]">{item.title}</p>
                <p className="text-[11px] text-[#6E635E]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL SCROLL COLLECTION SHOWCASE */}
      <section
        ref={horizontalWrapRef}
        className="py-20 lg:py-24 overflow-hidden bg-[#F9F5EF] border-b border-[#C59B5F]/20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Curated Wholesale Edits"
            title="Five Signature Collections"
            subtitle="From high-turnover 60x60 cambric daily wear to hand-zardozi wedding sets."
          />
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#4A0E1B] hover:text-[#C59B5F] transition-colors shrink-0"
          >
            View All Collections <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div
          ref={horizontalTrackRef}
          className="flex gap-4 sm:gap-6 px-4 sm:px-6 lg:px-16 overflow-x-auto no-scrollbar lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory"
        >
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              to={`/collections?type=${col.slug}`}
              data-cursor-text="EXPLORE"
              className="group relative shrink-0 w-[82vw] sm:w-[360px] lg:w-[400px] snap-start bg-[#1A0B0E] text-[#F9F5EF] overflow-hidden border border-[#C59B5F]/30"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B0E] via-[#1A0B0E]/35 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#DFC191]">
                  <span>{col.eyebrow}</span>
                  <span>{col.moqNote}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium">
                  {col.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#F9F5EF]/75 line-clamp-2">
                  {col.description}
                </p>
                <div className="mt-4 pt-3 border-t border-[#C59B5F]/25 flex items-center justify-between text-xs">
                  <span className="text-[#DFC191]">
                    From {formatINR(col.startingPrice)} / pc
                  </span>
                  <span className="inline-flex items-center gap-1 uppercase tracking-[0.18em] text-[10px] group-hover:translate-x-1 transition-transform">
                    Browse <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS & BEST SELLERS TABBED SHOWCASE */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Ready Stock · Maskati Market"
            title="Curated Wholesale Highlights"
            subtitle="Hover to inspect fabric drape, quick-view pricing slabs, or add full ratio packs directly."
          />

          <div className="inline-flex border border-[#C59B5F]/40 bg-[#FCF9F4] p-1 self-start">
            {(
              [
                { id: 'new', label: 'New Arrivals' },
                { id: 'best', label: 'Best Sellers' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id ? 'text-[#F9F5EF]' : 'text-[#1A1615]'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="home-catalog-tab"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-[#4A0E1B]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/shop">
            <MagneticButton variant="maroon" size="lg">
              View All 32+ Wholesale Designs <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </Link>
        </div>
      </section>

      {/* 4. PINNED STORYTELLING & TEXTILE CRAFTSMANSHIP */}
      <section className="bg-[#1A1615] text-[#F9F5EF] py-20 sm:py-28 border-y border-[#C59B5F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
              <SectionHeading
                light
                eyebrow="Ahmedabad Manufacturing Heritage"
                title="From Loom & Dye House to Your Boutique Rack"
                subtitle="Unlike trading middlemen, VIPS India controls pattern grading, fabric GSM sourcing, Schiffli & Zardozi embroidery, and 4-point quality assurance under one roof in Ahmedabad."
              />
              <div className="space-y-3 pt-2 text-sm text-[#F9F5EF]/80">
                {[
                  'Pre-shrunk 60x60 cambric cotton & Liva-certified modal',
                  'Consistent Indian body block grading from S to 6XL',
                  'Colorfast vat & reactive dyeing tested for zero bleed',
                  'Barcode-tagged ratio packs with transparent GST billing',
                ].map((line) => (
                  <p key={line} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C59B5F] shrink-0" />
                    <span>{line}</span>
                  </p>
                ))}
              </div>
              <div className="pt-3">
                <Link to="/about">
                  <MagneticButton variant="gold">
                    Inside Our Ahmedabad Factory <ArrowRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="gsap-clip-reveal overflow-hidden border border-[#C59B5F]/35">
                <img
                  src="/images/fabric-craft.jpg"
                  alt="Ahmedabad zari embroidery and silk-cotton textile craftsmanship"
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              {/* Why Choose VIPS 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_VIPS.map((item, idx) => {
                  const Icon = WHY_ICONS[idx % WHY_ICONS.length]
                  return (
                    <div
                      key={item.title}
                      className="gsap-reveal p-6 bg-[#231B1A] border border-[#C59B5F]/25 space-y-3"
                    >
                      <Icon className="w-5 h-5 text-[#C59B5F]" />
                      <h3 className="font-serif text-2xl font-medium text-[#F9F5EF]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#F9F5EF]/70 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Animated Counters */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((m) => (
              <AnimatedCounter
                key={m.label}
                value={m.value}
                suffix={m.suffix}
                label={m.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHOLESALE PROCESS TIMELINE */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <SectionHeading
          align="center"
          eyebrow="Seamless B2B Workflow"
          title="How Wholesale Ordering Works"
          subtitle="Built for speed—whether you run a single boutique in Pune or a multi-store chain in Hyderabad."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="gsap-reveal p-7 bg-[#FCF9F4] border border-[#C59B5F]/30 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif text-4xl italic text-[#C59B5F]">{item.step}</span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#1A1615]">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-[#6E635E] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-[1px] w-12 bg-[#C59B5F]/60" />
            </div>
          ))}
        </div>
      </section>

      <GoldDivider ornament className="mx-auto max-w-7xl px-4" />

      {/* 6. RETAILER LOGOS & TESTIMONIALS */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#8E6D3F]">
            Trusted Across 24 Indian States
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {RETAILER_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="font-serif text-lg sm:text-xl text-[#1A1615]/65 hover:text-[#4A0E1B] transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="gsap-reveal p-7 bg-[#FCF9F4] border border-[#C59B5F]/30 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#C59B5F]/70 mb-4" />
                <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#1A1615]">
                  “{t.quote}”
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-[#C59B5F]/20">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0E1B]">
                  {t.author}
                </p>
                <p className="text-xs text-[#6E635E] mt-0.5">{t.store}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 7. WHOLESALE CTA BANNER WITH SUBTLE KEN BURNS */}
      <section className="relative overflow-hidden bg-[#1A0B0E] text-[#F9F5EF] py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <motion.img
          src="/images/fabric-craft.jpg"
          alt="VIPS India bulk textile manufacturing"
          initial={{ scale: 1 }}
          whileInView={{ scale: 1.08 }}
          transition={{ duration: 12, ease: 'linear' }}
          viewport={{ once: true }}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B0E] via-[#1A0B0E]/75 to-[#1A0B0E]/85" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#DFC191]">
            <Sparkles className="w-3.5 h-3.5" /> Direct Factory Trade Desk
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]">
            Stock Your Next Best-Selling Kurti Edit Today
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#F9F5EF]/80 max-w-2xl mx-auto">
            Need a live fabric video call from our Maskati Market showroom or custom quote for
            200+ pieces? Connect with our wholesale specialists instantly.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/bulk-enquiry">
              <MagneticButton variant="gold" size="lg">
                Request Bulk Quote <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </Link>
            <a href={VIPS_CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
              <MagneticButton
                variant="outline"
                size="lg"
                className="text-[#F9F5EF] border-[#DFC191]/60"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp {VIPS_CONTACT.phoneDisplay}
              </MagneticButton>
            </a>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  )
}
