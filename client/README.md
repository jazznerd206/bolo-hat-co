# BOLO Hat Co. — client

React + Vite. From this directory, run:

```sh
npm ci
npm run dev
npm run lint
npm run build
```

## Frontend conventions

- App.jsx composes the current page; pages own page-specific layouts.
- Components contain their JSX and sibling `.module.css` files. Import modules as `styles` for local class names.
- Keep index.css limited to tokens, typography, resets, and accessibility defaults.
- Store static images under src/assets; import them so Vite resolves paths and fingerprints files.
- Keep dependencies minimal. Add routing, shared state, and API modules when real requirements justify them.

The landing page is an initial visual direction, not a storefront. Hat names and copy are editorial placeholders. No inventory, prices, checkout, or contact details are assumed. The approved diamond logo is a vector trace of the supplied artwork, not typeset text. BrandLogo uses one canonical SVG in src/assets/bolo; public/favicon.svg uses the same outlines on a square cream canvas. Keep these assets in sync if the brand mark changes. The cream (#F6EFDF), olive (#414B30), heritage red (#8D2C2B), and Arvo typography are the current brand foundation. Hat photographs are compressed review placeholders; replace with full-resolution optimized assets before launch.

## Proposed next architecture (not implemented)

- Keep App as the composition root; introduce an app/ directory for routing and providers only when multiple pages exist.
- Organize route-level UI in pages/ and colocate page-only sections inside the owning page directory.
- Put reusable UI (BrandLogo, Button, layout elements) in components/ with sibling CSS Modules.
- Introduce features/catalog/ and features/custom-orders/ only when their workflows are defined. Keep domain data, hooks, API adapters and feature-specific components together.
- Keep index.css restricted to tokens and resets; use semantic tokens and component-level variants instead of global selectors.
- Keep the landing page, catalog, craft/about, and custom-order/contact flows independently reviewable. Confirm business requirements before adding commerce, authentication, or dependencies.
- Add build/lint CI, keyboard and responsive checks, and optimized real photography before production. Do not invent inventory, pricing or contact details.
