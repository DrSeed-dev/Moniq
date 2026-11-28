# Moniq

Moniq is a modern Nigerian-inspired fintech/banking SaaS platform focused on premium UI/UX, scalable frontend architecture, responsive engineering, and enterprise-level design systems.

**This is NOT a real banking platform.** It is a frontend-focused portfolio and learning project designed to simulate a world-class fintech experience while helping me grow as a frontend engineer.

> Concept disclaimer: every figure, testimonial, regulatory badge (CBN, NDIC, ISO) and partner bank name on the site is an illustrative placeholder. Moniq is not licensed, insured, or affiliated with any bank shown.

---

## Status

The marketing landing page is built and responsive. It is being polished before any new pages are started.

| Area | State |
|---|---|
| Landing page (14 content sections, navbar, footer) | Built |
| Design system (tokens, typography, shadows) | Built |
| Component library (Button, Badge, Card, Logo, Toast, ScrollProgress) | Built |
| Link and anchor integrity pass | In progress |
| Design differentiation and polish | Planned |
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

**Layout**
- Floating island Navbar with scroll-aware shadow and an animated mobile menu
- Footer with link columns, social icons, and "coming soon" toasts for pages that do not exist yet
- Scroll progress bar fixed to the top of the page

**Landing page sections, in page order**
1. Hero
2. Trust bar
3. Features (bento grid)
4. Supported banks (two-row marquee scrolling in opposite directions)
5. App showcase (phone mockup built entirely in HTML and CSS)
6. Comparison table (Moniq vs traditional banks)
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
- `useCountUp` is a custom hook built on `requestAnimationFrame`
- Static content lives in `src/data/`, navigation and site config in `src/constants/`, so section components only render
- `useMediaQuery` hook for responsive logic in JavaScript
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
│   ├── ui/          Button, Badge, Card, Logo, Toast, ScrollProgress
│   ├── layout/      Navbar, Footer, Section
│   └── sections/    Hero, TrustBar, Features, BankMarquee, AppShowcase,
│                    ComparisonTable, Business, Stats, HowItWorks,
│                    MobileApp, Pricing, Testimonials, FAQ, CTA
├── pages/           LandingPage
├── constants/       navigation.ts (nav links, footer links, site config)
├── data/            testimonials.ts, faqs.ts
├── hooks/           useMediaQuery.ts
├── utils/           cn.ts (clsx + tailwind-merge)
├── index.css        Design tokens and global styles
├── App.tsx          Wraps the app in ToastProvider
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
| `orange` | `#FF6B35` | Warnings and warm highlights |
| `bg` / `bg-subtle` | `#FAFBFF` / `#F3F5FC` | Page and alternating section backgrounds |

Typography: Plus Jakarta Sans for headings, Inter for body copy, JetBrains Mono for numbers and data.

Motion principles: subtle over flashy, about 0.4s ease-out for transitions, 0.15s for micro-interactions, no bounce or elastic effects.

---

## Conventions

- Icons come from `lucide-react` only. No emojis in the UI.
- Brand icons (X, Instagram, LinkedIn, app stores) are inline SVG because Lucide removed brand icons.
- Tailwind v4 conventions only.
- Framer Motion: use inline `initial` / `animate` / `transition` props. Avoid `variants` with function values, which fail strict typing.
- Placeholder links use `#` or trigger a "coming soon" toast.

---

## Roadmap

**Landing page polish (current focus)**
- [x] Anchor targets for every nav link, including Business and the waitlist
- [x] Navbar offset so anchor jumps do not land under the fixed navbar
- [ ] Wire the remaining dead controls: pricing plan buttons, app store badges, FAQ contact link
- [ ] Favicon, meta description, and Open Graph tags for link previews
- [ ] Reduced-motion support for users who disable animation
- [ ] Keyboard navigation and accessibility pass
- [ ] Lighthouse performance and accessibility audit
- [ ] Design differentiation: more distinctive typography, layout variety, and Nigerian visual identity

**Later (not started)**
- [ ] Routing and real pages (About, Careers, Privacy, Terms)
- [ ] Signup and login UI with form validation
- [ ] Dashboard UI
- [ ] Deployment

---

## Author

Built by DrSeed-dev as a frontend learning project.
