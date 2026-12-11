import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ATELIER_PILLARS, BRAND_INFO } from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionHeader } from '../ui/SectionHeader'

export function AboutSection({ onNavigate }) {
  return (
    <section
      id="about"
      className="atelier-seam relative overflow-hidden bg-[#292034] px-4 py-24 text-[#F6F0E7] sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* Left: Editorial Flatlay Photography (about-atelier.jpg ONLY) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative pb-8 sm:pr-6"
        >
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 bottom-2 left-6 bg-[#9DAF91]/32 sm:top-8 sm:left-10"
          />

          <div className="relative overflow-hidden border border-[#F6F0E7]/15 bg-[#201829]">
            <div className="aspect-[5/4.4] overflow-hidden">
              <img
                src="/images/about-atelier.jpg"
                alt="Handmade cotton stationery, silk ribbons, brass candlestick, and botanicals at RK ÉVÉNTS"
                width={1200}
                height={1056}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#F6F0E7]/12 bg-[#292034] px-5 py-3 text-[10px] font-medium tracking-[0.24em] uppercase text-[#F6F0E7]/72">
              <span>Material Atelier · Tactile Craft</span>
              <span>{BRAND_INFO.founder}</span>
            </div>
          </div>

          {/* Ivory Quote Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="relative z-20 -mt-8 ml-4 bg-[#F6F0E7] p-6 text-[#292034] shadow-xl sm:ml-auto sm:max-w-sm sm:p-7"
          >
            <p className="font-editorial text-xl leading-snug italic text-[#292034]">
              “A memorable celebration is living architecture—shaped by proportion, candlelight,
              floral warmth, and unhurried hospitality.”
            </p>
            <p className="mt-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E97869]">
              — R. Kalyani · Creative Director
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Studio Introduction, Philosophy & Three Service Principles */}
        <div>
          <SectionHeader
            align="left"
            theme="dark"
            eyebrow="About The Studio"
            title="Crafting Celebrations With Editorial Grace"
            subtitle="Founded by R. Kalyani, RK ÉVÉNTS transforms heritage courtyards, glass conservatories, and architectural halls into deeply personal celebrations."
          />

          <p className="mt-5 text-[15px] leading-relaxed font-light text-[#F6F0E7]/78">
            Rather than relying on repetitive templates, our studio approaches every wedding,
            milestone birthday, and corporate gathering as an original visual story—uniting tactile
            materials, expressive florals, and calm production leadership.
          </p>

          <div className="mt-10 border-b border-[#F6F0E7]/15">
            {ATELIER_PILLARS.map((pillar, idx) => {
              const numColors = ['text-[#E97869]', 'text-[#B5A5E8]', 'text-[#9DAF91]']
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="grid gap-3 border-t border-[#F6F0E7]/15 py-5 sm:grid-cols-[68px_1fr]"
                >
                  <span className={`font-editorial text-3xl leading-none ${numColors[idx]}`}>
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-editorial text-2xl font-normal text-[#F6F0E7]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-light text-[#F6F0E7]/74">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-9">
            <MagneticButton
              onClick={() => onNavigate('services')}
              className="group inline-flex items-center gap-3 rounded-full bg-[#F6F0E7] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#292034] transition hover:bg-[#E97869]"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
