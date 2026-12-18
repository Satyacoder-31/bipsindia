import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { MagneticButton } from '@/components/ui/MagneticButton'

interface RoutePlaceholderPageProps {
  eyebrow: string
  title: string
  description: string
  phaseLabel: string
}

export function RoutePlaceholderPage({
  eyebrow,
  title,
  description,
  phaseLabel,
}: RoutePlaceholderPageProps) {
  return (
    <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-3xl w-full border border-[#C59B5F]/35 bg-[#FCF9F4] p-8 sm:p-14 text-center shadow-sm">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#4A0E1B]/10 text-[#4A0E1B] text-[10px] uppercase tracking-[0.26em] font-medium">
          <Sparkles className="w-3 h-3 text-[#C59B5F]" />
          {phaseLabel}
        </span>

        <p className="mt-6 text-xs uppercase tracking-[0.28em] text-[#8E6D3F]">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#1A1615]">
          {title}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#6E635E] max-w-xl mx-auto leading-relaxed">
          {description}
        </p>

        <GoldDivider ornament className="my-8 max-w-xs mx-auto" />

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/">
            <MagneticButton variant="maroon">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Design System Home
            </MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  )
}
