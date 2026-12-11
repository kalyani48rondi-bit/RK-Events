import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Compass, Gem, LampCeiling } from 'lucide-react'
import { ATELIER_CRAFTS, EVENT_SHOWCASES } from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionHeader } from '../ui/SectionHeader'

const CRAFT_ICONS = {
  Compass,
  LampCeiling,
  Gem,
}

export function ServicesSection({ onSelectService }) {
  const [weddings, birthdays, corporate] = EVENT_SHOWCASES

  return (
    <section
      id="services"
      className="atelier-seam relative overflow-hidden bg-[#F6F0E7] px-4 py-24 text-[#292034] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          theme="light"
          eyebrow="Our Services"
          title="Three Signature Event Experiences"
          subtitle="Each discipline is designed with its own visual personality, spatial composition, and chromatic harmony."
        />

        {/* 1. WEDDINGS SHOWCASE — Ivory + Sage Botanical Arched Editorial (wedding-tablescape.jpg ONLY) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid items-center gap-10 border border-[#292034]/12 bg-[#FAF7F2] p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:p-14"
        >
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-t-[10rem] border border-[#9DAF91]/55 bg-[#9DAF91]/20 p-3 sm:rounded-t-[12rem] sm:p-4">
              <div className="aspect-[4/4] overflow-hidden rounded-t-[9rem] sm:rounded-t-[11rem]">
                <img
                  src={weddings.image}
                  alt={weddings.imageAlt}
                  width={1200}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                />
              </div>
            </div>

            {/* Pure CSS Botanical Palette Plaque (No duplicate image) */}
            <div className="mt-4 flex items-center justify-between border border-[#292034]/12 bg-[#F6F0E7] px-5 py-3.5 sm:absolute sm:right-[-1.25rem] sm:bottom-6 sm:mt-0 sm:w-72 sm:shadow-lg">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#292034]/60">
                  Color Study
                </span>
                <span className="font-editorial text-lg text-[#292034]">
                  {weddings.paletteLabel}
                </span>
              </div>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {weddings.paletteSwatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-4 w-4 rounded-full border border-[#292034]/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block rounded-full bg-[#9DAF91]/30 px-4 py-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#292034]">
              {weddings.code} · {weddings.eyebrow}
            </span>
            <h3 className="font-editorial mt-5 text-4xl leading-tight font-normal text-[#292034] sm:text-5xl">
              {weddings.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed font-light text-[#292034]/78 sm:text-base">
              {weddings.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-[#292034]/12 pt-6">
              {weddings.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-light text-[#292034]/85"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#292034] text-[#F6F0E7]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <MagneticButton
                onClick={() => onSelectService(weddings.bookingType)}
                className="inline-flex items-center gap-3 rounded-full bg-[#292034] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
              >
                <span>Plan a Wedding</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </motion.article>

        {/* 2. BIRTHDAYS SHOWCASE — Reversed Deep Plum + Coral Kinetic Composition (birthday-soiree.jpg ONLY) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid items-center gap-10 rounded-[2.25rem] bg-[#292034] p-6 text-[#F6F0E7] sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14"
        >
          <div>
            <span className="inline-block rounded-full bg-[#E97869] px-4 py-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#292034]">
              {birthdays.code} · {birthdays.eyebrow}
            </span>
            <h3 className="font-editorial mt-5 text-4xl leading-tight font-normal text-[#F6F0E7] sm:text-5xl">
              {birthdays.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed font-light text-[#F6F0E7]/80 sm:text-base">
              {birthdays.description}
            </p>

            {/* Pure CSS Chromatic Bar */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {birthdays.paletteSwatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-[#F6F0E7]/30"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B5A5E8]">
                {birthdays.paletteLabel}
              </span>
            </div>

            <ul className="mt-7 space-y-3 border-t border-[#F6F0E7]/15 pt-6">
              {birthdays.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-light text-[#F6F0E7]/88"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E97869] text-[#292034]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <MagneticButton
                onClick={() => onSelectService(birthdays.bookingType)}
                className="inline-flex items-center gap-3 rounded-full bg-[#E97869] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#292034] transition hover:bg-[#F6F0E7]"
              >
                <span>Plan a Birthday</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="relative">
            {/* Decorative Coral & Lavender CSS corner blocks */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -right-3 hidden h-24 w-24 rounded-tr-[2rem] bg-[#E97869]/35 sm:block"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-24 w-24 rounded-bl-[2rem] bg-[#B5A5E8]/35 sm:block"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#F6F0E7]/20">
              <img
                src={birthdays.image}
                alt={birthdays.imageAlt}
                width={1200}
                height={1080}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3.6] w-full object-cover transition duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
          </div>
        </motion.article>

        {/* 3. CORPORATE EVENTS SHOWCASE — Crisp Modernist Lavender & Deep Plum Frame (corporate-gala.jpg ONLY) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid items-center gap-10 border-2 border-[#292034] bg-white p-6 text-[#292034] sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-14 w-14 border-t-2 border-l-2 border-[#B5A5E8]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-14 w-14 border-r-2 border-b-2 border-[#E97869]"
            />
            <div className="overflow-hidden border border-[#292034]/15">
              <img
                src={corporate.image}
                alt={corporate.imageAlt}
                width={1344}
                height={924}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover transition duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
            {/* Pure CSS Architectural Specification Bar (No duplicate image) */}
            <div className="mt-3 flex items-center justify-between border border-[#292034]/12 bg-[#F6F0E7] px-5 py-3">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#292034]/70">
                Architectural Staging · {corporate.paletteLabel}
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {corporate.paletteSwatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 border border-[#292034]/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block bg-[#B5A5E8]/35 px-4 py-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#292034]">
              {corporate.code} · {corporate.eyebrow}
            </span>
            <h3 className="font-editorial mt-5 text-4xl leading-tight font-normal text-[#292034] sm:text-5xl">
              {corporate.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed font-light text-[#292034]/78 sm:text-base">
              {corporate.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-[#292034]/12 pt-6">
              {corporate.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-light text-[#292034]/85"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#292034] text-[#F6F0E7]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <MagneticButton
                onClick={() => onSelectService(corporate.bookingType)}
                className="inline-flex items-center gap-3 rounded-full bg-[#292034] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#F6F0E7] transition hover:bg-[#B5A5E8] hover:text-[#292034]"
              >
                <span>Plan a Corporate Event</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </motion.article>

        {/* Supporting Studio Crafts Strip */}
        <div className="mt-16 border-t border-[#292034]/15 pt-12">
          <p className="mb-8 text-[11px] font-semibold tracking-[0.26em] uppercase text-[#292034]/65">
            Core Studio Disciplines Included Across Every Event
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {ATELIER_CRAFTS.map((craft) => {
              const Icon = CRAFT_ICONS[craft.iconName] || Compass
              return (
                <div
                  key={craft.id}
                  className="group border-l-2 border-[#9DAF91] pl-5 transition-colors hover:border-[#E97869]"
                >
                  <div className="flex items-center gap-3 text-[#292034]">
                    <Icon className="h-4 w-4 text-[#E97869]" />
                    <h4 className="font-editorial text-2xl font-normal text-[#292034]">
                      {craft.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-[#292034]/75">
                    {craft.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectService(craft.title)}
                    className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034] transition group-hover:text-[#E97869]"
                  >
                    <span>Include in Brief</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
