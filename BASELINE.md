# Baseline

- Frontend: React 18.3.1, Vite 5.4.21, React Router 6
- Commands: `npm install`, `npm run dev`, `npm run build`, `npm run lint`
- Baseline build: PASS
- Baseline lint: PASS
- Baseline tests: NOT TESTED - no test script or test suite is configured in frontend/package.json
- Baseline automated browser verification: NOT TESTED - no browser automation integration was available during baseline capture
- Event date: 30 January 2027 (from `symposiumInfo.eventDate.iso`)
- Backend: not present; frontend API proxy targets `/api`
- Test accounts: none provided
- Registration sandbox: none provided
- Auth storage key: `localStorage.aurix_token`
- Intro storage key: `sessionStorage.aurix_intro_seen`
- Intro baseline duration: 10 seconds, Skip calls the existing exit flow

## Hero detail baseline (`ae57e13`)

- Build: PASS — `npm run build` from `frontend/`.
- Lint: PASS — `npm run lint` from `frontend/`.
- Existing tests: NOT TESTED — no test script or test runner is configured in `frontend/package.json`.
- Before screenshots: `hero-proof/before/375x844.png`, `390x844.png`, `1366x768.png`, and `1440x900.png`.
- Browser baseline rectangles at 320, 375, 390, and 430 CSS px were captured for the title, both taglines, institution, both actions, and countdown before hero edits.

## Routes

`/`, `/about`, `/technical`, `/technical/events/:eventId`, `/non-technical`,
`/non-technical/events/:eventId`, `/fun/events/:eventId`, `/schedule`,
`/contact`, `/login`, `/signup`, `/complete-profile`, `/register`,
`/register/:universe`, `/my-registrations`, `/404`, and the wildcard 404 route.

## Data and network

- Event catalog: `frontend/src/data/events.js`
- API service: `frontend/src/services/api.js`
- Auth actions call `/auth/signup`, `/auth/login`, `/auth/profile`, and `/auth/me`.
- Registration actions call `/registrations/individual`, `/registrations/team`, and `/registrations/my`.
- No backend is available in this workspace.
