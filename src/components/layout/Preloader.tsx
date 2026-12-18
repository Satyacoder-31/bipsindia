import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrandLogo } from '@/components/ui/BrandLogo'

interface PreloaderProps {
  onComplete?: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('vips-preloader-seen')
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('vips-preloader-seen', '1')
      setVisible(false)
      onComplete?.()
    }, 1750)
    return () => window.clearTimeout(timer)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1A0B0E] text-[#F9F5EF] px-6"
          aria-label="Loading VIPS India"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="light" className="scale-110 sm:scale-125" />

            {/* Antique Gold Line Wipe */}
            <div className="mt-7 w-56 sm:w-72 h-[1px] bg-[#C59B5F]/20 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#8E6D3F] via-[#DFC191] to-[#C59B5F]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-4 text-[10px] tracking-[0.35em] uppercase text-[#DFC191]"
            >
              Crafted in Ahmedabad · Est. B2B Textile House
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
