import { MotionConfig, AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { Landing } from './pages/Landing'
import { Marketplace } from './pages/Marketplace'
import { Mentor } from './pages/Mentor'
import { NotFound } from './pages/NotFound'
import { Sessions } from './pages/Sessions'
import { Wallet } from './pages/Wallet'
import { StoreProvider } from './skillswap/store'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

/*
  Each screen fades and lifts in when a nav tab changes, and the old one
  fades up and out first (mode="wait"). MotionConfig honours reduced motion.
*/
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route index element={<Landing />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="mentor" element={<Mentor />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* The base path comes from vite.config.ts, so GitHub Pages links work. */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] rounded-[10px] bg-yellow px-4 py-2 font-bold text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <Nav />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              <AnimatedRoutes />
            </main>
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
