import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/eventsData'
import { LightboxModal } from '../ui/LightboxModal'
import { SectionHeader } from '../ui/SectionHeader'

export function GallerySection({ onBookFromGallery }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const selectedIndex = useMemo(() => {
    if (!selectedItem) return -1
    return filteredItems.findIndex((item) => item.id === selectedItem.id)
  }, [filteredItems, selectedItem])

  const handleStepLightbox = (direction) => {
    if (filteredItems.length === 0 || selectedIndex < 0) return
    const nextIdx = (selectedIndex + direction + filteredItems.length) % filteredItems.length
    setSelectedItem(filteredItems[nextIdx])
  }

  return (
    <section
      id="gallery"
      className="atelier-seam relative overflow-hidden bg-[#EDE7DD] px-4 py-24 text-[#292034] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            theme="light"
            eyebrow="Event Gallery"
            title="Curated Moments Across Light & Space"
            subtitle="Three signature photographs from our portfolio—each presented in its own asymmetrical frame with zero repetition across sections."
          />

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              const count =
                category === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase transition ${
                    isSelected
                      ? 'text-[#F6F0E7]'
                      : 'border border-[#292034]/18 bg-[#F6F0E7] text-[#292034]/80 hover:border-[#292034]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-[#292034]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {category} <span className="opacity-65">({count})</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Photography Grid */}
        <motion.div
          layout
          className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const spanClass =
                activeCategory === 'All'
                  ? idx === 0
                    ? 'lg:col-span-7'
                    : idx === 1
                      ? 'lg:col-span-5 lg:mt-14'
                      : 'lg:col-span-8'
                  : 'sm:col-span-2 lg:col-span-8'

              const heightClass =
                activeCategory === 'All' && idx === 1
                  ? 'h-[300px] sm:h-[340px] lg:h-[360px]'
                  : 'h-[300px] sm:h-[380px] lg:h-[430px]'

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={spanClass}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group block w-full text-left focus:outline-none"
                  >
                    <div className="relative overflow-hidden border border-[#292034]/12 bg-[#292034]">
                      <div className={`relative w-full overflow-hidden ${heightClass}`}>
                        <img
                          src={item.image}
                          alt={item.title}
                          width={1200}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />

                        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                          <span className="bg-[#292034]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#F6F0E7]">
                            {item.plateNumber} · {item.category}
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F0E7]/95 text-[#292034] shadow-md transition group-hover:bg-[#E97869]">
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-2 border-b border-[#292034]/14 pb-4 sm:flex-row sm:items-end">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#292034]/60">
                          {item.setting}
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-medium text-[#292034] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 max-w-xl text-xs leading-relaxed font-light text-[#292034]/75 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034] transition group-hover:text-[#E97869]">
                        View Plate →
                      </span>
                    </div>
                  </button>
                </motion.article>
              )
            })}

            {/* Pure Typographic Archive Note Balancing the Asymmetrical Grid */}
            <motion.aside
              layout
              key="archive-note"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-between border border-[#292034]/15 bg-[#F6F0E7] p-8 sm:col-span-2 lg:col-span-4 lg:p-10"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E97869]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B5A5E8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9DAF91]" />
                </div>
                <p className="mt-6 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#292034]/60">
                  Editorial Curation Note
                </p>
                <h3 className="font-editorial mt-2 text-3xl leading-tight font-normal text-[#292034]">
                  Every Event Is Composed Once
                </h3>
                <p className="mt-4 text-sm leading-relaxed font-light text-[#292034]/75">
                  Click any gallery plate to inspect full environmental details, material palettes,
                  and keyboard-navigable photography—or translate an aesthetic directly into your
                  event brief.
                </p>
              </div>

              <div className="mt-8 border-t border-[#292034]/12 pt-5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/70">
                Weddings · Birthdays · Corporate
              </div>
            </motion.aside>
          </AnimatePresence>
        </motion.div>
      </div>

      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onPrev={() => handleStepLightbox(-1)}
        onNext={() => handleStepLightbox(1)}
        onBookCategory={(category) => {
          setSelectedItem(null)
          onBookFromGallery(category)
        }}
      />
    </section>
  )
}
