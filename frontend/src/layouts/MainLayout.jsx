import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '../components/navigation/Navbar'
import Footer from '../components/common/Footer'
import DimensionTransition from '../components/portal/DimensionTransition'
import { pageTransition } from '../components/animations/motionVariants'

export default function MainLayout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-obsidian text-ice overflow-x-hidden">
      <Navbar />
      <DimensionTransition />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          className="relative"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
