# cToolkit — Developer Tools

A fast, keyboard-first, 100% client-side toolbox for developers: formatters, converters,
generators, and inspectors. No backend, no API calls, no accounts — everything runs in
your browser, works offline as an installable PWA, and nothing you type ever leaves your
device.

## Stack

- **React 19 + TypeScript + Vite 8**
- **Tailwind CSS v4** for styling, themed via CSS custom properties
- **Material 3 "Expressive"** dynamic color, generated at runtime from a seed color using
  Google's own [`@material/material-color-utilities`](https://www.npmjs.com/package/@material/material-color-utilities)
  (real HCT-based tonal palettes — not an approximation)
- **Material Symbols icons**, rendered via [`react-icons`](https://react-icons.github.io/react-icons/)
  (`react-icons/md` + a couple from `react-icons/tb`) — each icon is a tiny tree-shaken SVG
  component bundled at build time, so only the ~80 icons actually used ship in the app
  (no multi-megabyte icon font, and it still works offline from the very first load)
- **vite-plugin-pwa** for the manifest + service worker / offline caching
- **React Router 7** for routing
- Per-tool libraries where it mattered for correctness: Prettier (standalone), Terser,
  clean-css, html-minifier-terser, marked + DOMPurify, qrcode, jsQR, culori, date-fns,
  jsonpath-plus, PapaParse, JSZip, spark-md5, punycode, diff

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build (outputs to dist/)
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  theme/            Dynamic color engine + ThemeProvider (accent, mode, density, font)
  components/        Shared UI: buttons, fields, nav, command palette, tool layout, etc.
  lib/
    tool-types.ts     Shared TypeScript types for the tool registry
    tool-registry.ts  <-- Add new tools here (metadata + lazy-loaded component)
    search.ts         Search used by both the search box and command palette
    recent-tools.ts   "Recently used" tracking (localStorage)
  tools/              One file per tool, grouped by section folder
  pages/              Home, About, Privacy, Terms, and the dynamic /tools/:section/:toolId page
```

## Adding a new tool

1. Create `src/tools/<section>/<your-tool>.tsx` exporting a component with no required props.
2. Add an entry to the matching section's `tools` array in `src/lib/tool-registry.ts`:
   metadata (name, descriptions, icon, how-to-use, features, FAQs) plus a `lazy()` import
   pointing at your component. That's it — routing, search, the command palette, the site
   nav, and the "recently used" list all pick it up automatically.
3. The `icon` field is a string key into `src/components/icon-map.tsx`. If you need an
   icon that isn't mapped yet, import it from `react-icons/md` (or another react-icons set)
   in that file and add it to `ICON_MAP`.

## Notes & known limitations

- **Sitemap generator**: the "scan a page for links" feature is best-effort and only works
  for same-origin or CORS-enabled pages — browsers block arbitrary cross-origin requests
  by design. Pasting URLs manually always works.
- **JWT verification**: only HMAC algorithms (HS256/384/512) can be verified client-side
  with a shared secret; RS/ES algorithms need a public key and aren't supported yet.
- **Material Symbols font**: no longer applicable — icons are now individual `react-icons`
  SVG components (see above), so there's no large font file to worry about.
