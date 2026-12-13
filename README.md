# Moniq

Moniq is a modern Nigerian-inspired fintech/banking SaaS platform focused on premium UI/UX, scalable frontend architecture, responsive engineering, and enterprise-level design systems.

**This is NOT a real banking platform.** It is a frontend-focused portfolio and learning project designed to simulate a world-class fintech experience while helping me grow as a frontend engineer.

> Concept disclaimer: every figure, testimonial, regulatory badge (CBN, NDIC, ISO) and partner bank name on the site is an illustrative placeholder. Moniq is not licensed, insured, or affiliated with any bank shown.

Plans and decisions that are not built yet live in [ROADMAP.md](./ROADMAP.md).

---

## Status

The marketing landing page is built, responsive, and interactive. It is being polished before any new pages are started.

| Area | State |
|---|---|
| Landing page (14 content sections, navbar, footer) | Built |
| Interactive features (send-money demo, fee calculator, clickable phone, waitlist form) | Built |
| Design system (tokens, typography, shadows) | Built |
| Component library (Button, Badge, Card, Logo, Toast, ScrollProgress, SectionHeader) | Built |
| Link and anchor integrity | Built |
| Favicon, share previews, accessibility audit | Planned |
| Auth pages, dashboard UI, routing | Not started |

---

## Tech Stack

| Tool | Role |
|---|---|
| React | Component architecture |
| TypeScript | Strict type safety |
| Vite | Dev server and build tool |
| Tailwind CSS v4 | Styling, CSS-first config via `@theme {}` |
| Framer Motion | Animation |
| Lucide React | Icons |

Tailwind v4 note: there is no `tailwind.config.js` and no PostCSS setup. Design tokens live in `src/index.css` and the `@tailwindcss/vite` plugin handles the rest.

---

## What Is Built

**Interactive features**
- **Send-money demo** in the hero: pick a bank, type a 10-digit account number and an amount, with validation, formatted naira input and a fake send. Nothing is sent or stored.
- **Fee calculator**: a slider for transfers per month that animates the yearly cost at a typical bank against Moniq.
- **Clickable phone mockup**: Home, Send and Save screens with working tabs, keyboard support, and a savings goal you can top up.
- **Scroll-spy navbar**: the link for the section you are reading is highlighted by a sliding pill.
- **Waitlist form**: email validation and a success state, written with plain React state.

**Layout**
- Floating island Navbar with scroll-aware shadow and an animated mobile menu
- Footer with link columns, social icons, a concept disclaimer, and "coming soon" toasts for pages that do not exist yet
- Scroll progress bar fixed to the top of the page

**Landing page sections, in page order**
1. Hero (headline and send-money demo)
2. Trust bar
3. Features (bento grid)
4. Supported banks (two-row ticker scrolling in opposite directions, pauses on hover)
5. App showcase (clickable phone mockup built in HTML and CSS)
6. Comparison (fee calculator and table, Moniq vs traditional banks)
7. Business (payroll batch mockup)
8. Stats (count-up animation)
9. How it works (connected steps with a drawing connector line)
10. Mobile app download
11. Pricing (monthly and annual toggle)
12. Testimonials (masonry layout)
13. FAQ (accordion)
14. Waitlist call to action

**Engineering details worth noting**
- `ToastProvider` and `useToast` use React Context so any component can show a notification
- `useActiveSection` wraps `IntersectionObserver` for the scroll-spy
- `AnimatedNumber` animates a value with Framer Motion's spring, without re-rendering on every frame
- `Guilloche` draws a banknote-style rosette with about 100 rotated SVG ellipses, with no image files
- `SectionHeader` is one shared header used by every section
- `useCountUp` is a custom hook built on `requestAnimationFrame`
- Static content lives in `src/data/`, navigation and site config in `src/constants/`, so section components only render
- `MotionConfig reducedMotion="user"` and a CSS media query respect the visitor's reduce-motion setting
- Mockups are coded UI, not screenshots, so they scale and animate

