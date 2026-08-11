# demjm.com – Optimization Package

Generated from repo review (Aug 2026). Git history has only 2 commits:
- `c6cef0f` migration (bulk import of portfolio + legacy 2003 assets)
- `dbfe1c9` Create CNAME

## What changed (steps 1–3)

### 1. Cleaned `index.html` + stripped `script.js`
- Moved Google Fonts **inside** `<head>` + added `preconnect`
- Critical CSS first (`bootstrap` + `style2`); other CSS loaded async via `media="print" onload`
- Removed ~11.5 KB dead GSAP / magic-cursor / Swiper code from `script.js` (never ran – body lacks `tt-magic-cursor` and GSAP was never loaded)
- Fixed minor jQuery style: `.scroll()` → `.on('scroll')`, consistent `===`, etc.

### 2. Minimal build
- `package.json` + `build.mjs` using **esbuild**
- Outputs minified `script.js` + copies vendor min files to `dist/`
- Run: `npm install && npm run build`

### 3. jQuery 1.12.4 → 3.7.1
- Scripts now load:
  - `jquery-3.7.1.min.js` (CDN)
  - `jquery-migrate-3.6.0.min.js` (temporary – watch console, then remove)
- Vendor plugins kept local (pagePiling, Owl, Fancybox, Validate, Bootstrap 4)

## Compatibility notes
| Plugin            | Status with jQuery 3.7.1      | Action |
|-------------------|-------------------------------|--------|
| pagePiling.js     | Known anchor issues on 3.x    | Test thoroughly; may need patch or replace |
| Owl Carousel 2    | Works on 3.x (deprecated)     | OK for now; consider Tiny Slider later |
| Fancybox          | Generally fine                | Test modals/lightbox |
| jQuery Validate   | Fine                          | — |
| Bootstrap 4       | Designed for jQuery 3         | OK |

## Deploy checklist
1. Copy optimized `index.html` and `js/script.js` into the live repo.
2. Optionally run the esbuild step.
3. Delete from `/js` (production): non-min Bootstrap files, all `.map` files, `jquery-1.12.4.min.js`.
4. Open site with DevTools → Console. Fix any JQMIGRATE warnings.
5. Remove Migrate script once clean.
6. (Later) Consider jQuery 4.0 + Migrate 4.x only after pagePiling is verified or replaced.

## File sizes (approx)
| File              | Before     | After      |
|-------------------|------------|------------|
| script.js         | 16.8 KB    | ~5.3 KB    |
| jQuery            | 97 KB (1.12.4) | ~87 KB (3.7.1) + Migrate temp |
| Dead GSAP block   | ~11.5 KB   | removed    |
