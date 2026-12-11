import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { PACKAGES } from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionHeader } from '../ui/SectionHeader'

export function PackagesSection({ selectedPackage, onSelectPackage }) {
  return (
    <section
      id="packages"
      className="atelier-seam relative overflow-hidden bg-[#292034] px-4 py-24 text-[#F6F0E7] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          theme="dark"
          eyebrow="Experience Collections"
          title="Editorial Frameworks Tailored to Scale"
          subtitle="Every commission is shaped around your guest list, venue setting, and design vision. Select a framework below to configure your booking brief."
        />

        <div className="mt-16 space-y-8">
          {PACKAGES.map((pkg, idx) => {
            const isSelected = selectedPackage === pkg.name
            const isFeatured = pkg.featured

            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className={`relative overflow-hidden transition-all duration-300 ${
                  isFeatured
                    ? 'bg-[#F6F0E7] text-[#292034]'
                    : 'border border-[#F6F0E7]/15 bg-[#332840] text-[#F6F0E7]'
                } ${isSelected ? 'ring-2 ring-[#E97869]' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ backgroundColor: pkg.accentColor }}
                />

                <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.85fr_1.35fr_0.8fr] lg:items-center lg:gap-10 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="font-editorial text-4xl leading-none font-normal"
                        style={{ color: isFeatured ? '#E97869' : pkg.accentColor }}
                      >
                        {pkg.roman}
                      </span>
                      <span
                        className={`text-[10px] font-semibold tracking-[0.26em] uppercase ${
                          isFeatured ? 'text-[#292034]/65' : 'text-[#F6F0E7]/65'
                        }`}
                      >
                        {pkg.tier}
                      </span>
                      {isFeatured && (
                        <span className="rounded-full bg-[#292034] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F6F0E7]">
                          Studio Signature
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-4 text-4xl leading-tight font-normal sm:text-5xl">
                      {pkg.name}
                    </h3>

                    <p
                      className={`mt-4 text-xs leading-relaxed font-light sm:text-sm ${
                        isFeatured ? 'text-[#292034]/75' : 'text-[#F6F0E7]/75'
                      }`}
                    >
                      {pkg.idealFor}
                    </p>
                  </div>

                  <div
                    className={`border-y py-6 lg:border-x lg:border-y-0 lg:px-10 lg:py-2 ${
                      isFeatured ? 'border-[#292034]/12' : 'border-[#F6F0E7]/14'
                    }`}
                  >
                    <p
                      className={`mb-4 text-[10px] font-semibold tracking-[0.24em] uppercase ${
                        isFeatured ? 'text-[#292034]/60' : 'text-[#9DAF91]'
                      }`}
                    >
                      Included Studio Direction
                    </p>
                    <ul className="space-y-3">
                      {pkg.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className={`flex items-start gap-3 text-sm font-light ${
                            isFeatured ? 'text-[#292034]/86' : 'text-[#F6F0E7]/86'
                          }`}
                        >
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: isFeatured ? '#292034' : pkg.accentColor,
                              color: isFeatured ? '#F6F0E7' : '#292034',
                            }}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-6 lg:items-end lg:text-right">
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E97869]">
                        Investment Scope
                      </span>
                      <p className="font-editorial mt-2 text-2xl font-medium sm:text-3xl">
                        {pkg.pricePlaceholder}
                      </p>
                      <p
                        className={`mt-1.5 text-xs font-light ${
                          isFeatured ? 'text-[#292034]/68' : 'text-[#F6F0E7]/68'
                        }`}
                      >
                        {pkg.investmentNote}
                      </p>
                    </div>

                    <MagneticButton
                      onClick={() => onSelectPackage(pkg.name)}
                      className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase transition lg:w-auto ${
                        isFeatured
                          ? 'bg-[#292034] text-[#F6F0E7] hover:bg-[#E97869] hover:text-[#292034]'
                          : 'bg-[#F6F0E7] text-[#292034] hover:bg-[#E97869]'
                      }`}
                    >
                      <span>{isSelected ? 'Selected in Brief' : `Select ${pkg.name}`}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
