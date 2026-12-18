import { MessageCircle } from 'lucide-react'
import { VIPS_CONTACT } from '@/lib/utils'

export function WhatsAppFloat() {
  return (
    <a
      href={VIPS_CONTACT.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with VIPS India Wholesale Desk"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/60 px-4 py-3 shadow-[0_14px_35px_rgba(26,11,14,0.45)] hover:bg-[#4A0E1B] transition-all duration-300"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]" />
      </span>
      <MessageCircle className="w-4 h-4 text-[#DFC191]" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-medium">
        Wholesale Desk
      </span>
    </a>
  )
}
