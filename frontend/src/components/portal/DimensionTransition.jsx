import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { useDimension } from '../../context/DimensionContext'

/**
 * DimensionTransition
 * Cinematic full-screen overlay that plays when switching dimensions.
 * Place once at the app root (inside MainLayout).
 *
 * Sequence:
 *  1. Obsidian curtain drops over current page  (0.00–0.25s)
 *  2. Portal rings burst in from centre, staggered (0.15–0.70s)
 *  3. Core orb pulses with destination colour   (0.40–0.70s)
 *  4. Dimension label fades in                   (0.60s)
 *  5. Everything explodes outward / fades        (0.80–1.10s)
 *  6. New page content fades in underneath       (handled by AnimatePresence in MainLayout)
 *
 * Technical → Non-Technical:  blue/violet → magenta/coral
 * Non-Technical → Technical:  magenta/coral → blue/violet
 */

const PALETTES = {
  technical: {
    ring1:   '#1677FF',
    ring2:   '#20E3D2',
    core:    '#542BCE',
    label:   'Technical Universe',
    glow:    'rgba(22,119,255,0.6)',
  },
  'non-technical': {
    ring1:   '#E0399B',
    ring2:   '#FF6B6B',
    core:    '#9B4FD4',
    label:   'Non-Technical Universe',
    glow:    'rgba(224,57,155,0.6)',
  },
  neutral: {
    ring1:   '#542BCE',
    ring2:   '#1677FF',
    core:    '#20E3D2',
    label:   'AURIX 2027',
    glow:    'rgba(84,43,206,0.6)',
  },
}

const RING_SIZES = [340, 260, 190, 130, 80, 46]

export default function DimensionTransition() {
  const { isTransitioning, dimension } = useDimension()
  const overlayRef  = useRef(null)
  const ringsRef    = useRef([])
  const coreRef     = useRef(null)
  const labelRef    = useRef(null)
  const tlRef       = useRef(null)

  const p = PALETTES[dimension] ?? PALETTES.neutral

  useEffect(() => {
    if (!isTransitioning) return
    if (!overlayRef.current) return

    // Kill any running tl
    if (tlRef.current) tlRef.current.kill()

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tlRef.current = tl

      // ── Curtain in ──────────────────────────────────────────────────
      gsap.set(overlayRef.current, { opacity: 0 })
      tl.to(overlayRef.current, { opacity: 1, duration: 0.2, ease: 'power2.in' }, 0)

      // ── Rings burst in ──────────────────────────────────────────────
      ringsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.set(el, { scale: 0, opacity: 0, rotation: -90 + i * 15 })
        tl.to(el, {
          scale:    1,
          opacity:  0.65 - i * 0.08,
          rotation: `+=${360}`,
          duration: 0.55,
          ease:     'expo.out',
        }, 0.1 + i * 0.055)
      })

      // ── Core pulse ──────────────────────────────────────────────────
      if (coreRef.current) {
        gsap.set(coreRef.current, { scale: 0, opacity: 0 })
        tl.to(coreRef.current, {
          scale:   1,
          opacity: 1,
          duration: 0.4,
          ease:    'back.out(1.6)',
        }, 0.35)
        tl.to(coreRef.current, {
          scale:   1.15,
          duration: 0.25,
          ease:    'sine.inOut',
          yoyo:    true,
          repeat:  1,
        }, 0.75)
      }

      // ── Label ────────────────────────────────────────────────────────
      if (labelRef.current) {
        gsap.set(labelRef.current, { opacity: 0, y: 12 })
        tl.to(labelRef.current, {
          opacity: 1,
          y:       0,
          duration: 0.35,
          ease:    'power2.out',
        }, 0.6)
      }

      // ── Hold ─────────────────────────────────────────────────────────
      tl.to({}, { duration: 0.15 })

      // ── Burst out ────────────────────────────────────────────────────
      ringsRef.current.forEach((el, i) => {
        if (!el) return
        tl.to(el, {
          scale:   2.2 + i * 0.3,
          opacity: 0,
          duration: 0.35,
          ease:    'power2.in',
        }, tl.duration() - 0.05 - i * 0.02)
      })

      tl.to([coreRef.current, labelRef.current], {
        opacity: 0,
        duration: 0.25,
        ease:    'power2.in',
      }, tl.duration() - 0.3)

      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease:    'power2.inOut',
      }, tl.duration() - 0.25)

    }, overlayRef)

    return () => ctx.revert()
  }, [isTransitioning, dimension])

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="dim-transition"
          className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Background fill */}
          <div
            ref={overlayRef}
            className="absolute inset-0"
            style={{ background: '#080B16', opacity: 0 }}
          />

          {/* Rings */}
          <div className="relative flex items-center justify-center">
            {RING_SIZES.map((size, i) => (
              <div
                key={i}
                ref={el => { ringsRef.current[i] = el }}
                className="absolute rounded-full"
                style={{
                  width:       size,
                  height:      size,
                  border:      `${i < 2 ? 1.5 : 1}px solid ${i % 2 === 0 ? p.ring1 : p.ring2}`,
                  opacity:     0,
                  boxShadow:   i < 2 ? `0 0 12px ${i % 2 === 0 ? p.ring1 : p.ring2}66` : 'none',
                }}
              />
            ))}

            {/* Core orb */}
            <div
              ref={coreRef}
              className="relative rounded-full z-10 flex items-center justify-center"
              style={{
                width:      68,
                height:     68,
                background: `radial-gradient(circle at 35% 35%, ${p.ring2}, ${p.ring1} 55%, ${p.core})`,
                boxShadow:  `0 0 40px 12px ${p.glow}, 0 0 80px 24px ${p.ring1}44`,
                opacity:     0,
              }}
            >
              {/* Inner mark */}
              <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" stroke={p.ring2} strokeWidth="1.5" strokeDasharray="6 3" />
                <circle cx="24" cy="24" r="12" stroke={p.ring1} strokeWidth="1" opacity="0.6" />
                <circle cx="24" cy="24" r="5"  fill={p.ring2} opacity="0.9" />
              </svg>
            </div>

            {/* Label */}
            <p
              ref={labelRef}
              className="absolute font-body font-medium text-xs tracking-widest uppercase"
              style={{
                top:     '50%',
                marginTop: 54,
                color:   p.ring1,
                opacity: 0,
                whiteSpace: 'nowrap',
              }}
            >
              {p.label}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
