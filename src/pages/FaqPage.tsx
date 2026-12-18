import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FAQS } from '@/data/siteContent'

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-4xl">
      <SectionHeading
        align="center"
        eyebrow="Wholesale Support"
        title="Frequently Asked Questions"
        subtitle="Everything retailers and distributors need to know about MOQs, GST invoicing, samples, and pan-India dispatch."
      />

      <div className="mt-12 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx
          return (
            <div
              key={item.q}
              className="border border-[#C59B5F]/35 bg-[#FCF9F4]"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="font-serif text-xl font-medium text-[#1A1615]">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8E6D3F] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm text-[#6E635E] leading-relaxed border-t border-[#C59B5F]/15 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
