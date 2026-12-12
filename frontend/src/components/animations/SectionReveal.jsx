import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * SectionReveal
 * Wraps any content and animates it into view when it enters the viewport.
 * Props:
 *   variant  — 'up' | 'left' | 'right' | 'scale' | 'fade'  (default: 'up')
 *   delay    — additional delay in seconds
 *   className — extra classes on the wrapper div
 *   once     — only trigger once (default: true)
 *   threshold— IntersectionObserver threshold (default: 0.1)
 */
const variants = {
  up:    { hidden: { opacity: 0, y: 50 },   visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -50 },  visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 50 },   visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } },
  fade:  { hidden: { opacity: 0 },           visible: { opacity: 1 } },
}

export default function SectionReveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  once = true,
  threshold = 0.1,
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: threshold })
  const prefersReducedMotion = useReducedMotion()
  const MotionTag = motion[Tag] ?? motion.div

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={prefersReducedMotion ? false : 'hidden'}
      animate={prefersReducedMotion || isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.7, ease: [0.0, 0.0, 0.2, 1.0], delay: prefersReducedMotion ? 0 : delay }}
    >
      {children}
    </MotionTag>
  )
}
