import { MessageCircle } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { VIPS_CONTACT } from '@/lib/utils'

export function WhatsAppFloat() {
  const { pathname } = useLocation()
  const isProductDetail = pathname.startsWith('/product/')

  return (
    <a
      href={VIPS_CONTACT.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with VIPS India Wholesale Desk"
      className={`fixed right-4 sm:right-6 z-40 group flex items-center gap-2.5 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/60 px-3.5 py-3 sm:px-4 shadow-[0_14px_35px_rgba(26,11,14,0.45)] hover:bg-[#4A0E1B] transition-all duration-300 ${
        isProductDetail ? 'bottom-20 lg:bottom-6' : 'bottom-5 sm:bottom-6'
      }`}
    >
      <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-[#25D366]" />
      </span>
      <MessageCircle className="w-4 h-4 text-[#DFC191]" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-medium">
        Wholesale Desk
      </span>
    </a>
  )
}
