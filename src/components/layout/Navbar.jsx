import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { BRAND_INFO, NAV_LINKS } from '../../data/eventsData'

export function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ${
          scrolled
            ? 'border-b border-[#292034]/12 bg-[#F6F0E7]/95 py-3 shadow-sm backdrop-blur-md'
            : 'bg-[#F6F0E7]/85 py-4 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292034] transition-transform duration-300 group-hover:scale-105">
              <span className="font-editorial text-lg tracking-wider text-[#F6F0E7]">RK</span>
            </div>
            <div>
              <span className="font-editorial block text-lg leading-none tracking-[0.14em] text-[#292034] sm:text-xl">
                {BRAND_INFO.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#292034]/62">
                {BRAND_INFO.founder}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors xl:px-3.5 xl:text-xs ${
                    isActive
                      ? 'text-[#F6F0E7]'
                      : 'text-[#292034]/74 hover:text-[#292034]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#292034]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="hidden items-center gap-2 rounded-full bg-[#E97869] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#292034] transition hover:bg-[#292034] hover:text-[#F6F0E7] sm:inline-flex"
            >
              <span>Plan Event</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292034]/20 bg-[#F6F0E7] text-[#292034] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-30 bg-[#292034]/55 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-x-4 top-20 z-40 border border-[#292034]/15 bg-[#F6F0E7] p-6 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-xs font-semibold tracking-[0.2em] uppercase transition ${
                      activeSection === link.id
                        ? 'bg-[#292034] text-[#F6F0E7]'
                        : 'text-[#292034]/80 hover:bg-[#292034]/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E97869]" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleLinkClick('booking')}
                  className="mt-3 rounded-full bg-[#E97869] px-6 py-3.5 text-center text-xs font-semibold tracking-[0.22em] uppercase text-[#292034]"
                >
                  Plan Your Event
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
