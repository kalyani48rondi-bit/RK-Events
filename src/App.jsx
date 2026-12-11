import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { BookingSection } from './components/sections/BookingSection'
import { ContactSection } from './components/sections/ContactSection'
import { GallerySection } from './components/sections/GallerySection'
import { HeroSection } from './components/sections/HeroSection'
import { PackagesSection } from './components/sections/PackagesSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { NAV_LINKS } from './data/eventsData'

const GALLERY_TO_EVENT_TYPE = {
  Weddings: 'Luxury Wedding',
  Birthdays: 'Milestone Birthday',
  Corporate: 'Corporate Gala',
}

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedEventType, setSelectedEventType] = useState('Luxury Wedding')
  const [selectedPackage, setSelectedPackage] = useState('Grand Signature')
  const [selectedDiscipline, setSelectedDiscipline] = useState('')
  const [submittedDossier, setSubmittedDossier] = useState(null)

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((item) => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    )

    ids.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  const handleSelectService = useCallback(
    (selection) => {
      if (
        selection === 'Luxury Wedding' ||
        selection === 'Milestone Birthday' ||
        selection === 'Corporate Gala'
      ) {
        setSelectedEventType(selection)
      }
      setSelectedDiscipline(selection)
      setSubmittedDossier(null)
      scrollToSection('booking')
    },
    [scrollToSection]
  )

  const handleBookFromGallery = useCallback(
    (category) => {
      const mapped = GALLERY_TO_EVENT_TYPE[category]
      if (mapped) setSelectedEventType(mapped)
      setSubmittedDossier(null)
      scrollToSection('booking')
    },
    [scrollToSection]
  )

  const handleSelectPackage = useCallback(
    (packageName) => {
      setSelectedPackage(packageName)
      setSubmittedDossier(null)
      scrollToSection('booking')
    },
    [scrollToSection]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F0E7] text-[#292034]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#E97869] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-[0.2em] focus:uppercase focus:text-[#292034]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main id="main-content">
          <HeroSection onNavigate={scrollToSection} />
          <AboutSection onNavigate={scrollToSection} />
          <ServicesSection onSelectService={handleSelectService} />
          <GallerySection onBookFromGallery={handleBookFromGallery} />
          <PackagesSection
            selectedPackage={selectedPackage}
            onSelectPackage={handleSelectPackage}
          />
          <BookingSection
            selectedEventType={selectedEventType}
            onEventTypeChange={setSelectedEventType}
            selectedPackage={selectedPackage}
            onPackageChange={setSelectedPackage}
            selectedDiscipline={selectedDiscipline}
            submittedDossier={submittedDossier}
            onSubmitDossier={setSubmittedDossier}
            onResetDossier={() => setSubmittedDossier(null)}
          />
          <ContactSection />
        </main>

        <Footer onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  )
}

export default App
