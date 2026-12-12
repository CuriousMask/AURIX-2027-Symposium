import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AurixLogo from '../../components/common/AurixLogo'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center px-4 text-center">
      <div className="absolute inset-0 bg-tech-grid opacity-20" />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <AurixLogo size="lg" />

        <div>
          <p className="font-body font-medium text-xs tracking-widest uppercase text-electric-blue/60 mb-2">
            Dimension Not Found
          </p>
          <h1 className="font-display font-medium text-8xl sm:text-[10rem] leading-[1.05] text-gradient-blue mb-4">
            404
          </h1>
          <p className="text-ice/50 font-body max-w-sm">
            This dimension doesn't exist in the AURIX universe.
            The portal couldn't locate what you're looking for.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-primary">Return Home</Link>
          <Link to="/technical" className="btn-secondary">Technical Universe</Link>
        </div>
      </motion.div>
    </div>
  )
}
