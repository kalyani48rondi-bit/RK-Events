import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, Palette, X } from 'lucide-react'
import { useEffect } from 'react'

export function LightboxModal({ item, onClose, onPrev, onNext, onBookCategory }) {
  useEffect(() => {
    if (!item) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292034]/88 p-3 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#F6F0E7]/20 bg-[#292034] text-[#F6F0E7] shadow-2xl lg:grid-cols-[1.35fr_1fr] lg:overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery view"
              className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#292034]/85 text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative min-h-[260px] bg-[#1F1728] sm:min-h-[380px] lg:min-h-[540px]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292034]/60 via-transparent to-transparent" />

              <div className="absolute right-4 bottom-4 left-4 z-20 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292034]/85 text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="rounded-full bg-[#292034]/85 px-3.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#F6F0E7]/85">
                  ← / → Keyboard Navigation
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292034]/85 text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:overflow-y-auto">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#9DAF91] px-3 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#292034]">
                    {item.category}
                  </span>
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#B5A5E8]">
                    {item.plateNumber}
                  </span>
                </div>

                <h3 className="font-editorial mt-5 text-3xl font-normal text-[#F6F0E7] sm:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed font-light text-[#F6F0E7]/80 sm:text-[15px]">
                  {item.description}
                </p>

                <div className="mt-7 space-y-3 border-t border-[#F6F0E7]/15 pt-5 text-xs text-[#F6F0E7]/80">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E97869]" />
                    <div>
                      <span className="block tracking-wider uppercase text-[#F6F0E7]/55">
                        Environment
                      </span>
                      <span className="text-sm text-[#F6F0E7]">{item.setting}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Palette className="mt-0.5 h-4 w-4 shrink-0 text-[#B5A5E8]" />
                    <div>
                      <span className="block tracking-wider uppercase text-[#F6F0E7]/55">
                        Material Palette
                      </span>
                      <span className="text-sm text-[#F6F0E7]">{item.palette}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onBookCategory(item.category)}
                  className="w-full rounded-full bg-[#E97869] px-6 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#292034] transition hover:bg-[#F6F0E7]"
                >
                  Plan a Celebration Like This
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
