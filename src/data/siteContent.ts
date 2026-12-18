import type { CollectionSlug } from './products'

export interface CollectionMeta {
  slug: CollectionSlug
  title: string
  subtitle: string
  eyebrow: string
  description: string
  image: string
  moqNote: string
  startingPrice: number
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'festive',
    title: 'Festive Zardozi & Silk',
    subtitle: 'Wedding, Diwali & Boutique Occasion Edit',
    eyebrow: 'Collection 01',
    description:
      'Chanderi silk blends, Patola-inspired weaves, and hand-embroidered zardozi Anarkalis built for high-margin festive retail.',
    image: '/images/hero-vips.jpg',
    moqNote: 'MOQ 1 Set (5–6 Pcs)',
    startingPrice: 640,
  },
  {
    slug: 'daily',
    title: 'Daily Wear Pure Cotton',
    subtitle: '60x60 Cambric & Breathable Modal',
    eyebrow: 'Collection 02',
    description:
      'Pre-shrunk, colorfast Ahmedabad handblock and minimalist embroidered kurtis engineered for high daily inventory turnover.',
    image: '/images/kurti-cotton-green.jpg',
    moqNote: 'MOQ 2 Sets (10 Pcs)',
    startingPrice: 385,
  },
  {
    slug: 'party',
    title: 'Party Wear Georgette',
    subtitle: 'Evening Glamour & Sequin Drape',
    eyebrow: 'Collection 03',
    description:
      'Fluid georgette Anarkalis and Roman silk 3-piece sets featuring cutdana, mirror-work, and tonal sequin accents.',
    image: '/images/kurti-georgette-party.jpg',
    moqNote: 'MOQ 1 Set (5 Pcs)',
    startingPrice: 615,
  },
  {
    slug: 'coords',
    title: 'Designer Co-ord Sets',
    subtitle: 'Modern Tailored Two-Piece Ensembles',
    eyebrow: 'Collection 04',
    description:
      'Liva-grade modal and digital muslin tunic-palazzo co-ords with functional pockets and crisp boutique finishing.',
    image: '/images/kurti-coord-mustard.jpg',
    moqNote: 'MOQ 1 Set (5 Pcs)',
    startingPrice: 685,
  },
  {
    slug: 'plus-size',
    title: 'Plus Size Edit (3XL–6XL)',
    subtitle: 'Inclusive Proportions, Zero Compromise',
    eyebrow: 'Collection 05',
    description:
      'Thoughtfully graded extended-size kurtis in silk blends, georgette, and mulmul cotton—an underserved high-loyalty retail niche.',
    image: '/images/kurti-plus-navy.jpg',
    moqNote: 'MOQ 1 Set (4 Pcs)',
    startingPrice: 525,
  },
]

export const METRICS = [
  { value: 18, suffix: '+', label: 'Years in Ahmedabad Textiles' },
  { value: 1450, suffix: '+', label: 'Active Indian Retailers' },
  { value: 620, suffix: '+', label: 'Original Seasonal Designs' },
  { value: 850, suffix: 'K+', label: 'Kurtis Dispatched Pan-India' },
]

export const WHY_VIPS = [
  {
    title: 'Low Set-Wise MOQ',
    detail:
      'Start ordering from just 1 ratio pack (4–6 pcs across S–XXL) to test new styles before scaling to bulk cartons.',
  },
  {
    title: '4-Stage Quality Check',
    detail:
      'Every piece undergoes fabric shrinkage testing, seam strength verification, embroidery inspection, and steam finishing.',
  },
  {
    title: '48-Hr Pan-India Dispatch',
    detail:
      'Direct tie-ups with VRL, TCI Express, Delhivery B2B, and Maruti Courier from our Kalupur, Ahmedabad hub.',
  },
  {
    title: 'Private Label Branding',
    detail:
      'Custom woven neck labels, hangtags, and polybag branding available for orders above 150 pieces per style.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Verify Business & GSTIN',
    description:
      'Complete our 2-minute wholesale registration with your shop details or GSTIN to unlock tiered factory pricing.',
  },
  {
    step: '02',
    title: 'Select Ratio Sets or Samples',
    description:
      'Order single-piece samples for fabric verification or add ratio packs (6–11, 12–49, 50+ pcs) directly to your bag.',
  },
  {
    step: '03',
    title: '4-Point QC & GST Billing',
    description:
      'Our Ahmedabad floor team inspects, barcodes, and packs your cartons with compliant 5% / 12% GST e-Invoicing.',
  },
  {
    step: '04',
    title: 'LR Tracking & Priority Restock',
    description:
      'Receive automated WhatsApp & portal LR/tracking alerts and reorder best-sellers in one click from your dashboard.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'VIPS India has completely stabilized our festive margin. Their Chanderi and Zardozi finish rivals designer labels at true Ahmedabad factory rates.',
    author: 'Meera Shah',
    store: 'Vastra Couture Studio, Surat',
  },
  {
    quote:
      'The 3XL–6XL Plus Size line sells out within ten days of arrival. Consistent sizing and zero color-bleed complaints from our customers.',
    author: 'Rajeshwari Nair',
    store: 'Kaveri Ethnic Emporium, Kochi',
  },
  {
    quote:
      'From video-call fabric previews to same-week VRL transport LR delivery, their wholesale desk feels effortless and deeply trustworthy.',
    author: 'Harshvardhan Bansal',
    store: 'Bansal Silk & Kurtis, Jaipur',
  },
]

export const RETAILER_PARTNERS = [
  'Vastra Couture · Surat',
  'Kaveri Emporium · Kochi',
  'Bansal Silk House · Jaipur',
  'Noor Boutique · Lucknow',
  'Shreeji Ethnic · Mumbai',
  'Deccan Looms · Hyderabad',
  'Panchvati Studio · Pune',
  'Aarav Mart · Indore',
]

export const FAQS = [
  {
    q: 'What is the Minimum Order Quantity (MOQ) at VIPS India?',
    a: 'Most festive, party, co-ord, and plus-size styles start at just 1 Set (4 to 6 pieces in a complete size ratio). Daily wear cotton kurtis have a 2-Set (10 pieces) MOQ. Volume discounts automatically unlock at 12+ and 50+ pieces.',
  },
  {
    q: 'Can I order a single sample before placing a bulk order?',
    a: 'Yes! Approved wholesale buyers can use the "Request Sample" button on any Product Detail page to order up to 3 single-piece swatches/samples for fabric and stitching evaluation.',
  },
  {
    q: 'Do you provide GST invoices and support composition dealers?',
    a: 'Yes. Every B2B order includes a compliant tax invoice with HSN codes (6204/6206). Both regular GSTIN holders and composition dealers/unregistered boutique owners (via PAN verification) can register.',
  },
  {
    q: 'How are orders dispatched from Ahmedabad across India?',
    a: 'Ready-stock orders are dispatched within 24–48 business hours via your preferred transport (VRL Logistics, TCI, SafeExpress, Trackon, or Delhivery B2B). LR copies are uploaded to your Buyer Dashboard and sent on WhatsApp (+91 93744 42511).',
  },
  {
    q: 'Do you offer custom branding or private labeling?',
    a: 'Yes, we manufacture white-label and custom-label kurtis for established boutiques and D2C brands starting at 150 pieces per design. Use our Bulk Enquiry form for custom quotes.',
  },
  {
    q: 'What is your return/replacement policy for defective pieces?',
    a: 'While every garment passes 4-stage QC, any manufacturing defect reported within 7 days of delivery with an unboxing video receives an instant replacement or 100% credit note.',
  },
]
