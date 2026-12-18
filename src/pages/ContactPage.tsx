import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VIPS_CONTACT } from '@/lib/utils'

export function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Ahmedabad Wholesale Desk"
        title="Visit or Connect With VIPS India"
        subtitle="Schedule an in-person showroom visit at Maskati Market or request a live WhatsApp video-call fabric tour."
      />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Info + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 space-y-5">
            <h2 className="font-serif text-2xl text-[#DFC191]">Showroom & Trade Office</h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#F9F5EF]/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C59B5F] shrink-0 mt-1" />
                <span>{VIPS_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C59B5F] shrink-0" />
                <a href={`tel:+${VIPS_CONTACT.phoneRaw}`} className="hover:text-[#DFC191]">
                  {VIPS_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C59B5F] shrink-0" />
                <a href={`mailto:${VIPS_CONTACT.email}`} className="hover:text-[#DFC191]">
                  {VIPS_CONTACT.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C59B5F] shrink-0" />
                <span>{VIPS_CONTACT.hours}</span>
              </p>
            </div>

            <a
              href={VIPS_CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#C59B5F] text-[#1A1615] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#DFC191] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Click-to-Chat
            </a>
          </div>

          {/* Embedded Google Map (Ahmedabad Maskati Market) */}
          <div className="border border-[#C59B5F]/35 overflow-hidden bg-[#EFE7DB] h-64">
            <iframe
              title="VIPS India Ahmedabad Location Map"
              src="https://www.google.com/maps?q=Maskati+Market+Kalupur+Ahmedabad+Gujarat&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-[#FCF9F4] border border-[#C59B5F]/35 p-7 sm:p-10">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1F5C42]" />
              <h3 className="font-serif text-3xl text-[#1A1615]">Message Received</h3>
              <p className="text-sm text-[#6E635E] max-w-md">
                Our Ahmedabad wholesale relationship manager will respond within 2 business hours.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-6 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-3xl font-medium text-[#1A1615]">
                Send a Trade Message
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="buyer@yourboutique.com"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us about your boutique location, fabric requirements, or showroom appointment date..."
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              <MagneticButton type="submit" variant="maroon" size="lg" className="w-full">
                Send Wholesale Inquiry
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
