import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import {
  BUDGET_RANGES,
  EVENT_TYPES,
  PACKAGES,
  VENUE_SETTINGS,
} from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionHeader } from '../ui/SectionHeader'

export function BookingSection({
  selectedEventType,
  onEventTypeChange,
  selectedPackage,
  onPackageChange,
  selectedDiscipline,
  submittedDossier,
  onSubmitDossier,
  onResetDossier,
}) {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    venueSetting: VENUE_SETTINGS[0],
    eventDate: '',
    guestCount: 150,
    budgetRange: BUDGET_RANGES[1],
    visionNotes: '',
  })
  const [validationError, setValidationError] = useState('')

  const handleChange = (field, value) => {
    if (validationError) setValidationError('')
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formState.fullName.trim()) {
      setValidationError('Please enter your name so we can personalize your consultation brief.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setValidationError('Please enter a valid email address.')
      return
    }
    if (formState.phone.trim().length < 7) {
      setValidationError('Please provide a reachable phone or WhatsApp number.')
      return
    }
    if (!formState.location.trim()) {
      setValidationError('Please enter your preferred event city or venue location.')
      return
    }

    const referenceCode = `RK-${Math.floor(100000 + Math.random() * 900000)}`
    onSubmitDossier({
      ...formState,
      eventType: selectedEventType,
      packageName: selectedPackage,
      discipline: selectedDiscipline,
      referenceCode,
    })
  }

  return (
    <section
      id="booking"
      className="atelier-seam relative overflow-hidden bg-[#F6F0E7] px-4 py-24 text-[#292034] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          theme="light"
          eyebrow="Book an Event"
          title="Begin Planning Your Celebration"
          subtitle="Share your event details below. Your live booking summary updates immediately as you configure your brief."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
          {/* Left: Live Booking Summary */}
          <motion.aside
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="bg-[#292034] p-7 text-[#F6F0E7] shadow-xl shadow-[#292034]/12 sm:p-9 lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between border-b border-[#F6F0E7]/15 pb-5">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#9DAF91]">
                  Live Booking Summary
                </span>
                <h3 className="font-editorial mt-1 text-3xl text-[#F6F0E7]">
                  Celebration Brief
                </h3>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F0E7]/10 text-[#E97869]">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <dl className="mt-6 space-y-3.5 text-sm">
              <div className="flex items-center justify-between border-b border-[#F6F0E7]/12 pb-3">
                <dt className="text-[11px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                  Category
                </dt>
                <dd className="font-semibold text-[#E97869]">{selectedEventType}</dd>
              </div>

              <div className="flex items-center justify-between border-b border-[#F6F0E7]/12 pb-3">
                <dt className="text-[11px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                  Collection
                </dt>
                <dd className="font-medium text-[#B5A5E8]">{selectedPackage}</dd>
              </div>

              {selectedDiscipline && (
                <div className="flex items-center justify-between gap-4 border-b border-[#F6F0E7]/12 pb-3">
                  <dt className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                    <Compass className="h-3.5 w-3.5 text-[#9DAF91]" />
                    <span>Focus</span>
                  </dt>
                  <dd className="text-right text-xs font-medium text-[#F6F0E7]">
                    {selectedDiscipline}
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 border-b border-[#F6F0E7]/12 pb-3">
                <dt className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                  <MapPin className="h-3.5 w-3.5 text-[#E97869]" />
                  <span>Location</span>
                </dt>
                <dd className="text-right font-light text-[#F6F0E7]/90">
                  {formState.location.trim() || 'City / Venue Pending'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 border-b border-[#F6F0E7]/12 pb-3">
                <dt className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                  <Wallet className="h-3.5 w-3.5 text-[#B5A5E8]" />
                  <span>Budget Range</span>
                </dt>
                <dd className="text-right text-xs font-light text-[#F6F0E7]/90">
                  {formState.budgetRange}
                </dd>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="border border-[#F6F0E7]/14 bg-[#342842] p-4">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                    <Users className="h-3.5 w-3.5 text-[#9DAF91]" />
                    <span>Guests</span>
                  </dt>
                  <dd className="font-editorial mt-1 text-2xl text-[#F6F0E7]">
                    {formState.guestCount}
                  </dd>
                </div>

                <div className="border border-[#F6F0E7]/14 bg-[#342842] p-4">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#F6F0E7]/60">
                    <Calendar className="h-3.5 w-3.5 text-[#E97869]" />
                    <span>Date</span>
                  </dt>
                  <dd className="font-editorial mt-1 text-xl text-[#F6F0E7]">
                    {formState.eventDate || 'Flexible'}
                  </dd>
                </div>
              </div>
            </dl>

            <p className="mt-6 border-l-2 border-[#9DAF91] pl-4 text-xs leading-relaxed font-light text-[#F6F0E7]/78">
              Following your request, R. Kalyani’s studio prepares a personalized moodboard and
              introductory planning call.
            </p>
          </motion.aside>

          {/* Right: Clean Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="border border-[#292034]/14 bg-[#FAF7F2] p-7 sm:p-10"
          >
            {submittedDossier ? (
              <div aria-live="polite" className="py-6 text-center sm:py-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#292034] text-[#E97869]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <span className="mt-6 inline-block rounded-full bg-[#9DAF91]/35 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#292034]">
                  Consultation Brief Prepared · {submittedDossier.referenceCode}
                </span>
                <h3 className="font-editorial mt-4 text-4xl font-normal text-[#292034]">
                  Thank You, {submittedDossier.fullName}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed font-light text-[#292034]/78">
                  Your inquiry for a <strong>{submittedDossier.eventType}</strong> in{' '}
                  <strong>{submittedDossier.location}</strong> under{' '}
                  <strong>{submittedDossier.packageName}</strong> ({submittedDossier.guestCount}{' '}
                  guests) has been prepared.
                </p>

                <div className="mx-auto mt-7 max-w-md border border-[#292034]/12 bg-[#F6F0E7] p-5 text-left text-xs text-[#292034]/82">
                  <p>
                    <strong className="font-semibold text-[#292034]">Contact:</strong>{' '}
                    {submittedDossier.email} · {submittedDossier.phone}
                  </p>
                  <p className="mt-1.5">
                    <strong className="font-semibold text-[#292034]">Venue Setting:</strong>{' '}
                    {submittedDossier.venueSetting}
                  </p>
                  <p className="mt-1.5">
                    <strong className="font-semibold text-[#292034]">Budget Range:</strong>{' '}
                    {submittedDossier.budgetRange}
                  </p>
                  {submittedDossier.eventDate && (
                    <p className="mt-1.5">
                      <strong className="font-semibold text-[#292034]">Event Date:</strong>{' '}
                      {submittedDossier.eventDate}
                    </p>
                  )}
                  {submittedDossier.visionNotes && (
                    <p className="mt-1.5">
                      <strong className="font-semibold text-[#292034]">
                        Additional Requirements:
                      </strong>{' '}
                      {submittedDossier.visionNotes}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onResetDossier}
                  className="mt-8 rounded-full bg-[#292034] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  Edit or Submit Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {validationError && (
                  <div
                    role="alert"
                    className="flex items-center gap-3 border border-[#E97869] bg-[#E97869]/15 px-4 py-3 text-xs font-medium text-[#292034]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#E97869]" />
                    <span>{validationError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75">
                    01 · Event Category
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {EVENT_TYPES.map((type) => {
                      const active = selectedEventType === type
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onEventTypeChange(type)}
                          className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                            active
                              ? 'bg-[#292034] text-[#F6F0E7]'
                              : 'border border-[#292034]/18 bg-[#F6F0E7] text-[#292034]/80 hover:border-[#292034]'
                          }`}
                        >
                          {type}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      02 · Customer Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="Ananya Sharma"
                      value={formState.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      03 · Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      placeholder="ananya@domain.com"
                      value={formState.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      04 · Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formState.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      05 · Event Location *
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      required
                      placeholder="Hyderabad, Udaipur, Mumbai..."
                      value={formState.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      06 · Event Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={formState.eventDate}
                      onChange={(e) => handleChange('eventDate', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] [color-scheme:light] focus:border-[#292034] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-venue"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      07 · Venue Architecture
                    </label>
                    <select
                      id="booking-venue"
                      value={formState.venueSetting}
                      onChange={(e) => handleChange('venueSetting', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] focus:border-[#292034] focus:outline-none"
                    >
                      {VENUE_SETTINGS.map((setting) => (
                        <option key={setting} value={setting}>
                          {setting}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      08 · Experience Collection
                    </label>
                    <select
                      id="booking-package"
                      value={selectedPackage}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] focus:border-[#292034] focus:outline-none"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.tier} · {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-budget"
                      className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      09 · Budget Range
                    </label>
                    <select
                      id="booking-budget"
                      value={formState.budgetRange}
                      onChange={(e) => handleChange('budgetRange', e.target.value)}
                      className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] focus:border-[#292034] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="booking-guests"
                      className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                    >
                      10 · Estimated Guest Count
                    </label>
                    <span className="font-editorial text-2xl font-medium text-[#292034]">
                      {formState.guestCount} Guests
                    </span>
                  </div>
                  <input
                    id="booking-guests"
                    type="range"
                    min={20}
                    max={600}
                    step={10}
                    value={formState.guestCount}
                    onChange={(e) => handleChange('guestCount', Number(e.target.value))}
                    className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#292034]/15 accent-[#E97869]"
                  />
                  <div className="mt-1.5 flex justify-between text-[10px] tracking-wider uppercase text-[#292034]/55">
                    <span>20 Intimate</span>
                    <span>300 Signature</span>
                    <span>600+ Grand</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                  >
                    11 · Additional Requirements
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Share your preferred color palette, floral wishes, or celebration schedule..."
                    value={formState.visionNotes}
                    onChange={(e) => handleChange('visionNotes', e.target.value)}
                    className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full rounded-full bg-[#292034] px-8 py-4 text-xs font-semibold tracking-[0.24em] uppercase text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  Request Private Consultation
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
