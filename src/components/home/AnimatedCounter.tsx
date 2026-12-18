import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
}

export function AnimatedCounter({ value, suffix = '', label }: AnimatedCounterProps) {
  const [display, setDisplay] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(value)
      return
    }

    const obj = { count: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        count: value,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          setDisplay(Math.round(obj.count))
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [value])

  return (
    <div ref={containerRef} className="border-t border-[#C59B5F]/35 pt-5">
      <p className="font-serif text-4xl sm:text-5xl font-medium text-[#DFC191]">
        {display.toLocaleString('en-IN')}
        <span className="text-[#C59B5F]">{suffix}</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#F9F5EF]/75">{label}</p>
    </div>
  )
}
