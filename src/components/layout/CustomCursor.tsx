import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor="hover"], input, select',
      ) as HTMLElement | null

      if (target) {
        setHovered(true)
        setCursorLabel(target.dataset.cursorText ?? '')
      } else {
        setHovered(false)
        setCursorLabel('')
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = window.requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    rafId = window.requestAnimationFrame(animate)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMouseMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#C59B5F] transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ease-out ${
          cursorLabel
            ? '-ml-10 -mt-10 h-20 w-20 border-[#C59B5F] bg-[#4A0E1B]/90 text-[#F9F5EF]'
            : hovered
              ? '-ml-6 -mt-6 h-12 w-12 border-[#C59B5F] bg-[#C59B5F]/15'
              : '-ml-4 -mt-4 h-8 w-8 border-[#C59B5F]/65'
        }`}
      >
        {cursorLabel && (
          <span className="text-[9px] uppercase tracking-[0.2em] font-medium">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  )
}
