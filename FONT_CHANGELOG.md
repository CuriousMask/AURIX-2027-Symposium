# Font replacement changelog

## Imports and licensing

- Added `@fontsource-variable/unbounded` and `@fontsource-variable/manrope` to `frontend/package.json` and the lock file.
- Imported both variable font stylesheets from `frontend/src/main.jsx`; the Unbounded Latin WOFF2 is preloaded.
- Removed Google Fonts stylesheet and preconnect links from `frontend/index.html`.
- Added `frontend/src/assets/fonts/OFL-Unbounded.txt` and `frontend/src/assets/fonts/OFL-Manrope.txt`. Both typefaces are distributed under SIL Open Font License 1.1.
- Added family aliases in `frontend/src/styles/globals.css` so the requested `Unbounded` and `Manrope` CSS family names resolve to Fontsource's variable files, including supported language subsets.

## Application

- Defined `--font-display` and `--font-body` in `frontend/src/styles/globals.css`, mapped Tailwind families to those variables, set body and form-control families, and applied display typography to headings.
- Updated the SVG wordmark and countdown typography, then changed non-heading uses of the old display utility to the body family.
- Updated display headings to weight 500; retained weight 700 only for the AURIX wordmark and home hero title. Body labels/navigation use 500, and buttons/emphasis use 600.
- Set display heading tracking to `-0.02em`; the Tailwind `tracking-tightest` value changed from `-0.05em` to `-0.02em`.
- Reduced the four section headings that overflowed at 320px from 40px to 34px below 360px: “Distinguished Guest,” “Medals & Certificates,” “One Symposium. Two Universes.”, and the registration heading. This was the only font-size change; no headings overflowed at 375px. Heading/countdown line-height utilities were aligned to the requested 1.05–1.1 range.
- Added tabular numerals to countdown digits (existing `tabular-nums` utility retained).
- Did not add fallback metric overrides (`size-adjust`, `ascent-override`, `descent-override`); they were not measured reliably.

## Files changed for application

`frontend/src/styles/globals.css`, `frontend/tailwind.config.js`, `frontend/src/components/common/AurixLogo.jsx`, `frontend/src/components/common/Countdown.jsx`, `frontend/src/components/common/Footer.jsx`, `frontend/src/components/navigation/Navbar.jsx`, `frontend/src/components/portal/DimensionSwitcher.jsx`, `frontend/src/components/portal/DimensionTransition.jsx`, `frontend/src/components/portal/IntroSequence.jsx`, and the page components under `frontend/src/pages/` (About, CompleteProfile, Contact, EventDetails, Home, Login, MyRegistrations, NonTechnical, NotFound, Registration, Schedule, Signup, and Technical).

No colors, backgrounds, spacing, layout structure, content, routes, forms, validation, or animations were intentionally changed.
