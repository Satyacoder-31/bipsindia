import { SectionHeading } from '@/components/ui/SectionHeading'
import { VIPS_CONTACT } from '@/lib/utils'

interface PolicyPageProps {
  kind: 'shipping' | 'privacy' | 'terms'
}

const CONTENT = {
  shipping: {
    eyebrow: 'Logistics & Guarantee',
    title: 'Shipping & Returns Policy',
    sections: [
      {
        heading: 'Dispatch Timelines (Ahmedabad Hub)',
        body: 'Ready-stock wholesale orders placed and confirmed before 3:00 PM IST dispatch within 24–48 business hours from our Kalupur, Ahmedabad warehouse. Custom-labeled bulk runs require 10–14 business days.',
      },
      {
        heading: 'Pan-India Transport Partners',
        body: 'We ship via VRL Logistics, TCI Express, SafeExpress, Trackon, and Delhivery B2B. Buyers can nominate their preferred local transporter during checkout; LR / docket copies are shared in your Buyer Portal and on WhatsApp.',
      },
      {
        heading: 'Defect Replacement & Returns',
        body: 'Because wholesale garments are sold in factory-sealed ratio sets, returns are accepted exclusively for manufacturing defects or transit mismatch reported within 7 calendar days of delivery with an uncut unboxing video.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Data Protection',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Business & GST Data',
        body: 'VIPS India collects your business name, GSTIN, PAN, shop verification photographs, and delivery addresses solely for wholesale account verification, GST tax invoicing, and freight coordination.',
      },
      {
        heading: 'Payment Security',
        body: 'All online trade payments are processed over HTTPS through PCI-DSS compliant Razorpay gateways. VIPS India does not store card or net-banking credentials on its servers.',
      },
      {
        heading: 'Contact for Data Requests',
        body: `For account updates or deletion requests, contact our compliance desk at ${VIPS_CONTACT.email} or ${VIPS_CONTACT.phoneDisplay}.`,
      },
    ],
  },
  terms: {
    eyebrow: 'B2B Compliance',
    title: 'Terms of Wholesale Trade',
    sections: [
      {
        heading: 'Wholesale Eligibility & MOQ',
        body: 'VIPS India supplies exclusively to registered retailers, boutiques, resellers, and distributors. Orders must meet design-level Minimum Order Quantities (1–2 full size sets) except for approved single-piece samples.',
      },
      {
        heading: 'GST Invoicing & Credit Limits',
        body: 'Applicable GST (5% or 12% per HSN garment slab) is charged extra on factory rates. Credit terms (15/30 days) apply solely to approved Tier-A buyers within assigned credit limits.',
      },
      {
        heading: 'Jurisdiction',
        body: 'All wholesale trade transactions with VIPS India Apparel Pvt. Ltd. are subject to Ahmedabad, Gujarat jurisdiction.',
      },
    ],
  },
}

export function PolicyPage({ kind }: PolicyPageProps) {
  const doc = CONTENT[kind]
  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-4xl">
      <SectionHeading eyebrow={doc.eyebrow} title={doc.title} />
      <div className="mt-10 space-y-8 bg-[#FCF9F4] border border-[#C59B5F]/35 p-7 sm:p-10">
        {doc.sections.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#1A1615]">{s.heading}</h2>
            <p className="text-sm text-[#6E635E] leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
