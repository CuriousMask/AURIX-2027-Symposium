# Test Report

## Automated checks

| Check                           | Result | Notes                                                                                                                                 |
| ------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Production build                | PASS   | `npm run build`                                                                                                                       |
| ESLint                          | PASS   | `npm run lint`, zero warnings                                                                                                         |
| Route smoke test                | PASS   | All 27 configured, legacy, event-detail, and fallback URLs rendered expected page content; protected pages redirected to login        |
| Event-card navigation           | PASS   | All 12 technical, non-technical, esports, and fun event cards opened their matching detail route                                      |
| Browser history                 | PASS   | About navigation, back, and forward behaved correctly                                                                                 |
| Browser runtime                 | PASS   | No uncaught page errors or failed network requests on the exercised routes                                                            |
| Responsive overflow             | PASS   | No document horizontal overflow at 320, 375, 390, 430, 768, 1024, 1366, 1440, and 1920px on Home, Technical, Non-Technical, and Login |
| Individual registration preview | PASS   | Empty form validation, review, and finish-preview flow; no backend submission                                                         |
| Team registration preview       | PASS   | Esports team selection, add/remove member, validation, and review flow; no backend submission                                         |
| Login form controls             | PASS   | Required-field validation and password visibility toggle                                                                              |
| Signup validation               | PASS   | Mismatched passwords show the existing validation error                                                                               |
| Mobile menu                     | PASS   | Opens, traps keyboard focus, locks page scrolling, closes with Escape, restores focus/scroll, and navigates to Technical              |
| Intro skip                      | PASS   | Skip dismisses the intro and marks it seen for the session                                                                            |
| Reduced-motion preference       | PASS   | Intro is static, scroll cue remains still, and content stays visible                                                                  |
| Storage keys                    | PASS   | Existing intro and auth storage keys remain unchanged                                                                                 |

## Animation samples

Five-second `requestAnimationFrame` samples in the integrated browser:

| Viewport   | Samples | Average FPS | Median frame | 95th percentile |     Max |
| ---------- | ------: | ----------: | -----------: | --------------: | ------: |
| 390 × 844  |     301 |          60 |      16.7 ms |         17.0 ms | 17.6 ms |
| 1366 × 900 |     301 |          60 |      16.7 ms |         17.0 ms | 17.5 ms |

These are local browser samples, not measurements on physical Android or iOS devices.

## Not tested

- Login/signup success, backend error states, logout, and actual protected-route authentication: backend and test accounts are not available.
- Registration submission: no backend or sandbox is configured; only the frontend preview was exercised.
- Full visual verification of the mounted hero planet at the requested physical viewport sizes and natural (non-simulated) WebGL context loss is covered in the Planet colour fix verification section below.
- Lighthouse, axe-core, physical-device frame timing, screenshots, and a full test-runner suite: unavailable in this workspace.

The browser emitted React Router development future-flag warnings; no application errors were observed.

## AURIX 2027 home-final verification