---

## Getting Started

You need a current LTS version of Node.js.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# type-check and create a production build
npm run build

# preview the production build locally
npm run preview
```

`npm run build` runs `tsc -b` before Vite, so TypeScript errors fail the build. Unused imports count as errors because `noUnusedLocals` is on.

---

## Project Structure

```
src/
├── components/
│   ├── ui/          Button, Badge, Card, Logo, Toast, ScrollProgress,
│   │                SectionHeader, AnimatedNumber, Guilloche
│   ├── layout/      Navbar, Footer, Section
│   └── sections/    Hero, SendMoneyCard, TrustBar, Features, BankMarquee,
│                    AppShowcase, FeeCalculator, ComparisonTable, Business,
│                    Stats, HowItWorks, MobileApp, Pricing, Testimonials,
│                    FAQ, CTA
├── pages/           LandingPage
├── constants/       navigation.ts (links, site config), fees.ts
├── data/            testimonials.ts, faqs.ts
├── hooks/           useMediaQuery.ts, useActiveSection.ts
├── utils/           cn.ts (clsx + tailwind-merge), format.ts (naira formatting)
├── index.css        Design tokens and global styles
├── App.tsx          MotionConfig and ToastProvider
└── main.tsx         Entry point
```

The path alias `@` points to `src/`, configured in both `vite.config.ts` and `tsconfig.json`. `dist/` is build output and is git-ignored.

---

## Design System

| Token | Value | Use |
|---|---|---|
| `navy` | `#080D1A` | Primary text and dark surfaces |
| `blue-accent` | `#0052FF` | Calls to action, links, active states |
| `mint` | `#00C49A` | Positive and success indicators |
| `orange` | `#FF6B35` | Warnings and errors |
| `bg` / `bg-subtle` | `#FAFBFF` / `#F3F5FC` | Page and alternating section backgrounds |

Typography: Plus Jakarta Sans for headings, Inter for body copy, JetBrains Mono for numbers and data.

Motion principles: subtle over flashy, about 0.4s ease-out for transitions, 0.15s for micro-interactions, no bounce or elastic effects. Motion is switched off for visitors who ask their OS to reduce it.

---

## Conventions

- Icons come from `lucide-react` only. No emojis in the UI.
- Brand icons (X, Instagram, LinkedIn, app stores) are inline SVG because Lucide removed brand icons.
- Tailwind v4 conventions only. Keyframes go outside `@theme`.
- Framer Motion: use inline `initial` / `animate` / `transition` props. Avoid `variants` with function values, which fail strict typing.
- Placeholder links trigger a "coming soon" toast instead of jumping to the top of the page.
- Money is formatted with `Intl.NumberFormat` through `formatNaira`, never by hand.

---

## Roadmap

**Landing page polish (current focus)**
- [x] Anchor targets for every nav link, including Business and the waitlist
- [x] Navbar offset so anchor jumps do not land under the fixed navbar
- [x] Every dead control wired: pricing buttons, app store badges, FAQ link, hero and CTA buttons
- [x] Reduced-motion support
- [x] Interactive hero, fee calculator, clickable phone, scroll-spy navbar, waitlist form
- [x] Visual identity pass: numbered section labels, banknote rosette, restrained gradient use
- [ ] Favicon, meta description, and Open Graph tags for link previews
- [ ] Keyboard navigation and accessibility audit
- [ ] Lighthouse performance and accessibility audit
- [ ] Display font decision, and whether to merge or cut sections

**Later (not started, see [ROADMAP.md](./ROADMAP.md))**
- [ ] Routing and real pages (About, Careers, Privacy, Terms)
- [ ] Signup and login UI with form validation
- [ ] Dashboard UI
- [ ] Deployment

---

## Author

Built by DrSeed-dev as a frontend learning project.
