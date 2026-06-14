# Compact USV — Smart Water Surface Operations

A premium, mobile-first React web app presenting an **independent unmanned surface
vehicle (USV) concept**: a compact, modular, catamaran-based platform for smart
water surface operations — inspection, monitoring, research, remote observation,
and data collection in lakes, harbors, marinas, and coastal areas.

The interface is designed as a modern mobile application (Apple-inspired, dark
navy aesthetic with ocean-blue/cyan accents, glassmorphism, soft glow, and a
fixed bottom navigation bar). It is mobile-first but fully responsive on desktop.

## Tech stack

- **React 19** + **Vite 8**
- Plain global CSS design tokens (`src/index.css`) + per-component **CSS Modules**
- No UI/runtime dependencies beyond React — visuals are pure SVG
- `IntersectionObserver` for reveal-on-scroll animations and bottom-nav scroll spy

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## App structure

The app is a single scrolling column with a fixed mobile bottom nav
(**Home · Concept · System · Missions · Info**) and these sections:

1. **Hero** — title, subtitle, supporting text, `Explore System` / `View Missions`
2. **Overview** — Smart Water Surface Operations
3. **Problem / Motivation** — Human Risk · High Cost · Environmental Impact
4. **Product Concept** — Compact. Modular. Mission-Ready.
5. **Design Philosophy** — Stability · Simplicity · Modularity
6. **System Architecture** — control flow diagram + sensor inputs
7. **Mission Capabilities** — four mission cards
8. **Comparison** — Traditional vs USV-based operations
9. **Project Information**

## Project layout

```
src/
  App.jsx                 # assembles sections + scroll spy + smooth scrolling
  index.css               # design tokens, reset, shared component styles
  components/
    Hero.jsx              # splash / hero screen
    Overview.jsx
    Problem.jsx
    Concept.jsx
    Philosophy.jsx
    Architecture.jsx      # mechatronic flow diagram
    Missions.jsx
    Comparison.jsx
    Info.jsx
    BottomNav.jsx         # fixed mobile bottom navigation
    Section.jsx           # shared section shell (eyebrow + title + intro)
    Reveal.jsx            # scroll reveal animation wrapper
    USVVisual.jsx         # abstract catamaran USV illustration (SVG)
    Icons.jsx             # stroke icon set
```

This project is an independent engineering product concept created for an academic
assignment.
