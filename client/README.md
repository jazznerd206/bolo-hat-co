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

The landing page is an initial visual direction, not a storefront. Hat names and copy are editorial placeholders. No inventory, prices, checkout, or contact details are assumed. The current logo is a raster extraction from the supplied liner photo; replace with original artwork when available. Hat photographs are compressed review placeholders; replace with full-resolution optimized assets before launch.
