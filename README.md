# RK ÉVÉNTS — By R. Kalyani

**The Premium Editorial Celebration Studio**  
*Where Every Moment Becomes Magical.*

---

## Project Overview

**RK ÉVÉNTS – By R. Kalyani** is a responsive React and Vite web application designed for an architectural event design and production studio specializing in **weddings**, **milestone birthdays**, and **corporate gatherings**.

Built around an editorial **Ivory (`#F6F0E7`)**, **Deep Plum (`#292034`)**, **Celebration Coral (`#E97869`)**, **Lavender (`#B5A5E8`)**, and **Sage (`#9DAF91`)** visual identity, the application pairs `Cormorant Garamond` display typography with `Plus Jakarta Sans` UI copy, alternating light and deep-plum chapters, and strictly unique photography across every section.

---

## Implemented Features

- **Split-Screen Editorial Hero (`HeroSection`)**: Studio introduction, brand tagline, magnetic primary CTA (`PLAN YOUR EVENT`), secondary gallery action (`EXPLORE OUR WORK`), and an architectural arch-framed showcase featuring `/images/wedding-palace.jpg` with smooth hover zoom.
- **Studio Manifesto & Principles (`AboutSection`)**: Deep Plum editorial spread presenting R. Kalyani’s design philosophy, tactile flatlay photography (`/images/about-atelier.jpg`), and three core service principles (`Architectural Proportion`, `Atmospheric Warmth`, `Composed Hospitality`).
- **Three Distinct Event Showcases (`ServicesSection`)**:
  - **Weddings** (`/images/wedding-tablescape.jpg`) — Ivory & Sage botanical arch composition with color-swatch plaque.
  - **Birthdays** (`/images/birthday-soiree.jpg`) — Deep Plum & Celebration Coral sculptural framing.
  - **Corporate Events** (`/images/corporate-gala.jpg`) — Crisp modernist Deep Plum & Lavender architectural staging.
  - Plus a three-column **Atelier Crafts** strip (`Floral Couture & Material Styling`, `Lighting & Acoustic Curation`, `Full Production & Concierge`) wired directly into the booking brief.
- **Asymmetrical Event Gallery & Lightbox (`GallerySection`, `LightboxModal`)**:
  - Displays three unique gallery plates (`/images/hero-venue.jpg`, `/images/birthday-rooftop.jpg`, `/images/corporate-launch.jpg`) with category filtering (`All`, `Weddings`, `Birthdays`, `Corporate`), live category counts, and an editorial curation note.
  - Accessible lightbox modal supporting `Escape` to close, `ArrowLeft` / `ArrowRight` keyboard navigation, environment/palette metadata, and direct inquiry pre-fill.
- **Experience Collections (`PackagesSection`)**: Art-directed monograph spreads (`Atelier Intime`, `Grand Signature`, `Imperial Bespoke`) featuring clear pricing placeholders, inclusion lists, and one-click selection into the booking studio.
- **Interactive Booking Console (`BookingSection`)**:
  - Captures event category pills, customer name, email, phone/WhatsApp, event location, target date, venue architecture, collection tier, budget range, estimated guest count slider (`20–600`), and additional requirements.
  - Updates a sticky **Live Booking Summary (Celebration Brief)** in real time, provides inline validation alerts, and renders a consultation dossier confirmation with a generated reference code (`RK-XXXXXX`).
- **Studio Contact & Correspondence (`ContactSection`)**: Direct studio coordinates, consultation hours, clipboard copy buttons with `aria-live` feedback for email and phone, and a quick correspondence form.
- **Navigation, Accessibility & Motion (`Navbar`, `Footer`, `MagneticButton`, `App`)**:
  - Scroll-reactive fixed navbar with `IntersectionObserver` scroll-spy, `Escape`-enabled mobile drawer, skip-to-content link, and clickable `mailto:` / `tel:` footer links.
  - Respects `prefers-reduced-motion` via Framer Motion’s `<MotionConfig reducedMotion="user">` and `motion-reduce` CSS rules, with lazy-loaded below-the-fold images and explicit dimensions to reduce layout shift.

---

## Technology Stack

- **Framework**: [React](https://react.dev/) (`^19.3.1`) & [Vite](https://vite.dev/) (`^8.4.0`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`^4.3.5`) via `@tailwindcss/vite` + custom editorial CSS tokens in `src/index.css`
- **Animation**: [Framer Motion](https://www.framer.com/motion/) (`^15.0.2`)
- **Icons**: [Lucide React](https://lucide.dev/) (`^1.90.0`)
- **Typography**: Google Fonts — `Cormorant Garamond` & `Plus Jakarta Sans` (loaded in `index.html`)
- **Linting**: [Oxlint](https://oxc.rs/) (`^1.94.0`)
- **Additional Installed Packages in `package.json`**: `three`, `@types/three`, `@react-three/fiber`, and `@react-three/drei` (available in dependencies; not currently bundled into the active production UI)

---

## Folder Structure

```text
RK Events/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/
│       ├── about-atelier.jpg
│       ├── birthday-rooftop.jpg
│       ├── birthday-soiree.jpg
│       ├── corporate-gala.jpg
│       ├── corporate-launch.jpg
│       ├── hero-venue.jpg
│       ├── wedding-palace.jpg
│       └── wedding-tablescape.jpg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── eventsData.js
    └── components/
        ├── layout/
        │   ├── Footer.jsx
        │   └── Navbar.jsx
        ├── sections/
        │   ├── AboutSection.jsx
        │   ├── BookingSection.jsx
        │   ├── ContactSection.jsx
        │   ├── GallerySection.jsx
        │   ├── HeroSection.jsx
        │   ├── PackagesSection.jsx
        │   └── ServicesSection.jsx
        └── ui/
            ├── LightboxModal.jsx
            ├── MagneticButton.jsx
            └── SectionHeader.jsx
```

---

## Installation & Execution Commands

### Prerequisites
- Node.js (v18+ recommended; verified on Node `v24.18.0` and npm `11.18.0`)

### Setup & Commands

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev

# Run Oxlint across the project
npm run lint

# Build optimized production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Future Enhancements

- Connect the **Booking Console** and **Direct Correspondence** forms to a backend API or CRM webhook (e.g., Supabase, Formspree, or custom Node/Express endpoint) for persistent inquiry storage and email confirmations.
- Add an interactive venue-availability calendar and downloadable PDF summary export for the generated *Celebration Brief*.
- Integrate a headless CMS (such as Sanity or Contentful) to manage gallery photography, seasonal palettes, and collection details dynamically.
- Remove unused 3D dependencies from `package.json` if static real photography remains the permanent creative direction.

---

## Studio & Developer Details

- **Brand**: RK ÉVÉNTS — *By R. Kalyani*
- **Studio Email**: `atelier@rkevents.studio`
- **Studio Phone**: `+91 98204 71290`
- **Locations**: Banjara Hills / Jubilee Pavilion, Hyderabad & Mumbai
- **Consultation Hours**: Tuesday – Sunday, 10:30 AM – 7:30 PM (by appointment)
