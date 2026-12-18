import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p
        className={cn(
          'text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium',
          light ? 'text-[#DFC191]' : 'text-[#8E6D3F]',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08]',
          light ? 'text-[#F9F5EF]' : 'text-[#1A1615]',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm sm:text-base leading-relaxed',
            light ? 'text-[#F9F5EF]/75' : 'text-[#6E635E]',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
