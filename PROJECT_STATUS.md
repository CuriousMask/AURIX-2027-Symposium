# AURIX 2027 — Project Status

**Last Updated:** MVP Sprint complete — build passing

---

## Frontend status

### Build status

- `npm run build` → ✓ verified successfully
- Dev server: `npm run dev` → http://localhost:5173

### What works (browser-ready)

**Current routes:**

- `/` — Full homepage: hero with live countdown, About, Chief Guest, Technical preview, Non-Technical preview, Prizes, Schedule, Contact, Fun Events
- `/about` — About page
- `/technical` — Technical Universe (4 event cards)
- `/technical/events/:eventId` — Individual tech event detail
- `/non-technical` — Non-Technical Universe (4 event cards + featured Esports)
- `/non-technical/events/:eventId` — Individual non-tech event detail
- `/fun/events/:eventId` — Individual Fun Event detail
- `/schedule` — Schedule page
- `/contact` — Contact & venue page
- `/login`, `/signup`, `/complete-profile` — Authentication/profile UI (backend not connected)
- `/register` and `/register/:universe` — Registration review preview
- `/my-registrations` — Dashboard UI (backend not connected)
- `*` — Branded 404 page

**Visual system:**

- AURIX brand: Obsidian + Aurora Violet + Electric Blue + Cyber Cyan palette
- Space Grotesk (headings) + Inter (body) from Google Fonts
- Cinematic intro sequence (GSAP timeline, skip button, automatic 10-second exit, session-storage guard)
- CSS/SVG portal with dimension-aware colour shifting
- Dimension Transition overlay (GSAP burst animation)
- Navbar: GSAP entrance, scroll backdrop, hide-on-scroll, dimension-aware accent, mobile drawer
- Framer Motion page transitions + scroll reveal animations
- GSAP ScrollTrigger section reveals throughout homepage
- Countdown timer (live, to 30 Jan 2027)
- Two visual universes: Technical (blue/grid) and Non-Technical (magenta/organic)
- Esports featured card with payment note
- Fun Events cards display only their existing event names
- Awards section (Gold/Silver/Bronze + certificates)
- Responsive on desktop, tablet, and mobile

**Data:**

- Centralized event catalog → `src/data/events.js` (4 technical + 5 non-technical = 9 main events; 3 Fun Event entries)
- All placeholders clearly marked TBD — zero invented content

---

## ⏳ Not Yet Connected (backend Phase 7–9)

| Feature               | Status                                                            |
| --------------------- | ----------------------------------------------------------------- |
| Login / JWT auth      | UI present; no backend project or live endpoint in this workspace |
| Registration submit   | Frontend review only; no data submitted or stored                 |
| My Registrations data | UI present; API unavailable                                       |
| MySQL database        | Not present or verified                                           |
| Excel export          | Not present or verified                                           |
| Student verification  | Not present or verified                                           |

---

## 🚀 To Run

```powershell
cd "c:\Users\acer\OneDrive - ELCOT\Desktop\Symposium\frontend"
npm run dev
# Open: http://localhost:5173
```

## 🏗 To Build for Production

```powershell
npm run build
# Output: dist/
```

---

## 📌 Content to Update (in src/data/events.js)

- 9 main event names, descriptions, rules, team sizes (4 technical + 5 non-technical)
- Chief Guest name, designation, photo
- Schedule timings
- Coordinator contacts
- Venue address
- Esports entry fee
- Fun Event names

---

## Backend integration (future work)

- Initialize Maven project
- Configure MySQL datasource
- Create JPA entities (users, events, registrations, teams)
- Implement JWT auth endpoints
- Registration API
- Excel export (Apache POI)
