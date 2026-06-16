# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This repository is a React + Vite landing page for Youthforce Security Services. The app is a single-page marketing site composed from section components.

## Commands

Run commands from the repository root:

```sh
npm run dev
npm run build
npm run lint
npm run preview
```

There is currently no test script in `package.json`. If adding tests, add an explicit test command rather than assuming one exists.

Current verification status as of this initialization:

- `npm run lint` runs ESLint successfully.
- `npm run build` currently fails because several service image imports under `src/assets/images/services/` are referenced but not present.
- `npm ls --depth=0` shows animation/icon/countup packages used by the source (`framer-motion`, `react-icons`, `react-countup`) are not listed in the installed dependency tree.

## Architecture

- `index.html` loads `src/main.jsx`.
- `src/main.jsx` renders `<App />` inside React StrictMode and initializes Lenis smooth scrolling.
- `src/App.jsx` composes the landing page sections in fixed scroll order: navbar, hero, stats, strategy, services, why-us, industries, compliance, testimonials, process, contact, WhatsApp float, footer.
- Section components live in `src/Components/`. Most components render static content and use `framer-motion` for reveal animations.
- Styling is global CSS in `src/index.css`. `src/App.css` is imported by `App.jsx` but is currently empty.
- Static assets are imported directly from `src/assets/` into components. The repository currently has root-level images/video but is missing the `src/assets/images/services/` image files referenced by `Services.jsx`.
- Contact form is presentational only; it has no submit handler, validation, or backend integration.
- `Gallery.jsx` exists but is commented out in `App.jsx`.

## Important repository quirks

- The source imports components with lowercase paths such as `./components/Navbar`, while the actual folder is `src/Components` with an uppercase `C`. This works on Windows but will fail on case-sensitive filesystems.
- Smooth scrolling is initialized in both `src/main.jsx` and `src/App.jsx`, and the imports differ (`@studio-freight/lenis` vs `lenis`).
- `WhatsAppFloat.jsx` is rendered and `App.jsx` also renders a separate `<a className="floating-whatsapp">` WhatsApp link.
- `Navbar.jsx` has a placeholder `href="#"` for Home and a placeholder phone number in the call button; the footer/contact sections contain the actual phone number.
