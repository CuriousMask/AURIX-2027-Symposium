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

## Planet colour fix

- Cause: the only scene light was a yellow point light at `(0, 0, 0)`, inside the sphere, so it did not illuminate the visible surface. The material color was already magenta. The renderer already used `THREE.SRGBColorSpace` and did not apply tone mapping, so neither required a fix.
- `frontend/src/components/hero/PlanetScene.jsx`: generated an sRGB magenta texture with progressively thicker dark-plum lower bands and a faint upper-left sunbeam highlight; used it for both the base and emissive maps; added upper-left magenta key, teal rim, low hemisphere lighting, and a translucent back-face halo. The ring stays in its existing position and tilt while its teal emissive treatment is strengthened. Reduced motion renders one static frame; visibility pausing, context-loss fallback, and resource disposal are retained.
- `TEST_REPORT.md`: recorded baseline/final build and lint, chunk size, browser interaction checks, screenshot constraints, and unverified visual checks.
- `font-proof/planet-colour/before-1366x720.png`, `before-1440x900.png`, `before-390x844.png`, and matching `after-*.png`: before/after home screenshots at the requested output pixel dimensions.
- `font-proof/planet-colour/planet-detail-after.png`: supplemental close-up showing the magenta body and teal ring.
