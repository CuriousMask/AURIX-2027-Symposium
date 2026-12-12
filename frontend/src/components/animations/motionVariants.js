/**
 * AURIX 2027 — Shared Framer Motion Variants
 * Centralised so the same easing and timing are consistent site-wide.
 */

// ─── Easing curves ─────────────────────────────────────────────────────────────
export const ease = {
  out:      [0.0, 0.0, 0.2, 1.0],
  in:       [0.4, 0.0, 1.0, 1.0],
  inOut:    [0.4, 0.0, 0.2, 1.0],
  spring:   { type: 'spring', stiffness: 100, damping: 20 },
  bouncy:   { type: 'spring', stiffness: 200, damping: 15 },
  gentle:   { type: 'spring', stiffness: 60,  damping: 20 },
}

// ─── Fade variants ────────────────────────────────────────────────────────────
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: ease.out } },
}

export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
}

export const fadeDown = {
  hidden:  { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.out } },
}

export const fadeLeft = {
  hidden:  { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: ease.out } },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: ease.out } },
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: ease.out } },
}

// ─── Stagger containers ───────────────────────────────────────────────────────
export const staggerContainer = (stagger = 0.1, delayChildren = 0) => ({
  hidden:  {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

export const staggerFadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.out } },
}

// ─── Text reveal ──────────────────────────────────────────────────────────────
export const maskReveal = {
  hidden:  { clipPath: 'inset(0 100% 0 0)' },
  visible: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.8, ease: ease.out } },
}

export const wordReveal = {
  hidden:  { opacity: 0, y: '110%' },
  visible: { opacity: 1, y: '0%', transition: { duration: 0.6, ease: ease.out } },
}

// ─── Page transitions ─────────────────────────────────────────────────────────
export const pageTransition = {
  initial:  { opacity: 0, y: 20 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } },
  exit:     { opacity: 0, y: -10, transition: { duration: 0.3, ease: ease.in } },
}

export const pageTransitionSlide = {
  initial:  { opacity: 0, x: 60 },
  animate:  { opacity: 1, x: 0, transition: { duration: 0.5, ease: ease.out } },
  exit:     { opacity: 0, x: -40, transition: { duration: 0.3, ease: ease.in } },
}

// ─── Dimension Shift ─────────────────────────────────────────────────────────
export const dimensionOverlay = {
  initial:  { opacity: 0, scale: 0 },
  animate:  { opacity: 1, scale: 1,  transition: { duration: 0.4, ease: ease.inOut } },
  exit:     { opacity: 0, scale: 1.5, transition: { duration: 0.4, ease: ease.in } },
}

// ─── Portal ring ──────────────────────────────────────────────────────────────
export const portalRingPulse = {
  animate: {
    scale:   [1, 1.05, 1],
    opacity: [0.6, 1, 0.6],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

// ─── Hover interactions ───────────────────────────────────────────────────────
export const hoverLift = {
  whileHover: { y: -4, transition: { duration: 0.2, ease: ease.out } },
  whileTap:   { y: 0,  scale: 0.98 },
}

export const hoverScale = {
  whileHover: { scale: 1.03, transition: { duration: 0.2, ease: ease.out } },
  whileTap:   { scale: 0.97 },
}

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 30px rgba(22,119,255,0.4)',
    transition: { duration: 0.3 },
  },
}
