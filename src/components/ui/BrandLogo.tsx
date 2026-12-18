import { cn } from '@/lib/utils'

interface BrandLogoProps {
  variant?: 'light' | 'dark'
  className?: string
  showSubtitle?: boolean
}

export function BrandLogo({
  variant = 'dark',
  className,
  showSubtitle = false,
}: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#F9F5EF]' : 'text-[#1A1615]'
  const subColor = variant === 'light' ? 'text-[#DFC191]' : 'text-[#8E6D3F]'

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      {/* Delicate Botanical-Diamond Atelier Emblem */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-[#C59B5F]"
      >
        <path
          d="M16 3C16 9.5 19.5 13 26 16C19.5 19 16 22.5 16 29C16 22.5 12.5 19 6 16C12.5 13 16 9.5 16 3Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-lg sm:text-xl font-medium tracking-[0.18em] uppercase whitespace-nowrap',
            textColor,
          )}
        >
          VIPS <span className="text-[#C59B5F]">INDIA</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              'mt-1 text-[9px] tracking-[0.28em] uppercase font-medium',
              subColor,
            )}
          >
            Ahmedabad · Est. 2008
          </span>
        )}
      </div>
    </div>
  )
}
