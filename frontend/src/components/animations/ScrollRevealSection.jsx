import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * ScrollRevealSection
 * GSAP ScrollTrigger wrapper — animates children in when they enter the viewport.
 *
 * Props:
 *   className   — wrapper class
 *   variant     — 'up' | 'left' | 'right' | 'scale' | 'fade'
 *   delay       — seconds
 *   staggerChildren — selector string; if set, staggers matching children
 *   once        — only trigger once (default true)
 *   as          — HTML tag (default 'div')
 */
const FROM = {
  up:    { opacity: 0, y: 55 },
  left:  { opacity: 0, x: -55 },
  right: { opacity: 0, x: 55 },
  scale: { opacity: 0, scale: 0.88 },
  fade:  { opacity: 0 },
}

const TO = {
  up:    { opacity: 1, y: 0,     duration: 0.75, ease: 'power3.out' },
  left:  { opacity: 1, x: 0,     duration: 0.75, ease: 'power3.out' },
  right: { opacity: 1, x: 0,     duration: 0.75, ease: 'power3.out' },
  scale: { opacity: 1, scale: 1, duration: 0.65, ease: 'back.out(1.2)' },
  fade:  { opacity: 1,           duration: 0.6,  ease: 'power2.out' },
}

export default function ScrollRevealSection({
  children,
  className = '',
  variant   = 'up',
  delay     = 0,
  staggerChildren = null,
  once      = true,
  as: Tag   = 'div',
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = staggerChildren ? el.querySelectorAll(staggerChildren) : el
    let revealTween
    gsap.set(target, FROM[variant] ?? FROM.up)

    const st = ScrollTrigger.create({
      trigger: el,
      start:   'top 87%',
      once,
      onEnter: () => {
        revealTween = gsap.to(target, {
          ...(TO[variant] ?? TO.up),
          delay,
          stagger: staggerChildren ? 0.1 : 0,
        })
      },
    })

    return () => {
      st.kill()
      revealTween?.kill()
    }
  }, [variant, delay, staggerChildren, once])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
