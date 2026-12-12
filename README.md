# AURIX 2027

**Where Tech Meets Talent. Ignite. Innovate. Inspire.**

Annual National Symposium — Department of Computer Science  
New Prince Shri Bhavani Arts and Science College  
**30 January 2027**

---

## Overview

AURIX 2027 is a premium, cinematic symposium website featuring:
- Two distinct visual universes (Technical and Non-Technical)
- Cinematic intro and dimension-shift transitions
- Frontend registration and authentication interfaces
- Registration review is a frontend preview; no backend is included in this workspace

---

## Quick Start

### Frontend

```powershell
cd frontend
npm install
npm run dev
```
Opens at: http://localhost:5173

### Backend

The backend is planned but is not present in this workspace. The frontend API proxy targets `http://localhost:8080` for future integration.

---

## Project Structure

```
Symposium/
├── frontend/          React + Vite
├── backend/           Planned; not present
├── PROJECT_STATUS.md  Development progress
└── README.md
```

---

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Animation | Framer Motion 11, GSAP 3 |
| 3D | Three.js / React Three Fiber |
| Routing | React Router 6 |
| HTTP | Axios |
| Icons | Lucide React |
| Backend | Planned; not present in this workspace |
| Auth / database / reports | Not connected or verified |

---

## Brand Colors

| Color | Hex |
|-------|-----|
| Obsidian | #080B16 |
| Aurora Violet | #542BCE |
| Electric Blue | #1677FF |
| Cyber Cyan | #20E3D2 |
| Ice White | #F4F5FA |
| Graphite | #252A3B |

Non-Technical Universe accents: Magenta `#E0399B`, Coral `#FF6B6B`, Warm Purple `#9B4FD4`

---

## Content Configuration

All event data lives in `frontend/src/data/events.js`. Update this file when event details are finalized:

- Event names, descriptions, rules
- Team size limits per event
- Chief Guest details
- Schedule timings
- Coordinator contacts
- Venue information
- Esports entry fee

---

## Routes

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/about` | About AURIX |
| `/technical` | Technical Universe |
| `/technical/events/:eventId` | Technical Event Details |
| `/non-technical` | Non-Technical Universe |
| `/non-technical/events/:eventId` | Non-Technical Event Details |
| `/fun/events/:eventId` | Fun Event Details |
| `/schedule` | Schedule |
| `/contact` | Contact & Venue |
| `/register` | Registration preview for all configured events |
| `/register/:universe` | Legacy registration preview routes |
| `/login` | Participant Login |
| `/signup` | Participant Signup |
| `/complete-profile` | Profile completion |
| `/my-registrations` | Participant Dashboard |

---

## Development Phases

- [x] Phase 1 — Foundation
- [ ] Phase 2 — Brand & Motion System
- [ ] Phase 3 — Homepage polish
- [ ] Phase 4 — Technical Universe
- [ ] Phase 5 — Non-Technical Universe
- [ ] Phase 6 — Supporting pages
- [ ] Phase 7 — Backend (Spring Boot + MySQL)
- [ ] Phase 8 — Registration system
- [ ] Phase 9 — Excel reports
- [ ] Phase 10 — Testing & optimization

See `PROJECT_STATUS.md` for detailed progress.

---

*AURIX 2027 — Department of Computer Science, New Prince Shri Bhavani Arts and Science College*
