import { ArrowUp } from 'lucide-react'
import { BRAND_INFO, CONTACT_DETAILS, NAV_LINKS } from '../../data/eventsData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#F6F0E7]/12 bg-[#1E1726] px-4 py-14 text-[#F6F0E7] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:items-start">
          <div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F0E7]/25 bg-[#292034]">
                <span className="font-editorial text-xl tracking-wider text-[#F6F0E7]">RK</span>
              </div>
              <div>
                <p className="font-editorial text-2xl tracking-[0.14em] text-[#F6F0E7]">
                  {BRAND_INFO.name}
                </p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#9DAF91]">
                  {BRAND_INFO.founder}
                </p>
              </div>
            </div>
            <p className="font-editorial mt-4 text-xl italic text-[#E97869]">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed font-light text-[#F6F0E7]/72">
              {BRAND_INFO.creativeDirection} — bespoke event design and production for weddings,
              milestone birthdays, and corporate gatherings.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B5A5E8]">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F6F0E7]/78">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition hover:text-[#E97869]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E97869]">
              Studio Desk
            </p>
            <div className="mt-4 space-y-2 text-sm font-light text-[#F6F0E7]/78">
              <p>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="transition hover:text-[#B5A5E8]"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="transition hover:text-[#B5A5E8]"
                >
                  {CONTACT_DETAILS.phone}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[#F6F0E7]/58">
                {CONTACT_DETAILS.studioAddress}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F6F0E7]/12 pt-8 text-xs text-[#F6F0E7]/55 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {BRAND_INFO.name} — {BRAND_INFO.founder}. {BRAND_INFO.creativeDirection}.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 rounded-full border border-[#F6F0E7]/25 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F6F0E7] transition hover:border-[#E97869] hover:bg-[#E97869] hover:text-[#292034]"
          >
            <span>Return to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
