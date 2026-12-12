# AURIX 2027 — Project Status

**Last Updated:** MVP Sprint complete — build passing

---

## ✅ Phases 1 & 2 — Complete (Frontend MVP)

### Build status
- `npm run build` → ✓ exits 0, 2019 modules, no errors
- Dev server: `npm run dev` → http://localhost:5173

### What works (browser-ready)

**All 13 routes render:**
- `/` — Full homepage: hero with live countdown, About, Chief Guest, Technical preview, Non-Technical preview, Prizes, Schedule, Gallery, Contact, Fun Events
- `/about` — About page
- `/technical` — Technical Universe (4 event cards)
- `/technical/events/:eventId` — Individual tech event detail
- `/non-technical` — Non-Technical Universe (3 events + Esports featured)
- `/non-technical/events/:eventId` — Individual non-tech event detail
- `/schedule` — Schedule page
- `/gallery` — Gallery page
- `/contact` — Contact & venue page
- `/login` — Login form (UI complete, backend not connected)
- `/register/:universe` — Registration form (UI complete, backend not connected)
- `/my-registrations` — Dashboard (UI complete, backend not connected)
- `*` — Branded 404 page

**Visual system:**
- AURIX brand: Obsidian + Aurora Violet + Electric Blue + Cyber Cyan palette
- Space Grotesk (headings) + Inter (body) from Google Fonts
- Cinematic intro sequence (GSAP timeline, skippable, session-storage guard)
- CSS/SVG portal with dimension-aware colour shifting
- Dimension Transition overlay (GSAP burst animation)
- Navbar: GSAP entrance, scroll backdrop, hide-on-scroll, dimension-aware accent, mobile drawer
- Framer Motion page transitions + scroll reveal animations
- GSAP ScrollTrigger section reveals throughout homepage
- Countdown timer (live, to 30 Jan 2027)
- Two visual universes: Technical (blue/grid) and Non-Technical (magenta/organic)
- Esports featured card with payment note
- Awards section (Gold/Silver/Bronze + certificates)
- Responsive on desktop, tablet, and mobile

**Data:**
- All 8 events, Fun Events, Chief Guest, Schedule, Venue → `src/data/events.js`
- All placeholders clearly marked TBD — zero invented content

---

## ⏳ Not Yet Connected (backend Phase 7–9)

| Feature | Status |
|---------|--------|
| Login / JWT auth | UI done, API endpoints not live |
| Registration submit | UI done, API endpoints not live |
| My Registrations data | UI done, API endpoints not live |
| MySQL database | Not initialized |
| Excel export | Not implemented |
| Student verification | Not implemented |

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

- 8 event names, descriptions, rules, team sizes
- Chief Guest name, designation, photo
- Schedule timings
- Coordinator contacts
- Venue address
- Esports entry fee
- Fun Event names

---

## Next: Phase 3 — Backend (Spring Boot + MySQL)

- Initialize Maven project
- Configure MySQL datasource
- Create JPA entities (users, events, registrations, teams)
- Implement JWT auth endpoints
- Registration API
- Excel export (Apache POI)
