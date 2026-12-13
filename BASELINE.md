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
