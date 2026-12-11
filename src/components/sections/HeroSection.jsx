import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { BRAND_INFO } from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'

export function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F6F0E7] pt-28 pb-16 text-[#292034] sm:pt-32 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        {/* LEFT SIDE: Editorial Introduction & CTAs */}
        <div className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#E97869]" />
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#292034]/75">
              {BRAND_INFO.studioLabel}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial mt-5 text-6xl leading-[0.92] font-normal tracking-[0.02em] text-[#292034] sm:text-7xl lg:text-[5.5rem]"
          >
            {BRAND_INFO.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-xs font-semibold tracking-[0.26em] uppercase text-[#292034]/68"
          >
            {BRAND_INFO.founder} · {BRAND_INFO.creativeDirection}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial mt-6 text-3xl leading-snug italic text-[#292034] sm:text-4xl"
          >
            {BRAND_INFO.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base leading-relaxed font-light text-[#292034]/80 sm:text-[17px]"
          >
            Curated event design and full-service production for{' '}
            <strong className="font-medium text-[#292034]">weddings</strong>,{' '}
            <strong className="font-medium text-[#292034]">milestone birthdays</strong>, and{' '}
            <strong className="font-medium text-[#292034]">corporate gatherings</strong>—shaped with
            floral architecture, warm candlelight, and composed hospitality.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => onNavigate('booking')}
              className="group inline-flex items-center gap-3 rounded-full bg-[#292034] px-7 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-[#F6F0E7] shadow-lg shadow-[#292034]/15 transition hover:bg-[#E97869] hover:text-[#292034]"
            >
              <span>PLAN YOUR EVENT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#292034]/28 bg-transparent px-7 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-[#292034] transition hover:border-[#292034] hover:bg-[#292034]/5"
            >
              <span>EXPLORE OUR WORK</span>
            </button>
          </motion.div>

          {/* Studio Disciplines & Scroll Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#292034]/14 pt-6"
          >
            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[#292034]/70">
              <span>Weddings</span>
              <span className="h-1 w-1 rounded-full bg-[#E97869]" />
              <span>Birthdays</span>
              <span className="h-1 w-1 rounded-full bg-[#9DAF91]" />
              <span>Corporate</span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#292034] transition hover:text-[#E97869]"
            >
              <span>About the Studio</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Large Architectural Arch Wedding Venue Showcase (wedding-palace.jpg ONLY) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-2xl lg:max-w-none"
        >
          {/* Subtle architectural depth shadow backing */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-t-[14rem] rounded-b-2xl bg-[#9DAF91]/25 sm:block"
          />

          <div className="group relative overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-[#292034]/14 bg-[#292034] p-2.5 shadow-[0_28px_70px_-20px_rgba(41,32,52,0.34)] sm:rounded-t-[14rem] sm:p-3.5">
            <div className="relative h-[400px] w-full overflow-hidden rounded-t-[9.2rem] rounded-b-xl bg-[#292034] sm:h-[520px] sm:rounded-t-[13.2rem] lg:h-[600px]">
              <motion.img
                src="/images/wedding-palace.jpg"
                alt="Twilight heritage palace wedding courtyard and floral mandap designed by RK ÉVÉNTS"
                width={1344}
                height={768}
                fetchPriority="high"
                decoding="async"
                initial={{ opacity: 0.85, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-[50%_58%] transition-transform duration-[1800ms] ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#292034]/50 via-[#292034]/10 to-transparent"
              />
            </div>

            <div className="flex items-center justify-between px-4 pt-3.5 pb-1.5 text-[10px] font-medium tracking-[0.24em] uppercase text-[#F6F0E7]/85">
              <span>Heritage Courtyard · Architectural Styling</span>
              <span className="hidden text-[#E97869] sm:inline">RK ÉVÉNTS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
