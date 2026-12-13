// src/components/layout/Navbar.tsx
//
// Floating island navbar. New in this version: a scroll-spy. The link for the
// section you are currently reading gets a highlight pill that slides between
// links as you scroll (Framer Motion's layoutId does the sliding).
//
// useActiveSection (src/hooks) does the detecting with IntersectionObserver.

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, MapPin, Menu, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Logo } from '@/components/ui/Logo'
import { NAV_LINKS } from '@/constants/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'

// "#features" -> "features". Built once at module level so the array is stable.
const NAV_SECTION_IDS = NAV_LINKS.map((link) => link.href.replace('#', ''))

export function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useActiveSection(NAV_SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-6 md:pt-5">

      {/* Floating island card */}
      <motion.div
        animate={{
          boxShadow: scrolled
            ? '0 4px 32px rgba(8,13,26,0.10), 0 1px 4px rgba(8,13,26,0.06)'
            : '0 2px 20px rgba(8,13,26,0.06), 0 1px 4px rgba(8,13,26,0.04)',
        }}
        transition={{ duration: 0.3 }}
        className={cn(
          'mx-auto max-w-5xl bg-white/95 backdrop-blur-md',
          'rounded-2xl border border-navy-100 px-5 py-3',
          'flex items-center justify-between gap-4',
          scrolled && 'border-navy-200'
        )}
      >
        <a href="/" aria-label="Moniq home">
          <Logo size="sm" />
        </a>

        {/* Desktop nav with sliding active pill */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className="group relative rounded-xl px-4 py-2 font-body text-sm font-medium"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-bg-subtle"
                  />
                )}
                <span
                  className={cn(
                    'relative transition-colors duration-150',
                    isActive ? 'text-navy' : 'text-navy-400 group-hover:text-navy'
                  )}
                >
                  {link.label}
                </span>
              </a>
            )
          })}
        </nav>

        {/* Right slot */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full border border-navy-100 bg-bg-subtle px-3 py-1.5 md:flex">
            <MapPin size={12} className="text-navy-400" aria-hidden="true" />
            <span className="font-body text-xs font-semibold tracking-wide text-navy-400">Nigeria</span>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy-100 bg-bg-subtle text-navy md:hidden"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={16} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'top center' }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-navy-100 bg-white/98 shadow-card backdrop-blur-md"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.href.replace('#', '')
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 font-body text-sm font-medium transition-all duration-150',
                      isActive ? 'bg-bg-subtle text-navy' : 'text-navy-500 hover:bg-bg-subtle hover:text-navy'
                    )}
                  >
                    {link.label}
                    <ChevronRight size={14} className="text-navy-200" aria-hidden="true" />
                  </a>
                )
              })}

              <div className="mt-2 flex items-center gap-2 border-t border-navy-100 px-4 py-2 pt-3">
                <MapPin size={13} className="text-navy-400" aria-hidden="true" />
                <span className="font-body text-xs text-navy-400">Available in Nigeria</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
