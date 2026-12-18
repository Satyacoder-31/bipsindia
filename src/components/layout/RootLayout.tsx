import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CartDrawer } from './CartDrawer'
import { CustomCursor } from './CustomCursor'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Preloader } from './Preloader'
import { SmoothScroll } from './SmoothScroll'
import { WhatsAppFloat } from './WhatsAppFloat'

export function RootLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <SmoothScroll>
      <div className="min-h-screen flex flex-col bg-[#F9F5EF] text-[#1A1615] relative overflow-x-clip">
        <div className="grain-overlay" aria-hidden="true" />
        <Preloader />
        <CustomCursor />
        <Navbar />
        <CartDrawer />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </SmoothScroll>
  )
}
