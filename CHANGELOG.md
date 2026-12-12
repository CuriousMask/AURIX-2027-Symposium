# Changelog

## Plasma Pop design phase

- `frontend/src/styles/globals.css`: added the exact Plasma Pop CSS variables, z-index scale, motion durations/easing, typography defaults, global glows, card/button/input styles, responsive rules, and reduced-motion behavior.
- `frontend/tailwind.config.js`: remapped existing brand utility names to the Plasma Pop palette, preventing new legacy-hue utility values.
- `frontend/index.html`: updated theme color and limited the Google font request to Inter 400/500 and Space Grotesk 500/700.
- `frontend/package.json` and `frontend/package-lock.json`: pinned Three.js to exact version `0.168.0`.

No routes, event data, API calls, authentication logic, storage keys, form fields, validation, or submission behavior were changed.
