import { type ButtonHTMLAttributes, type ReactNode, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'maroon' | 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  strength?: number
}

export function MagneticButton({
  children,
  className,
  variant = 'maroon',
  size = 'md',
  strength = 0.28,
  type = 'button',
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const variantStyles = {
    maroon:
      'bg-[#4A0E1B] text-[#F9F5EF] border border-[#4A0E1B] hover:bg-[#6E182B] shadow-[0_10px_30px_-10px_rgba(74,14,27,0.45)]',
    gold:
      'bg-[#C59B5F] text-[#1A1615] border border-[#C59B5F] hover:bg-[#DFC191] font-medium shadow-[0_10px_30px_-10px_rgba(197,155,95,0.4)]',
    outline:
      'bg-transparent text-current border border-[#C59B5F]/65 hover:border-[#C59B5F] hover:bg-[#C59B5F]/10',
    ghost: 'bg-transparent text-current border border-transparent hover:bg-black/5',
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs tracking-[0.16em]',
    md: 'px-6 py-3 text-xs tracking-[0.18em]',
    lg: 'px-8 py-4 text-xs sm:text-sm tracking-[0.2em]',
  }

  return (
    <button
      ref={ref}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2.5 uppercase font-medium rounded-none transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:pointer-events-none',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
