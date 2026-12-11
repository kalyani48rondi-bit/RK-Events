export const BRAND_INFO = {
  name: 'RK ÉVÉNTS',
  founder: 'By R. Kalyani',
  tagline: 'Where Every Moment Becomes Magical.',
  studioLabel: 'EVENT DESIGN STUDIO',
  creativeDirection: 'The Premium Editorial Celebration Studio',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Studio' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'booking', label: 'Book Event' },
  { id: 'contact', label: 'Contact' },
]

export const ATELIER_PILLARS = [
  {
    number: '01',
    title: 'Architectural Proportion',
    description:
      'Every celebration begins with physical harmony—framing arches, floral sculpture, sightlines, and draped linens to suit the venue’s natural architecture.',
  },
  {
    number: '02',
    title: 'Atmospheric Warmth',
    description:
      'Layered candlelight, evening washes, and acoustic balance guide guests naturally from intimate arrival to joyful celebration.',
  },
  {
    number: '03',
    title: 'Composed Hospitality',
    description:
      'R. Kalyani and her production leads choreograph every cue, table setting, and guest transition with calm precision.',
  },
]

export const EVENT_SHOWCASES = [
  {
    id: 'weddings',
    code: '01',
    name: 'Weddings',
    bookingType: 'Luxury Wedding',
    eyebrow: 'Weddings · Romantic Floral Architecture',
    headline: 'Candlelit Tablescapes, Botanicals & Timeless Grace',
    description:
      'Multi-day matrimonial celebrations composed with tall brass candelabras, lush garden florals, tailored linens, and intimate reception dining.',
    image: '/images/wedding-tablescape.jpg',
    imageAlt: 'Candlelit wedding reception tablescape with tall brass candelabras and white florals',
    paletteSwatches: ['#F6F0E7', '#9DAF91', '#292034'],
    paletteLabel: 'Ivory · Sage · Warm Candlelight',
    deliverables: [
      'Ceremonial mandap & architectural arch styling',
      'Bespoke floral runners, candelabras & fine tableware',
      'Multi-day guest hospitality & timeline direction',
    ],
  },
  {
    id: 'birthdays',
    code: '02',
    name: 'Birthdays',
    bookingType: 'Milestone Birthday',
    eyebrow: 'Birthdays · Celebratory Installations',
    headline: 'Conservatory Soirées, Coupe Towers & Luminous Joy',
    description:
      'Playful yet sophisticated milestone celebrations featuring sculptural bar installations, glowing crystal towers, and vibrant evening atmospheres.',
    image: '/images/birthday-soiree.jpg',
    imageAlt: 'Glass conservatory milestone birthday celebration with crystal champagne coupe tower',
    paletteSwatches: ['#E97869', '#B5A5E8', '#292034'],
    paletteLabel: 'Celebration Coral · Lavender · Deep Plum',
    deliverables: [
      'Custom bar architecture & crystal champagne displays',
      'Conservatory lounge styling & geometric lighting',
      'Live acoustic ensembles & curated guest pacing',
    ],
  },
  {
    id: 'corporate',
    code: '03',
    name: 'Corporate Events',
    bookingType: 'Corporate Gala',
    eyebrow: 'Corporate Events · Modern Architectural Staging',
    headline: 'Executive Galas, Disciplined Light & Brand Presence',
    description:
      'Commanding architectural halls, vertical lighting arrays, tailored banquet rounds, and composed hospitality built for executive summits and brand unveilings.',
    image: '/images/corporate-gala.jpg',
    imageAlt: 'Modernist corporate gala dinner inside an architectural colonnade hall',
    paletteSwatches: ['#292034', '#B5A5E8', '#F6F0E7'],
    paletteLabel: 'Deep Plum · Lavender · Porcelain Ivory',
    deliverables: [
      'Stage architecture & directional ambient lighting',
      'Executive reception environments & VIP hospitality',
      'Seamless registration & gala evening choreography',
    ],
  },
]

export const ATELIER_CRAFTS = [
  {
    id: 'scenography',
    iconName: 'Compass',
    title: 'Floral Couture & Material Styling',
    description:
      'Tactile material curation uniting botanicals, handmade cotton stationery, silk textiles, and artisanal tableware.',
  },
  {
    id: 'lighting',
    iconName: 'LampCeiling',
    title: 'Lighting & Acoustic Curation',
    description:
      'Evening light transitions, taper candlelight, reflective accents, and balanced room acoustics.',
  },
  {
    id: 'concierge',
    iconName: 'Gem',
    title: 'Full Production & Concierge',
    description:
      'Single-point stewardship covering vendor coordination, rehearsals, and calm on-site direction.',
  },
]

export const GALLERY_CATEGORIES = ['All', 'Weddings', 'Birthdays', 'Corporate']

