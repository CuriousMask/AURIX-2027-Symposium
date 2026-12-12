import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cpu, Sparkles, ArrowRight } from 'lucide-react'
import { useDimension } from '../../context/DimensionContext'

/**
 * DimensionSwitcher
 * Floating pill-shaped switcher that lets users jump between universes.
 * Triggers the cinematic DimensionTransition on switch.
 *
 * Props:
 *   className — extra wrapper classes
 *   compact   — renders a smaller inline version (for Navbar)
 */
export default function DimensionSwitcher({ className = '', compact = false }) {
  const { dimension, switchDimension } = useDimension()
  const navigate  = useNavigate()

  const isTech  = dimension === 'technical'
  const isNT    = dimension === 'non-technical'

  const handleSwitch = (target) => {
    if (dimension === target) return
    switchDimension(target, () => {
      navigate(target === 'technical' ? '/technical' : '/non-technical')
    })
  }

  if (compact) {
    return (
      <div className={`flex items-center gap-1 ${className}`}>
        <SwitchButton
          label="Technical"
          icon={Cpu}
          active={isTech}
          accent="#1677FF"
          onClick={() => handleSwitch('technical')}
          compact
        />
        <span className="text-ice/15 text-xs select-none">|</span>
        <SwitchButton
          label="Creative"
          icon={Sparkles}
          active={isNT}
          accent="#E0399B"
          onClick={() => handleSwitch('non-technical')}
          compact
        />
      </div>
    )
  }

  return (
    <div className={`flex items-stretch gap-3 ${className}`}>
      <SwitchButton
        label="Technical Universe"
        sublabel="Precision · Intelligence"
        icon={Cpu}
        active={isTech}
        accent="#1677FF"
        onClick={() => handleSwitch('technical')}
      />
      <SwitchButton
        label="Non-Technical Universe"
        sublabel="Expression · Creativity"
        icon={Sparkles}
        active={isNT}
        accent="#E0399B"
        onClick={() => handleSwitch('non-technical')}
      />
    </div>
  )
}

function SwitchButton({ label, sublabel, icon: Icon, active, accent, onClick, compact }) {
  if (compact) {
    return (
      <button
        onClick={onClick}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm
                   font-body text-xs transition-all duration-200 focus:outline-none
                   focus-visible:ring-1 focus-visible:ring-white/30"
        style={{
          color:      active ? accent : 'rgba(244,245,250,0.4)',
          background: active ? `${accent}12` : 'transparent',
          border:     `1px solid ${active ? accent + '40' : 'transparent'}`,
        }}
        aria-pressed={active}
      >
        <Icon size={12} />
        {label}
      </button>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className="relative flex flex-col items-start gap-1.5 px-6 py-4 rounded-sm
                 font-body text-sm transition-colors duration-300 overflow-hidden
                 flex-1 text-left focus:outline-none focus-visible:ring-2"
      style={{
        background:  active ? `${accent}10` : 'rgba(255,255,255,0.03)',
        border:      `1px solid ${active ? accent + '40' : 'rgba(255,255,255,0.08)'}`,
        focusVisibleRingColor: accent,
      }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      aria-pressed={active}
    >
      {/* Active bar */}
      {active && (
        <motion.div
          layoutId="dimension-active-bar"
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}

      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-sm flex items-center justify-center flex-shrink-0"
          style={{
            background: `${accent}15`,
            border:     `1px solid ${accent}30`,
          }}
        >
          <Icon size={14} style={{ color: accent }} />
        </div>
        <span
          className="font-display font-semibold text-sm"
          style={{ color: active ? 'rgba(244,245,250,0.95)' : 'rgba(244,245,250,0.45)' }}
        >
          {label}
        </span>
      </div>

      {sublabel && (
        <p
          className="text-xs font-body ml-9"
          style={{ color: active ? `${accent}90` : 'rgba(244,245,250,0.25)' }}
        >
          {sublabel}
        </p>
      )}

      <ArrowRight
        size={12}
        className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity"
        style={{
          color:   accent,
          opacity: active ? 0.6 : 0.2,
        }}
      />
    </motion.button>
  )
}
