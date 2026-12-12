import React from 'react'
import { motion } from 'framer-motion'

/**
 * AurixLogo
 * Custom SVG wordmark with inline portal symbol.
 * Props:
 *   size    — 'sm' | 'md' | 'lg' | 'xl'
 *   variant — 'full' | 'icon' | 'stacked'
 *   animate — boolean — whether to run entrance animation
 *   className
 */
const sizes = {
  sm: { h: 28, iconSize: 20 },
  md: { h: 36, iconSize: 26 },
  lg: { h: 48, iconSize: 36 },
  xl: { h: 64, iconSize: 48 },
}

export default function AurixLogo({
  size = 'md',
  variant = 'full',
  animate = false,
  className = '',
}) {
  const { h, iconSize } = sizes[size]

  const PortalIcon = ({ s }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer ring */}
      <circle cx="24" cy="24" r="21" stroke="url(#lg1)" strokeWidth="1.5" strokeDasharray="4 2" />
      {/* Middle ring */}
      <circle cx="24" cy="24" r="15" stroke="url(#lg2)" strokeWidth="1" opacity="0.7" />
      {/* Inner core */}
      <circle cx="24" cy="24" r="8" fill="url(#lg3)" />
      {/* Cross lines */}
      <line x1="24" y1="3" x2="24" y2="10" stroke="#1677FF" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="24" y1="38" x2="24" y2="45" stroke="#1677FF" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="24" x2="10" y2="24" stroke="#20E3D2" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="38" y1="24" x2="45" y2="24" stroke="#20E3D2" strokeWidth="1.5" strokeLinecap="round" />
      {/* Gradient defs */}
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#542BCE" />
          <stop offset="0.5" stopColor="#1677FF" />
          <stop offset="1" stopColor="#20E3D2" />
        </linearGradient>
        <linearGradient id="lg2" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1677FF" stopOpacity="0.8" />
          <stop offset="1" stopColor="#20E3D2" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="lg3" cx="50%" cy="50%" r="50%">
          <stop stopColor="#542BCE" />
          <stop offset="1" stopColor="#1677FF" />
        </radialGradient>
      </defs>
    </svg>
  )

  if (variant === 'icon') {
    return (
      <motion.div
        className={className}
        initial={animate ? { opacity: 0, scale: 0 } : false}
        animate={animate ? { opacity: 1, scale: 1 } : false}
        transition={{ duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0] }}
      >
        <PortalIcon s={iconSize} />
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`flex items-center gap-2.5 ${className}`}
      initial={animate ? { opacity: 0 } : false}
      animate={animate ? { opacity: 1 } : false}
      transition={{ duration: 0.5 }}
    >
      <PortalIcon s={iconSize} />
      <svg
        height={h}
        viewBox="0 0 160 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="AURIX"
      >
        {/* AURIX wordmark — custom geometric letterforms */}
        <text
          x="0"
          y="30"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          fontSize="32"
          letterSpacing="-1"
          fill="url(#wordGrad)"
        >
          AURIX
        </text>
        <defs>
          <linearGradient id="wordGrad" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F4F5FA" />
            <stop offset="0.6" stopColor="#F4F5FA" />
            <stop offset="1" stopColor="#20E3D2" />
          </linearGradient>
        </defs>
      </svg>
      {variant === 'full' && (
        <span
          style={{ height: h, fontSize: h * 0.22 }}
          className="font-body font-medium tracking-widest text-ice/40 uppercase self-end pb-1"
        >
          2027
        </span>
      )}
    </motion.div>
  )
}
