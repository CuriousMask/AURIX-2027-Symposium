import React, { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import AurixLogo from '../common/AurixLogo'

/**
 * IntroSequence — GSAP-driven cinematic opening
 *
 * Timeline:
 *  0.0s  Background settles, particles seed
 *  0.3s  Portal rings burst in from centre (staggered)
 *  0.9s  Core orb appears with glow pulse
 *  1.2s  Logo reveals with mask-wipe + upward drift
 *  1.8s  Tagline fades in letter-by-letter
 *  2.4s  Loading bar sweeps left→right
 *  3.0s  Entire sequence fades out → onComplete fires
 *
 * Session-storage guard: won't replay within the same browser session.
 * User can skip at any time.
 */

const RING_SIZES  = [420, 320, 240, 170, 110, 68]
const RING_COLORS = ['#542BCE', '#1677FF', '#20E3D2', '#1677FF', '#542BCE', '#20E3D2']

export default function IntroSequence({ onComplete }) {
  const containerRef  = useRef(null)
  const ringsRef      = useRef([])
  const coreRef       = useRef(null)
  const logoRef       = useRef(null)
  const taglineRef    = useRef(null)
  const barRef        = useRef(null)
  const barFillRef    = useRef(null)
  const particlesRef  = useRef([])
  const tlRef         = useRef(null)
  const exitTweenRef  = useRef(null)
  const timerRef      = useRef(null)
  const isExitingRef  = useRef(false)
  const [mounted, setMounted] = useState(false)

  // Trigger once on mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const exitIntro = useCallback(() => {
    if (isExitingRef.current) return
    isExitingRef.current = true

    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (tlRef.current) {
      tlRef.current.kill()
      tlRef.current = null
    }

    if (containerRef.current) {
      gsap.killTweensOf(containerRef.current)
      exitTweenRef.current = gsap.to(containerRef.current, {
        opacity: 0,
        duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.12 : 0.35,
        ease: 'power2.inOut',
        onComplete: () => {
          sessionStorage.setItem('aurix_intro_seen', '1')
          onComplete()
        },
      })
    } else {
      sessionStorage.setItem('aurix_intro_seen', '1')
      onComplete()
    }
  }, [onComplete])

  useEffect(() => {
    if (!mounted) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ctx = gsap.context(() => {
        gsap.set(particlesRef.current, { opacity: 0 })
        gsap.set(ringsRef.current, { scale: 1, opacity: 0.22, rotation: 0 })
        gsap.set(coreRef.current, { scale: 1, opacity: 1 })
        gsap.set(logoRef.current, { y: 0, opacity: 1, clearProps: 'clipPath' })
        gsap.set(taglineRef.current?.querySelectorAll('.intro-word'), { y: 0, opacity: 1 })
        gsap.set(barFillRef.current, { scaleX: 1 })
      }, containerRef)
      return () => ctx.revert()
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tlRef.current = tl

      // ── 1. Seed particles ────────────────────────────────────────────
      particlesRef.current.forEach((el) => {
        if (!el) return
        gsap.set(el, { scale: 0, opacity: 0 })
        tl.to(el, {
          scale:   1 + Math.random(),
          opacity: 0.4 + Math.random() * 0.4,
          duration: 1.5 + Math.random(),
          ease:    'power1.inOut',
          repeat:   -1,
          yoyo:     true,
          delay:    Math.random() * 1.5,
        }, 0)
      })

      // ── 2. Portal rings burst in ─────────────────────────────────────
      ringsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.set(el, { scale: 0, opacity: 0, rotation: -180 + i * 30 })
        tl.to(el, {
          scale:    1,
          opacity:  0.5 - i * 0.06,
          rotation: `+=${360 + i * 20}`,
          duration: 1.1,
          ease:     'expo.out',
        }, 0.1 + i * 0.08)
      })

      // ── 3. Core orb ──────────────────────────────────────────────────
      if (coreRef.current) {
        gsap.set(coreRef.current, { scale: 0, opacity: 0 })
        tl.to(coreRef.current, {
          scale:    1,
          opacity:  1,
          duration: 0.6,
          ease:     'back.out(1.4)',
        }, 0.7)
        // Perpetual glow pulse (outside main tl, cleaned up on unmount via ctx)
        gsap.to(coreRef.current, {
          boxShadow: '0 0 60px 20px rgba(84,43,206,0.9), 0 0 120px 40px rgba(22,119,255,0.5)',
          scale:     1.08,
          duration:  1.2,
          ease:      'sine.inOut',
          repeat:    -1,
          yoyo:      true,
          delay:     1.0,
        })
      }

      // ── 4. Logo mask-wipe ────────────────────────────────────────────
      if (logoRef.current) {
        gsap.set(logoRef.current, {
          y:         30,
          opacity:   0,
          clipPath:  'inset(0 100% 0 0)',
        })
        tl.to(logoRef.current, {
          y:        0,
          opacity:  1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.75,
          ease:     'power3.out',
        }, 1.1)
      }

      // ── 5. Tagline stagger ───────────────────────────────────────────
      if (taglineRef.current) {
        const words = taglineRef.current.querySelectorAll('.intro-word')
        gsap.set(words, { y: 20, opacity: 0 })
        tl.to(words, {
          y:        0,
          opacity:  1,
          duration: 0.5,
          ease:     'power2.out',
          stagger:  0.1,
        }, 1.7)
      }

      // ── 6. Progress bar ──────────────────────────────────────────────
      if (barFillRef.current) {
        gsap.set(barFillRef.current, { scaleX: 0, transformOrigin: 'left center' })
        tl.to(barFillRef.current, {
          scaleX:   1,
          duration: 2.4,
          ease:     'none',
        }, 0.3)
      }

      // ── 7. Hold then exit ────────────────────────────────────────────
      tl.to({}, { duration: 0.4 }, 2.9)

    }, containerRef)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
      if (exitTweenRef.current) {
        exitTweenRef.current.kill()
        exitTweenRef.current = null
      }
      ctx.revert()
    }
  }, [mounted])

  useEffect(() => {
    if (!mounted) return
    timerRef.current = setTimeout(exitIntro, 10000)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [mounted, exitIntro])

  const skip = () => {
    exitIntro()
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[300] overflow-hidden"
      style={{ background: '#080B16' }}
      role="dialog"
      aria-label="AURIX 2027 introduction"
      aria-live="polite"
    >
      {/* ── Atmospheric particles ─────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            ref={el => { particlesRef.current[i] = el }}
            className="absolute rounded-full"
            style={{
              width:  2 + Math.random() * 3 + 'px',
              height: 2 + Math.random() * 3 + 'px',
              left:   Math.random() * 100 + '%',
              top:    Math.random() * 100 + '%',
              background: i % 3 === 0 ? '#1677FF' : i % 3 === 1 ? '#20E3D2' : '#542BCE',
            }}
          />
        ))}
      </div>

      {/* ── Grid overlay ──────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(22,119,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(22,119,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Portal rings ──────────────────────────────────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {RING_SIZES.map((size, i) => (
          <div
            key={i}
            ref={el => { ringsRef.current[i] = el }}
            className="absolute rounded-full"
            style={{
              width:  size,
              height: size,
              border: `${i < 2 ? 1.5 : 1}px solid ${RING_COLORS[i]}`,
              opacity: 0,
            }}
          />
        ))}

        {/* Core orb */}
        <div
          ref={coreRef}
          className="absolute rounded-full z-10"
          style={{
            width:  72,
            height: 72,
            background: 'radial-gradient(circle at 35% 35%, #542BCE, #1677FF 60%, #20E3D2)',
            boxShadow: '0 0 30px 10px rgba(84,43,206,0.6)',
          }}
        />
      </div>

      {/* ── Logo + tagline ────────────────────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pointer-events-none z-20">
        <div ref={logoRef}>
          <AurixLogo size="xl" variant="full" />
        </div>

        <div ref={taglineRef} className="flex items-center gap-2 flex-wrap justify-center">
          {['Where', 'Tech', 'Meets', 'Talent.'].map((word, i) => (
            <span
              key={i}
              className="intro-word font-display text-base sm:text-xl tracking-widest text-ice/60"
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* ── Progress bar ──────────────────────────────────────────────── */}
      <div
        ref={barRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-px overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.08)' }}
      >
        <div
          ref={barFillRef}
          className="h-full"
          style={{
            background: 'linear-gradient(90deg, #542BCE, #1677FF, #20E3D2)',
          }}
        />
      </div>

      {/* ── Skip button ───────────────────────────────────────────────── */}
      <button
        onClick={skip}
        className="absolute bottom-10 right-8 text-xs font-body text-ice/25
                   hover:text-ice/50 tracking-widest uppercase transition-colors z-30
                   focus:outline-none focus-visible:text-ice/70"
        aria-label="Skip introduction"
      >
        Skip ›
      </button>
    </div>
  )
}
