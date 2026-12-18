import { cn } from '@/lib/utils'

interface GoldDividerProps {
  className?: string
  ornament?: boolean
}

export function GoldDivider({ className, ornament = false }: GoldDividerProps) {
  if (!ornament) {
    return <div className={cn('hairline-gold w-full', className)} aria-hidden="true" />
  }

  return (
    <div
      className={cn('flex items-center gap-4 w-full', className)}
      aria-hidden="true"
    >
      <div className="hairline-gold flex-1" />
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#C59B5F]"
      >
        <path
          d="M7 0.5L13.5 7L7 13.5L0.5 7L7 0.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="7" cy="7" r="1.5" fill="currentColor" />
      </svg>
      <div className="hairline-gold flex-1" />
    </div>
  )
}
