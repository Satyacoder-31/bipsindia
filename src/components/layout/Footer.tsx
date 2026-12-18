import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { VIPS_CONTACT } from '@/lib/utils'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#1A1615] text-[#F9F5EF] pt-16 pb-10 border-t border-[#C59B5F]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#F9F5EF]/75 leading-relaxed max-w-md">
              Ahmedabad’s premier B2B kurti manufacturer and wholesale house. Crafted for
              boutiques, multi-brand outlets, and fashion distributors across India with strict
              quality checks and reliable pan-India transport dispatch.
            </p>
            <div className="space-y-2 text-xs text-[#DFC191]/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B5F] shrink-0 mt-0.5" />
                <span>{VIPS_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59B5F] shrink-0" />
                <a href={`tel:+${VIPS_CONTACT.phoneRaw}`} className="hover:text-[#F9F5EF]">
                  {VIPS_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C59B5F] shrink-0" />
                <a href={`mailto:${VIPS_CONTACT.email}`} className="hover:text-[#F9F5EF]">
                  {VIPS_CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-between">
            <div className="bg-[#231B1A] border border-[#C59B5F]/25 p-6 sm:p-8">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C59B5F]">
                Trade Dispatch & Lookbook Alerts
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#F9F5EF]">
                Receive Weekly New Arrivals & Wholesale Rate Sheets
              </h3>
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your boutique or business email"
                  className="flex-1 bg-[#1A1615] border border-[#C59B5F]/35 px-4 py-3 text-sm text-[#F9F5EF] placeholder:text-[#F9F5EF]/40 focus:outline-none focus:border-[#C59B5F]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#C59B5F] text-[#1A1615] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#DFC191] transition-colors cursor-pointer shrink-0"
                >
                  Join Trade List
                </button>
              </form>
              {subscribed && (
                <p className="mt-3 inline-flex items-center gap-2 text-xs text-[#DFC191]">
                  <CheckCircle2 className="w-4 h-4 text-[#C59B5F]" />
                  Subscribed! Our latest Ahmedabad lookbook PDF will arrive shortly.
                </p>
              )}
            </div>
          </div>
        </div>

        <GoldDivider />

        {/* Navigation Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12 text-sm">
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C59B5F] mb-4 font-sans font-semibold">
              Collections
            </h4>
            <ul className="space-y-2.5 text-[#F9F5EF]/75 text-xs">
              <li>
                <Link to="/collections?type=festive" className="hover:text-[#DFC191]">
                  Festive Zardozi & Silk
                </Link>
              </li>
              <li>
                <Link to="/collections?type=daily" className="hover:text-[#DFC191]">
                  Daily Wear Cotton
                </Link>
              </li>
              <li>
                <Link to="/collections?type=party" className="hover:text-[#DFC191]">
                  Party & Georgette
                </Link>
              </li>
              <li>
                <Link to="/collections?type=coords" className="hover:text-[#DFC191]">
                  Designer Co-ord Sets
                </Link>
              </li>
              <li>
                <Link to="/collections?type=plus-size" className="hover:text-[#DFC191]">
                  Plus Size Edit (3XL–6XL)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C59B5F] mb-4 font-sans font-semibold">
              Wholesale Services
            </h4>
            <ul className="space-y-2.5 text-[#F9F5EF]/75 text-xs">
              <li>
                <Link to="/shop" className="hover:text-[#DFC191]">
                  Full Wholesale Catalog
                </Link>
              </li>
              <li>
                <Link to="/wholesale-register" className="hover:text-[#DFC191]">
                  Buyer Registration (GST)
                </Link>
              </li>
              <li>
                <Link to="/bulk-enquiry" className="hover:text-[#DFC191]">
                  Bulk Quote & White Label
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:text-[#DFC191]">
                  Editorial Lookbook
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#DFC191]">
                  Buyer Dashboard & Reorder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C59B5F] mb-4 font-sans font-semibold">
              Atelier & Policies
            </h4>
            <ul className="space-y-2.5 text-[#F9F5EF]/75 text-xs">
              <li>
                <Link to="/about" className="hover:text-[#DFC191]">
                  About VIPS India
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#DFC191]">
                  Wholesale FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#DFC191]">
                  Shipping & Returns Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#DFC191]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#DFC191]">
                  Terms of Trade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#C59B5F] mb-4 font-sans font-semibold">
              Direct Desk
            </h4>
            <ul className="space-y-2.5 text-[#F9F5EF]/75 text-xs">
              <li>
                <Link to="/contact" className="hover:text-[#DFC191]">
                  Ahmedabad Showroom Map
                </Link>
              </li>
              <li>
                <a
                  href={VIPS_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#DFC191] hover:underline"
                >
                  WhatsApp Video Call <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#DFC191]">
                  Staff & Admin Console
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-[#F9F5EF]/50">{VIPS_CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        <GoldDivider />

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F9F5EF]/55">
          <p>© {new Date().getFullYear()} VIPS India Apparel Pvt. Ltd. Crafted in Ahmedabad, Gujarat.</p>
          <p className="tracking-[0.18em] uppercase text-[#C59B5F]/80">
            GST Compliant · Pan-India Transport Network
          </p>
        </div>
      </div>
    </footer>
  )
}
