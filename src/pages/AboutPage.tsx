import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, Factory, ShieldCheck, Users } from 'lucide-react'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'

const STAGES = [
  {
    num: '01',
    title: 'In-House Pattern & Grading Studio',
    detail:
      'CAD-engineered Indian silhouette blocks from S to 6XL ensuring consistent bust, armhole, and hip comfort across reorders.',
  },
  {
    num: '02',
    title: 'Mill-Sourced Fabrics & Fast Dyeing',
    detail:
      '60x60 cambric cotton, Liva-grade modal rayon, and Chanderi silk woven and vat-dyed in Ahmedabad & Surat partner mills.',
  },
  {
    num: '03',
    title: 'Multi-Head & Hand Artisanal Embroidery',
    detail:
      'Precision Schiffli, zari, gota patti, and hand-tacked mirror work executed by 90+ master karigars.',
  },
  {
    num: '04',
    title: '4-Stage QC, Steam & Barcode Packing',
    detail:
      'Every piece is thread-trimmed, measurements audited, steam pressed, and packed into tamper-evident ratio sets.',
  },
]

const TEAM = [
  {
    name: 'Bhavesh Patel',
    role: 'Founder & Managing Director',
    bio: '18+ years steering Ahmedabad ethnic garment production and pan-India wholesale distribution.',
  },
  {
    name: 'Ishita Mehta',
    role: 'Head of Textile Design & Silhouettes',
    bio: 'NIFT alumna leading seasonal print stories, Chanderi blends, and inclusive 3XL–6XL grading.',
  },
  {
    name: 'Prashant Parmar',
    role: 'Production & 4-Point QC Lead',
    bio: 'Oversees stitching lines, shrinkage testing, and 48-hour Maskati Market carton dispatch.',
  },
]

export function AboutPage() {
  return (
    <div className="pt-24 sm:pt-32 pb-24">
      <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Ahmedabad · Est. 2008"
              title="Built on Ahmedabad’s Textile Spine"
              subtitle="VIPS India is a vertically integrated women’s kurti manufacturer supplying 1,450+ boutiques, multi-brand outlets, and fashion distributors across 24 Indian states."
            />
            <p className="text-sm text-[#6E635E] leading-relaxed">
              From our production floor in Narol Textile Park to our wholesale showcase at Maskati
              Market, Kalupur, every garment is engineered for two things: retail sell-through speed
              and uncompromising finish that keeps your boutique’s end-customers coming back.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/shop">
                <MagneticButton variant="maroon">
                  Browse Wholesale Catalog <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </Link>
              <Link to="/bulk-enquiry">
                <MagneticButton variant="outline" className="text-[#4A0E1B] border-[#4A0E1B]/45">
                  Private Label Enquiry
                </MagneticButton>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#C59B5F]/40 overflow-hidden bg-[#1A0B0E]">
              <img
                src="/images/fabric-craft.jpg"
                alt="VIPS India Ahmedabad embroidery and fabric studio"
                className="w-full aspect-[16/11] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <GoldDivider ornament className="my-20 mx-auto max-w-7xl px-4" />

      {/* Manufacturing Process */}
      <section className="px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Factory & Quality Control"
          title="Four-Stage Manufacturing Discipline"
          subtitle="Direct control over every yard of fabric and stitch before your parcel leaves Ahmedabad."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage) => (
            <div key={stage.num} className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/30 space-y-3">
              <span className="font-serif text-3xl italic text-[#C59B5F]">{stage.num}</span>
              <h3 className="font-serif text-2xl font-medium text-[#1A1615]">{stage.title}</h3>
              <p className="text-xs text-[#6E635E] leading-relaxed">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Certifications */}
      <section className="mt-20 bg-[#1A1615] text-[#F9F5EF] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <SectionHeading
                light
                eyebrow="Leadership & Artisans"
                title="People Behind Every Stitch"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="p-5 bg-[#231B1A] border border-[#C59B5F]/25 space-y-2"
                  >
                    <Users className="w-4 h-4 text-[#C59B5F]" />
                    <h3 className="font-serif text-xl text-[#F9F5EF]">{member.name}</h3>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC191]">
                      {member.role}
                    </p>
                    <p className="text-xs text-[#F9F5EF]/70 leading-relaxed pt-1">{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-7 bg-[#231B1A] border border-[#C59B5F]/35 space-y-4">
              <div className="flex items-center gap-2.5 text-[#DFC191]">
                <Award className="w-5 h-5 text-[#C59B5F]" />
                <span className="text-xs uppercase tracking-[0.24em] font-semibold">
                  Certifications & Trade Compliance
                </span>
              </div>
              <ul className="space-y-3 text-xs text-[#F9F5EF]/80 pt-2">
                {[
                  { icon: ShieldCheck, text: 'GST Registered Apparel Manufacturer (Gujarat · 24)' },
                  { icon: Factory, text: 'MSME Udyam Certified Garment Production Unit' },
                  { icon: CheckCircle2, text: 'AZO-Free & Skin-Safe Reactive Dyeing Mills' },
                  { icon: CheckCircle2, text: 'Liva-Grade Modal & Pure 60x60 Cambric Verification' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <item.icon className="w-4 h-4 text-[#C59B5F] shrink-0 mt-0.5" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
