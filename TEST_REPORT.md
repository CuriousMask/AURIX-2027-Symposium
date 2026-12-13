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
- The Three.js `HeroPortal` component is present but is not mounted by the Home page; the current hero uses the animated SVG/CSS `PortalScene`. WebGL rendering, context-loss recovery, device tiers, and 3D chunk size therefore remain unverified.
- Lighthouse, axe-core, physical-device frame timing, screenshots, and a full test-runner suite: unavailable in this workspace.

The browser emitted React Router development future-flag warnings; no application errors were observed.
