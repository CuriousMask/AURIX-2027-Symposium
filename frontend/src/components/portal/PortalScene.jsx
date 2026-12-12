import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useDimension } from '../../context/DimensionContext'

/**
 * PortalScene
 * Renders the ELECTRIC DIMENSION portal using CSS/SVG animations.
 * This version is used throughout the site as a recurring visual motif.
 * Three.js is used only for the main hero — this lightweight version
 * works everywhere else without GPU overhead.
 *
 * Props:
 *   size    — number (px) default 400
 *   variant — 'hero' | 'transition' | 'mini'
 *   className
 */
export default function PortalScene({ size = 400, variant = 'hero', className = '' }) {
  const { dimension } = useDimension()

  const isTech = dimension === 'technical'
  const isNT   = dimension === 'non-technical'

  // Colors shift per dimension
  const colors = useMemo(() => ({
    ring1: isTech ? '#1677FF' : isNT ? '#E0399B' : '#542BCE',
    ring2: isTech ? '#20E3D2' : isNT ? '#FF6B6B' : '#1677FF',
    ring3: isTech ? '#542BCE' : isNT ? '#9B4FD4' : '#20E3D2',
    core:  isTech ? '#1677FF' : isNT ? '#E0399B' : '#542BCE',
    glow:  isTech
      ? 'rgba(22,119,255,0.25)'
      : isNT
      ? 'rgba(224,57,155,0.25)'
      : 'rgba(84,43,206,0.25)',
  }), [isNT, isTech])

  const r = size / 2
  const rings = [
    { r: r * 0.95, dash: '8 4', speed: 30, opacity: 0.4,  color: colors.ring1, dir: 1 },
    { r: r * 0.78, dash: '6 3', speed: 20, opacity: 0.55, color: colors.ring2, dir: -1 },
    { r: r * 0.62, dash: '4 2', speed: 15, opacity: 0.65, color: colors.ring3, dir: 1 },
    { r: r * 0.46, dash: '3 2', speed: 10, opacity: 0.75, color: colors.ring1, dir: -1 },
    { r: r * 0.30, dash: '2 2', speed: 8,  opacity: 0.85, color: colors.ring2, dir: 1 },
  ]

  if (variant === 'mini') {
    return (
      <div
        className={`relative flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <PortalSVG size={size} rings={rings} colors={colors} r={r} />
      </div>
    )
  }

  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: `radial-gradient(ellipse at center, ${colors.glow} 0%, transparent 70%)` }}
      />
      <PortalSVG size={size} rings={rings} colors={colors} r={r} />
    </motion.div>
  )
}

function PortalSVG({ size, rings, colors, r }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="portalCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor={colors.core}  stopOpacity="1" />
          <stop offset="40%"  stopColor={colors.ring3} stopOpacity="0.6" />
          <stop offset="100%" stopColor="transparent"  stopOpacity="0" />
        </radialGradient>
        <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor={colors.ring1} stopOpacity="0.3" />
          <stop offset="100%" stopColor="transparent"  stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background glow */}
      <circle cx={r} cy={r} r={r * 0.98} fill="url(#portalGlow)" />

      {/* Animated rings */}
      {rings.map((ring, i) => (
        <circle
          key={i}
          cx={r}
          cy={r}
          r={ring.r}
          stroke={ring.color}
          strokeWidth={i === 0 ? 1 : 0.8}
          strokeDasharray={ring.dash}
          opacity={ring.opacity}
          style={{
            transformOrigin: `${r}px ${r}px`,
            animation: `portal-rotate-${ring.dir > 0 ? 'cw' : 'ccw'}-${i} ${ring.speed}s linear infinite`,
          }}
        />
      ))}

      {/* Core */}
      <circle cx={r} cy={r} r={r * 0.18} fill="url(#portalCore)" />
      <circle cx={r} cy={r} r={r * 0.08} fill={colors.core} opacity="0.9" />

      {/* Cross-hair lines */}
      <line x1={r} y1={r * 0.05} x2={r} y2={r * 0.25} stroke={colors.ring2} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <line x1={r} y1={r * 1.75} x2={r} y2={r * 1.95} stroke={colors.ring2} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <line x1={r * 0.05} y1={r} x2={r * 0.25} y2={r} stroke={colors.ring1} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <line x1={r * 1.75} y1={r} x2={r * 1.95} y2={r} stroke={colors.ring1} strokeWidth="1" strokeLinecap="round" opacity="0.6" />

      <style>{`
        @keyframes portal-rotate-cw-0  { to { transform: rotate(360deg);  } }
        @keyframes portal-rotate-ccw-1 { to { transform: rotate(-360deg); } }
        @keyframes portal-rotate-cw-2  { to { transform: rotate(360deg);  } }
        @keyframes portal-rotate-ccw-3 { to { transform: rotate(-360deg); } }
        @keyframes portal-rotate-cw-4  { to { transform: rotate(360deg);  } }
      `}</style>
    </svg>
  )
}
