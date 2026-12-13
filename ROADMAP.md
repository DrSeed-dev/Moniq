# Moniq: Roadmap and Notes

A reminder file for decisions and plans we have talked through but not built yet. Read this before starting the app. Nothing in the "Planned" sections exists in the code today.

---

## 1. Where the real Moniq app gets built

**Decision: the same repository, the same Vite + React + TypeScript project.** Add React Router and let the URL decide what renders.

| URL | What it is |
|---|---|
| `/` | Landing page (built) |
| `/signup`, `/login` | Auth screens |
| `/app` | Dashboard |
| `/app/transfer` | Send money |
| `/app/savings` | Savings goals |
| `/app/transactions` | History |
| `/app/settings` | Settings |

**Why the same repo**
- The app inherits the design tokens, Button, Card, Toast and the rest, so it keeps the same identity without copy-pasting.
- One project, one deploy.
- The cost is a larger bundle. Fix it with route-level lazy loading so visitors to `/` never download dashboard code. The build already warns that the bundle is about 515 kB, which is the reminder to do this.

**Router mode.** React Router v7 has three modes: declarative, data, and framework. Use **data mode** (`createBrowserRouter`). It adds loaders, actions and pending states while staying a plain Vite SPA. Install the single `react-router` package.

**Why not the alternatives**
- **Next.js:** DrSeed-dev asked to understand React and architecture deeply first, and the app is a front-end simulation with no server. A framework gives nothing needed yet. Moving to Next later is its own learning step, and the components carry over.
- **Separate repos:** real fintechs split the marketing site and the app, but for a solo portfolio it doubles the config for no learning gain.

**The app stays a simulation.** Data will be mock data behind a small fake async layer (functions that return Promises after a short delay), so every screen handles loading and error states properly. Nothing here implies a backend. That is a separate decision, made only when raised.

---

## 2. Folder shape when the app starts

Today the project is organised **by type** (`components/sections`). That suits one page. An app needs organising **by feature**:

```
src/
├── features/
│   ├── landing/        move the current sections here
│   ├── auth/
│   ├── dashboard/
│   ├── transfers/
│   └── savings/
├── components/ui/      shared atoms (Button, Card, Toast, ...)
├── lib/                formatNaira (already in utils), mock API
└── routes/             router config and layouts
```

HTML/JS equivalent: one folder per page holding its own markup, styles and scripts, instead of one giant `styles.css` and one giant `app.js`.

Do **not** refactor ahead of time. Do it at the moment the first app page is built.

---

## 3. What to install, and when

Do not install ahead. Install each at the stage that needs it, and let npm choose the current version.

| Stage | Package | Why |
|---|---|---|
| Starting the app | `react-router` | Routing |
| Signup and login | `react-hook-form`, `zod`, `@hookform/resolvers` | Form state and validation |
| Dashboard | `recharts` | Charts |
| If needed later | `@tanstack/react-query`, `zustand` | Async state, global client state |
| Testing | `vitest`, `@testing-library/react`, `jsdom` | Tests |
| Optional, any time | `motion` | The new name for Framer Motion: install `motion`, import from `motion/react`. The current `framer-motion` setup works |

Checked against current docs: Motion, React Router, shadcn/ui. The rest are tools to reach for; read each one's docs when installing.

**Why the waitlist form uses no library:** it is plain React state on purpose. When the signup page is built with React Hook Form and Zod, compare it with the hand-written version in `CTASection.tsx` to see exactly what the libraries do.

---

## 4. Cautions

- **Do not run `shadcn init` on Moniq.** It supports Vite and Tailwind v4, but it sets up its own components folder, utils and Tailwind settings, rewrites parts of `index.css`, and brings its default look, which is the template feel we are removing. If an accessible dialog or dropdown is needed, use headless primitives instead.
- **Keep the concept disclaimer.** The site shows CBN, NDIC and ISO badges, bank names and statistics. All are illustrative. The footer and README say so. Do not remove that.
- **Do not remove `outDir` from `tsconfig.node.json`.** Without it, `tsc -b` writes `vite.config.js` and `vite.config.d.ts` next to the source, and Vite loads the stale `.js` copy first.
- **Framer Motion typing:** use inline `initial` / `animate` / `transition` props. Avoid `variants` whose values are functions; they fail strict typing.
- **Keyframes go outside `@theme`.** Tailwind v4 drops keyframes from `@theme` unless a utility uses them. That is why the bank ticker stopped moving until `marquee` was moved to plain top-level CSS.
- **Colour tokens must exist.** A class like `text-navy-300` silently does nothing if `--color-navy-300` is not defined in `@theme`.

---

## 5. Decisions still open (DrSeed-dev's call)

- [ ] **Display font.** Plus Jakarta Sans is in use. A more distinctive display font would change the feel of every heading, but it is a taste decision, so preview options before switching.
- [ ] **Cut or merge sections.** There are 14. The Trust bar and the Stats section overlap, and the page is long.
- [ ] **A second Nigerian-inspired motif.** The banknote rosette (Guilloche) is done. One more pattern is optional.
- [ ] **`AnnouncementBar.tsx`.** If it exists in `src/components/layout`, nothing imports it. Use it or delete it.
- [ ] **`tsconfig.app.json`.** A leftover from the original Vite template that the root `tsconfig.json` does not use. Tidy together.
- [ ] **`vite.config.ts` uses `__dirname`.** Newer Vite versions warn about it. The fix is `import.meta.dirname`. A warning only, nothing is broken.

---

## 6. Still to do on the landing page

- [ ] Favicon (the default Vite icon is still in use), meta description, and Open Graph tags so a pasted link previews properly
- [ ] Keyboard and accessibility pass across the whole page
- [ ] Lighthouse performance and accessibility audit

---

## 7. Parked until approved

Do not start these without an explicit go-ahead.

- [ ] Routing and real pages (About, Careers, Privacy, Terms)
- [ ] Signup and login UI with validation
- [ ] Dashboard UI
- [ ] Deployment

---

## 8. Done in the interactivity and identity pass (for reference)

- Hero split into message and a working send-money demo, on a banknote rosette
- Fee calculator in the comparison section
- Clickable phone mockup with Home, Send and Save screens
- Scroll-spy navbar with a sliding highlight
- Waitlist form with validation and a success state
- Numbered section labels replace the repeated pill badges; the gradient headline is now limited to the hero and the two dark cards
- Every previously dead control now responds: pricing buttons, store badges, FAQ contact link, How It Works button, Footer Security link
- Reduced-motion support, and a pause-on-hover bank ticker
- Concept disclaimer in the footer; the fake app rating was removed
