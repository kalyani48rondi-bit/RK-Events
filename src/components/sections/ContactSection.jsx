import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { CONTACT_DETAILS } from '../../data/eventsData'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionHeader } from '../ui/SectionHeader'

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState(null)
  const [quickSent, setQuickSent] = useState(false)
  const [messageForm, setMessageForm] = useState({ name: '', email: '', message: '' })

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard?.writeText(text)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const handleQuickSubmit = (e) => {
    e.preventDefault()
    setQuickSent(true)
    setMessageForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="atelier-seam relative overflow-hidden bg-[#292034] px-4 py-24 text-[#F6F0E7] sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          theme="dark"
          eyebrow="Contact Us"
          title="Connect With Our Event Atelier"
          subtitle="Private consultations are hosted in person and virtually for clients planning weddings, birthdays, and corporate gatherings."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between border border-[#F6F0E7]/15 bg-[#332840] p-8 sm:p-10"
          >
            <div>
              <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#E97869]">
                Direct Channels
              </span>
              <h3 className="font-editorial mt-2 text-4xl font-normal text-[#F6F0E7]">
                {CONTACT_DETAILS.brand} Studio
              </h3>
              <p className="mt-1 text-xs tracking-[0.22em] uppercase text-[#9DAF91]">
                {CONTACT_DETAILS.founder} · {CONTACT_DETAILS.tagline}
              </p>

              <div className="mt-8 divide-y divide-[#F6F0E7]/12 border-y border-[#F6F0E7]/12">
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-4 w-4 text-[#B5A5E8]" />
                    <div>
                      <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F6F0E7]/55">
                        Email Concierge
                      </span>
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}`}
                        className="text-sm text-[#F6F0E7] transition hover:text-[#E97869]"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', CONTACT_DETAILS.email)}
                    aria-label="Copy email address"
                    aria-live="polite"
                    className="rounded-full border border-[#F6F0E7]/25 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F6F0E7] transition hover:border-[#E97869] hover:bg-[#E97869] hover:text-[#292034]"
                  >
                    {copiedKey === 'email' ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3 w-3" /> Copied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3 w-3" /> Copy
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3.5">
                    <Phone className="h-4 w-4 text-[#E97869]" />
                    <div>
                      <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F6F0E7]/55">
                        Private Line
                      </span>
                      <a
                        href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
                        className="text-sm text-[#F6F0E7] transition hover:text-[#E97869]"
                      >
                        {CONTACT_DETAILS.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', CONTACT_DETAILS.phone)}
                    aria-label="Copy phone number"
                    aria-live="polite"
                    className="rounded-full border border-[#F6F0E7]/25 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F6F0E7] transition hover:border-[#E97869] hover:bg-[#E97869] hover:text-[#292034]"
                  >
                    {copiedKey === 'phone' ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3 w-3" /> Copied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3 w-3" /> Copy
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9DAF91]" />
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F6F0E7]/55">
                      Design Salons
                    </span>
                    <p className="mt-0.5 text-sm leading-relaxed font-light text-[#F6F0E7]/88">
                      {CONTACT_DETAILS.studioAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#B5A5E8]" />
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F6F0E7]/55">
                      Consultation Hours
                    </span>
                    <p className="mt-0.5 text-sm leading-relaxed font-light text-[#F6F0E7]/88">
                      {CONTACT_DETAILS.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="bg-[#F6F0E7] p-8 text-[#292034] sm:p-10"
          >
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#E97869]">
              Direct Correspondence
            </span>
            <h3 className="font-editorial mt-2 text-3xl font-normal text-[#292034] sm:text-4xl">
              Send a Note to R. Kalyani’s Desk
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-light text-[#292034]/75">
              For venue walkthroughs, vendor collaborations, or press inquiries, send us a direct
              note below.
            </p>

            {quickSent ? (
              <div
                aria-live="polite"
                className="mt-8 border border-[#9DAF91] bg-[#9DAF91]/20 p-7 text-center"
              >
                <p className="font-editorial text-2xl text-[#292034]">
                  Message Prepared for Our Desk
                </p>
                <p className="mt-2 text-xs leading-relaxed font-light text-[#292034]/78">
                  Thank you for writing to RK ÉVÉNTS. Our studio coordinates all correspondence
                  during consultation hours.
                </p>
                <button
                  type="button"
                  onClick={() => setQuickSent(false)}
                  className="mt-5 rounded-full bg-[#292034] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Vikramaditya Rao"
                    value={messageForm.name}
                    onChange={(e) =>
                      setMessageForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="vikram@company.com"
                    value={messageForm.email}
                    onChange={(e) =>
                      setMessageForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#292034]/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="How may our studio assist you?"
                    value={messageForm.message}
                    onChange={(e) =>
                      setMessageForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#292034]/20 bg-white px-4 py-3 text-sm text-[#292034] placeholder-[#292034]/40 focus:border-[#292034] focus:outline-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#292034] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#F6F0E7] transition hover:bg-[#E97869] hover:text-[#292034]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Deliver Message</span>
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