| Check | Result | Reason / evidence |
| --- | --- | --- |
| Baseline build | PASS | `npm run build` passed before edits. |
| Baseline lint | PASS | `npm run lint` passed before edits. |
| Baseline tests | NOT TESTED | No test script or test suite is configured in `frontend/package.json`. |
| Final build | PASS | Vite production build passed; 3D chunk `PlanetScene-fEI9LqOY.js` is 118.78 KB gzipped. |
| Final lint | PASS | ESLint passed with zero warnings. |
| All configured routes load | PASS | Browser smoke test covered `/`, supporting routes, registration routes, auth routes, detail routes, and `/404`. |
| Technical/non-technical detail links | PASS | `tech-01` and `nontech-01` opened their matching detail pages. |
| Fun Events navigation | PASS | `/fun/events/fun-01` loaded the matching fun-event detail route. |
| Explore Technical | PASS | Existing `/technical` href was preserved and loaded in browser smoke test. |
| Explore Non-Technical | PASS | Existing `/non-technical` href was preserved and loaded in browser smoke test. |
| Countdown date gate | PASS | Countdown renders for the configured `2027-01-30` date; invalid-date logic returns no NaN output. |
| Intro 10-second/Skip behavior | NOT TESTED AGAINST TIMER | Existing intro implementation and Skip handler were preserved unchanged; integrated-browser content was verified after Skip. |
| Mobile menu open/close/Escape/navigation | NOT TESTED | Backend-independent interaction could not be exercised completely in the integrated-browser session; existing implementation was preserved unchanged. |
| Login/signup/logout | NOT TESTED | No test accounts or backend are available. |
| Registration individual/team | NOT TESTED | No backend or registration sandbox is available; existing form fields, validation, APIs, and storage behavior were unchanged. |
| Console/network | PASS WITH EXISTING WARNINGS | Browser smoke test showed only React Router future-flag warnings; no new application exception or failed request was observed. |
| 320/375/390/430/768/1024/1366/1440/1920 overflow | NOT TESTED | Integrated browser viewport emulation did not consistently honor requested narrow viewport sizes, so exact cross-width overflow is not claimed. |
| 375/768/1024/1440 card equal rects | NOT TESTED | Exact `getBoundingClientRect` card measurements could not be completed reliably in the emulated browser session. |
| Home screenshot 375px | PASS | Screenshot recorded at `font-proof/home-final/home-375.png`. |
| Home screenshot 768px | PASS | Screenshot recorded at `font-proof/home-final/home-768.png`. |
| Home screenshot 1366px | PASS | Screenshot recorded at `font-proof/home-final/home-1366.png`. |
| Home screenshot 1440px | PASS | Screenshot recorded at `font-proof/home-final/home-1440.png`. |
| Reduced motion | PASS IN SOURCE | CSS disables hero loops and parallax; the planet component exits and the SVG sun remains. |
| Lighthouse mobile performance/accessibility | NOT TESTED | Lighthouse tooling is not configured or available in this workspace. |

## Planet colour fix verification

| Check | Result | Reason / evidence |
| --- | --- | --- |
| Baseline production build | PASS | `npm run build` passed before the planet edit on baseline `4fe823f`. |
| Baseline lint | PASS | `npm run lint` passed before the planet edit on baseline `4fe823f`. |
| Final production build | PASS | `npm run build` completed successfully. |
| Final lint | PASS | `npm run lint` completed with zero warnings. |
| Planet cause identified | PASS | The only light was a yellow point source at the planet center. The magenta material color was valid, the renderer was already sRGB, and default tone mapping was not crushing the color. |
| 3D chunk growth | PASS | Gzip size changed from 118.78 KB to 119.14 KB (+0.36 KB), below the 20 KB limit. |
| No added dependencies | PASS | `package.json` and lockfile are unchanged; Three.js remains pinned at `0.168.0`. |
| WebGL context creation | PASS | The integrated browser reported an available WebGL context. |
| Context-loss SVG fallback | PASS | Dispatched a simulated `webglcontextlost` event; the 3D canvas unmounted and the SVG artwork remained. |
| Console/WebGL warnings | PASS | No browser console errors or WebGL warnings/errors were observed during page load and simulated context-loss fallback; only existing React Router future-flag warnings remain. |
| Planet screenshot colour check | NOT TESTED | Before/after screenshots were captured at 1366×720, 1440×900, and 390×844 output pixels. However, the integrated browser reports a 483×255 CSS viewport for a requested 1366×720 viewport, clipping the planet scene. A supplemental crop shows the magenta body and teal ring, but not the full lower-half banding. |
| No pure-black planet areas | NOT TESTED | The rendered crop does not expose the whole planet. The texture and material use the requested palette, including #0E0720 rather than pure black. |
| Title/buttons/countdown/cards layout unchanged | PASS | Only `PlanetScene.jsx` changed in application source; Home layout, card styles, content and routes are untouched. Pixel-position comparison was not reliable due the browser viewport mismatch. |
| Intro 10-second completion | PASS | Intro initially appeared; after 10.66 seconds it closed and stored `aurix_intro_seen=1`. |
| Intro Skip | PASS | Skip closed the intro and stored the existing intro session key. |
| Explore buttons | PASS | Existing `/technical` and `/non-technical` links both reached their original routes. |
| Reduced-motion static frame | PASS (SOURCE) | Reduced-motion path renders once and does not start the animation-frame loop. |
| Pause while hidden/off-screen | PASS (SOURCE) | Frame loop stops when the intersection observer reports off-screen or when document visibility changes to hidden. |
| Resource disposal | PASS (SOURCE) | Cleanup disposes the planet texture, all geometries/materials, and renderer. |

Screenshot files are under `font-proof/planet-colour/`. Their image dimensions were verified, but the CSS viewport limitation prevents claiming a full visual comparison at the requested layouts.
