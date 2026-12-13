# Changelog

## Plasma Pop design phase

- `frontend/src/styles/globals.css`: added the exact Plasma Pop CSS variables, z-index scale, motion durations/easing, typography defaults, global glows, card/button/input styles, responsive rules, and reduced-motion behavior.
- `frontend/tailwind.config.js`: remapped existing brand utility names to the Plasma Pop palette, preventing new legacy-hue utility values.
- `frontend/index.html`: updated theme color and limited the Google font request to Inter 400/500 and Space Grotesk 500/700.
- `frontend/package.json` and `frontend/package-lock.json`: pinned Three.js to exact version `0.168.0`.

No routes, event data, API calls, authentication logic, storage keys, form fields, validation, or submission behavior were changed.

## Verification follow-up

- `frontend/src/components/navigation/Navbar.jsx`: mobile navigation now moves focus into the menu, traps Tab focus, restores focus on close, and locks body scrolling while open.
- `frontend/src/App.jsx`, `frontend/src/components/animations/SectionReveal.jsx`, `frontend/src/components/animations/ScrollRevealSection.jsx`, `frontend/src/pages/Home/index.jsx`, and `frontend/src/components/portal/IntroSequence.jsx`: respect reduced-motion preferences; animated reveals are skipped, the intro becomes static, and the scroll cue/transform animations stop.
- `frontend/src/pages/Registration/index.jsx`: gave the team-member remove control an accessible name.
- `TEST_REPORT.md`: recorded browser route, interaction, responsive, reduced-motion, and frame-time results and remaining environment limitations.

## Home final visual upgrade

- `frontend/src/components/hero/HeroArtwork.jsx`: added an original flat SVG hero scene with the magenta striped sun, teal ring, skyline, grid, sparks, starfield, code bracket, and controller outline.
- `frontend/src/components/hero/PlanetScene.jsx`: added a lazy-loaded Three.js planet replacement with a `0.168.0` dependency, desktop/mobile quality tiers, viewport/tab pause, pointer/touch behavior, context-loss fallback, and disposal.
- `frontend/src/pages/Home/index.jsx`: replaced the home hero portal with the artwork scene, added proximity loading for the planet, and kept existing routes and text.
- `frontend/src/components/common/Countdown.jsx`: guarded invalid or unset event dates so no NaN or placeholder countdown values render.
- `frontend/src/styles/globals.css`: added exact final palette tokens, hero sizing/layout, SVG motion fallbacks, reduced-motion rules, equal-card grid behavior, and 44px+ home actions.
- `font-proof/home-final/home-375.png`, `home-768.png`, `home-1366.png`, `home-1440.png`: captured home-page verification screenshots.
