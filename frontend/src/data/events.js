/**
 * AURIX 2027 — Centralized Event Data
 *
 * All event information lives here. Update this file when details are finalized.
 * "coming_soon" flag controls what is displayed to users.
 */

// ─── Technical Events ──────────────────────────────────────────────────────────
export const technicalEvents = [
  {
    id: 'tech-01',
    slug: 'tech-01',
    universe: 'technical',
    title: 'Technical Event 1',           // TODO: Replace with actual event name
    shortTitle: 'Event 01',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],                              // TODO: Populate with actual rules
    participationType: 'TBD',              // 'individual' | 'team' | 'both'
    teamSize: { min: null, max: null },    // TODO: Set per event
    coordinator: {
      name: 'TBD',
      phone: 'TBD',
      email: 'TBD',
    },
    prize: {
      first: 'Gold Medal',
      second: 'Silver Medal',
      third: 'Bronze Medal',
    },
    registrationOpen: false,
    coming_soon: true,
    icon: 'cpu',                           // lucide icon name hint
    accent: '#1677FF',
  },
  {
    id: 'tech-02',
    slug: 'tech-02',
    universe: 'technical',
    title: 'Technical Event 2',
    shortTitle: 'Event 02',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'code-2',
    accent: '#542BCE',
  },
  {
    id: 'tech-03',
    slug: 'tech-03',
    universe: 'technical',
    title: 'Technical Event 3',
    shortTitle: 'Event 03',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'database',
    accent: '#20E3D2',
  },
  {
    id: 'tech-04',
    slug: 'tech-04',
    universe: 'technical',
    title: 'Technical Event 4',
    shortTitle: 'Event 04',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'network',
    accent: '#1677FF',
  },
]

// ─── Non-Technical Events ──────────────────────────────────────────────────────
export const nonTechnicalEvents = [
  {
    id: 'nontech-01',
    slug: 'nontech-01',
    universe: 'non-technical',
    title: 'Non-Technical Event 1',
    shortTitle: 'Event 01',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'music',
    accent: '#E0399B',
    isEsports: false,
  },
  {
    id: 'nontech-02',
    slug: 'nontech-02',
    universe: 'non-technical',
    title: 'Non-Technical Event 2',
    shortTitle: 'Event 02',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'mic-2',
    accent: '#FF6B6B',
    isEsports: false,
  },
  {
    id: 'nontech-03',
    slug: 'nontech-03',
    universe: 'non-technical',
    title: 'Non-Technical Event 3',
    shortTitle: 'Event 03',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'palette',
    accent: '#9B4FD4',
    isEsports: false,
  },
  {
    id: 'nontech-04',
    slug: 'nontech-04',
    universe: 'non-technical',
    title: 'Non-Technical Event 4',
    shortTitle: 'Event 04',
    tagline: 'Details will be announced soon.',
    description: 'Details will be announced soon.',
    longDescription: 'Details will be announced soon. Stay tuned for updates.',
    about: 'Details will be announced soon.',
    rules: [],
    participationType: 'TBD',
    teamSize: { min: null, max: null },
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: true,
    icon: 'sparkles',
    accent: '#9B4FD4',
    isEsports: false,
  },
  {
    id: 'esports',
    slug: 'esports',
    universe: 'non-technical',
    title: 'Esports',
    shortTitle: 'Esports',
    tagline: 'Game. Compete. Conquer.',
    description: 'The ultimate gaming showdown — register and pay entry fee directly to the Symposium Head.',
    longDescription: 'Compete in an electrifying esports tournament at AURIX 2027. Register and pay the entry fee directly to the Symposium Head. Payment confirmation is handled offline.',
    about: 'An electrifying competitive gaming tournament that brings together the best gamers on campus.',
    rules: [],                              // TODO: Populate with actual game rules
    participationType: 'team',
    teamSize: { min: null, max: null },    // TODO: Set esports team size
    coordinator: { name: 'TBD', phone: 'TBD', email: 'TBD' },
    prize: { first: 'Gold Medal', second: 'Silver Medal', third: 'Bronze Medal' },
    registrationOpen: false,
    coming_soon: false,
    isEsports: true,
    esportsNote: 'Register and pay the entry fee directly to the Symposium Head.',
    entryFee: 'TBD',                       // TODO: Confirm entry fee
    icon: 'gamepad-2',
    accent: '#FF6B6B',
  },
]

// ─── Fun Events ────────────────────────────────────────────────────────────────
export const funEvents = [
  {
    id: 'fun-01',
    title: 'Fun Event 1',                  // TODO: Replace with actual event name
    description: 'Details will be announced soon.',
    icon: 'star',
    coming_soon: true,
  },
  {
    id: 'fun-02',
    title: 'Fun Event 2',
    description: 'Details will be announced soon.',
    icon: 'zap',
    coming_soon: true,
  },
  {
    id: 'fun-03',
    title: 'Fun Event 3',
    description: 'Details will be announced soon.',
    icon: 'sparkles',
    coming_soon: true,
  },
]

// ─── Chief Guest ───────────────────────────────────────────────────────────────
export const chiefGuest = {
  name: 'TBD',                             // TODO: Replace with actual name
  designation: 'TBD',                      // TODO: Replace with actual designation
  organization: 'TBD',                     // TODO: Replace with actual organization
  bio: 'Details will be announced soon.',
  photo: null,                             // TODO: Set to image path when available
}

// ─── Schedule ──────────────────────────────────────────────────────────────────
export const schedule = [
  {
    id: 'sch-01',
    time: 'TBD',
    title: 'Registration & Check-In',
    description: 'Participant registration and check-in begins.',
  },
  {
    id: 'sch-02',
    time: 'TBD',
    title: 'Inauguration',
    description: 'Official inauguration of AURIX 2027.',
  },
  {
    id: 'sch-03',
    time: 'TBD',
    title: 'Technical Events',
    description: 'Technical events commence.',
  },
  {
    id: 'sch-04',
    time: 'TBD',
    title: 'Non-Technical Events',
    description: 'Non-technical and fun events.',
  },
  {
    id: 'sch-05',
    time: 'TBD',
    title: 'Prize Distribution',
    description: 'Awards and certificate distribution ceremony.',
  },
]

// ─── Venue & Contact ───────────────────────────────────────────────────────────
export const venueInfo = {
  college: 'New Prince Shri Bhavani Arts and Science College',
  department: 'Department of Computer Science',
  venue: 'TBD',                           // TODO: Set venue hall/auditorium
  address: 'TBD',                         // TODO: Set full address
  mapUrl: null,                           // TODO: Set Google Maps embed URL
  contacts: [
    { name: 'TBD', role: 'Symposium Head', phone: 'TBD', email: 'TBD' },
    { name: 'TBD', role: 'Technical Coordinator', phone: 'TBD', email: 'TBD' },
    { name: 'TBD', role: 'Non-Technical Coordinator', phone: 'TBD', email: 'TBD' },
  ],
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export const getEventById = (id) =>
  [...technicalEvents, ...nonTechnicalEvents].find((e) => e.id === id || e.slug === id)

export const getTechnicalEventById = (id) =>
  technicalEvents.find((e) => e.id === id || e.slug === id)

export const getNonTechnicalEventById = (id) =>
  nonTechnicalEvents.find((e) => e.id === id || e.slug === id)
