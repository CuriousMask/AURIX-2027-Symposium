import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useScrollReveal
 * Attaches a GSAP ScrollTrigger reveal to a ref.
 *
 * @param {object} options
 *   from       — gsap fromVars  (default: { opacity:0, y:50 })
 *   to         — gsap toVars    (default: { opacity:1, y:0, duration:0.8 })
 *   trigger    — trigger element override (defaults to ref itself)
 *   start      — ScrollTrigger start  (default: 'top 85%')
 *   once       — only fire once (default: true)
 *   scrub      — scrub value  (default: false)
 *   stagger    — stagger children by selector string (default: null)
 *
 * Returns the ref to attach to your element.
 */
export function useScrollReveal({
  from     = { opacity: 0, y: 50 },
  to       = { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
  start    = 'top 85%',
  once     = true,
  scrub    = false,
  stagger  = null,
} = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const target = stagger ? el.querySelectorAll(stagger) : el

    gsap.set(target, from)

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once,
      onEnter: () => {
        gsap.to(target, {
          ...to,
          stagger: stagger ? 0.12 : 0,
        })
      },
      scrub: scrub || false,
    })

    return () => st.kill()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return ref
}

/**
 * useParallax
 * Simple parallax on scroll via ScrollTrigger scrub.
 *
 * @param {number} speed  — multiplier (0.1 = slow, 0.5 = fast)
 * @param {string} prop   — CSS property ('y' | 'x')
 * Returns ref.
 */
export function useParallax(speed = 0.2, prop = 'y') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const st = ScrollTrigger.create({
      trigger: el,
      start:   'top bottom',
      end:     'bottom top',
      scrub:   true,
      onUpdate: (self) => {
        const val = self.progress * 100 * speed * (prop === 'y' ? 1 : 1)
        gsap.set(el, { [prop]: `${val}px` })
      },
    })

    return () => st.kill()
  }, [speed, prop])

  return ref
}

/**
 * useTextReveal
 * Staggers child spans/words into view.
 * Wrap text in <span> children before using.
 */
export function useTextReveal(selector = 'span', delay = 0) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll(selector)
    if (!children.length) return

    gsap.set(children, { y: '110%', opacity: 0 })

    const st = ScrollTrigger.create({
      trigger: el,
      start:   'top 88%',
      once:    true,
      onEnter: () => {
        gsap.to(children, {
          y:        '0%',
          opacity:  1,
          duration: 0.65,
          ease:     'power3.out',
          stagger:  0.08,
          delay,
        })
      },
    })

    return () => st.kill()
  }, [selector, delay])

  return ref
}