/* Strictly 3 unique photographs not used in Hero, About, or Services */
export const GALLERY_ITEMS = [
  {
    id: 'grand-marble-ballroom',
    plateNumber: 'Plate 01',
    title: 'The Grand Candlelit Ballroom',
    category: 'Weddings',
    setting: 'Coffered Heritage Hall',
    palette: 'Silk Linens, Chandeliers & Ivory Florals',
    image: '/images/hero-venue.jpg',
    description:
      'Twin silk-draped banquet tables framed by dark marble columns, tall taper candles, and a sculptural floral arch beneath crystal chandeliers.',
  },
  {
    id: 'golden-hour-rooftop',
    plateNumber: 'Plate 02',
    title: 'Dusk Travertine Supper',
    category: 'Birthdays',
    setting: 'Private Skyline Terrace',
    palette: 'Honed Travertine, Cream Linen & Golden Hour',
    image: '/images/birthday-rooftop.jpg',
    description:
      'An intimate long-table milestone dinner suspended above the evening skyline with warm pendant globes and sculpted white botanicals.',
  },
  {
    id: 'onyx-brand-unveiling',
    plateNumber: 'Plate 03',
    title: 'Backlit Onyx Lounge Reception',
    category: 'Corporate',
    setting: 'Private Gallery Salon',
    palette: 'Warm Onyx, Brushed Metal & Bouclé',
    image: '/images/corporate-launch.jpg',
    description:
      'A sculpted curved bar backed by illuminated onyx panels and tailored bouclé lounge groupings designed for an executive reception.',
  },
]

export const PACKAGES = [
  {
    id: 'atelier-intime',
    roman: 'I',
    tier: 'Collection I',
    name: 'Atelier Intime',
    pricePlaceholder: 'Pricing Placeholder · Intimate Tier',
    investmentNote: 'Custom estimate prepared following your consultation brief',
    accentColor: '#9DAF91',
    idealFor: 'Intimate milestones, private suppers & boutique receptions (up to ~80 guests)',
    featured: false,
    inclusions: [
      'Creative direction & bespoke moodboard by R. Kalyani',
      'Custom tablescape, floral styling & linen curation',
      'Ambient candlelight & evening venue illumination',
      'Dedicated event director & timeline choreography',
      'Curated hospitality & acoustic ensemble coordination',
    ],
  },
  {
    id: 'grand-signature',
    roman: 'II',
    tier: 'Collection II',
    name: 'Grand Signature',
    pricePlaceholder: 'Pricing Placeholder · Signature Tier',
    investmentNote: 'Full spatial & production proposal tailored to venue scale',
    accentColor: '#E97869',
    idealFor: 'Full-scale weddings, milestone galas & corporate evenings (~80–300 guests)',
    featured: true,
    inclusions: [
      'Spatial floorplanning & architectural venue layout',
      'Bespoke floral arches, draped textiles & stage design',
      'Full technical AV, sound & evening lighting cues',
      'Stationery guidance, guest concierge & lounge styling',
      'Dedicated on-site production & backstage cue team',
    ],
  },
  {
    id: 'imperial-bespoke',
    roman: 'III',
    tier: 'Collection III',
    name: 'Imperial Bespoke',
    pricePlaceholder: 'Pricing Placeholder · Custom Proposal',
    investmentNote: 'Tailored multi-day architectural commission',
    accentColor: '#B5A5E8',
    idealFor: 'Multi-day destination celebrations, estate buyouts & flagship summits',
    featured: false,
    inclusions: [
      'End-to-end multi-day creative & spatial direction',
      'Custom-built pavilions, bars & immersive environments',
      'Guest travel logistics, hospitality & artist management',
      'Dedicated senior producers across every ceremonial zone',
      'Bespoke sensory design, dining styling & full rehearsals',
    ],
  },
]

export const EVENT_TYPES = [
  'Luxury Wedding',
  'Milestone Birthday',
  'Corporate Gala',
  'Brand Launch',
  'Private Soirée',
]

export const BUDGET_RANGES = [
  'Placeholder Tier A — Intimate Scale',
  'Placeholder Tier B — Signature Scale',
  'Placeholder Tier C — Grand Production',
  'Bespoke / To Be Discussed in Consultation',
]

export const VENUE_SETTINGS = [
  'Heritage Palace / Courtyard',
  'Grand Ballroom',
  'Private Conservatory / Rooftop',
  'Modernist Architectural Hall',
  'Destination Estate',
]

export const CONTACT_DETAILS = {
  brand: 'RK ÉVÉNTS',
  founder: 'By R. Kalyani',
  tagline: 'Where Every Moment Becomes Magical.',
  email: 'atelier@rkevents.studio',
  phone: '+91 98204 71290',
  studioAddress: 'Level 4, The Heritage Courtyard, Banjara Hills / Jubilee Pavilion, Hyderabad & Mumbai',
  hours: 'Tuesday – Sunday · 10:30 AM – 7:30 PM (Private Consultations by Appointment)',
}
