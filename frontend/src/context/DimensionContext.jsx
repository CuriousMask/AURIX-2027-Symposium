import React, { createContext, useContext, useState, useCallback } from 'react'

/**
 * DimensionContext
 * Tracks which universe is active ('technical' | 'non-technical' | 'neutral')
 * and drives the Dimension Shift transition.
 */
const DimensionContext = createContext(null)

export function DimensionProvider({ children }) {
  const [dimension, setDimension]           = useState('neutral')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const switchDimension = useCallback((target, onComplete) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setDimension(target)

    // The transition overlay handles animation timing.
    // After the portal animation completes, signal done.
    setTimeout(() => {
      setIsTransitioning(false)
      onComplete?.()
    }, 1200)
  }, [isTransitioning])

  return (
    <DimensionContext.Provider value={{ dimension, isTransitioning, switchDimension, setDimension }}>
      {children}
    </DimensionContext.Provider>
  )
}

export const useDimension = () => {
  const ctx = useContext(DimensionContext)
  if (!ctx) throw new Error('useDimension must be used within DimensionProvider')
  return ctx
}
