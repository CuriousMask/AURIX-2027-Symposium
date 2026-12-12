import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Image, X } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { useDimension } from '../../context/DimensionContext'

const galleryPlaceholders = Array.from({ length: 9 }, (_, index) => ({
  id: `gallery-placeholder-${index + 1}`,
  label: `Symposium Image Placeholder ${index + 1}`,
}))

export default function GalleryPage() {
  const { setDimension } = useDimension()
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => { setDimension('neutral') }, [setDimension])

  useEffect(() => {
    if (!activeImage) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveImage(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeImage])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionReveal>
          <div className="label-chip mb-6 mx-auto w-fit">
            <Image size={12} /> Gallery
          </div>
        </SectionReveal>
        <SectionReveal variant="up" delay={0.1}>
          <h1 className="section-heading text-center mb-4">
            Moments of <span className="text-gradient-aurora">AURIX</span>
          </h1>
          <p className="text-center text-ice/40 font-body mb-14 max-w-2xl mx-auto">
            Official symposium photographs will be placed here. These clearly marked placeholders will be replaced with approved event assets.
          </p>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {galleryPlaceholders.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveImage(item)}
              className={`relative overflow-hidden rounded-sm border border-white/[0.08] bg-dark-600 text-left group
                ${index === 0 || index === 5 ? 'sm:row-span-2' : ''}`}
              style={{ minHeight: index === 0 || index === 5 ? '420px' : '220px' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              aria-label={`Open ${item.label}`}
            >
              <div className="absolute inset-0 bg-tech-grid opacity-30" />
              <div className="absolute inset-0"
                style={{ background: 'radial-gradient(circle at 50% 40%, rgba(84,43,206,0.18), transparent 58%)' }} />
              <Image size={32} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-ice/15" />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian/90 to-transparent">
                <p className="text-xs font-body tracking-widest uppercase text-ice/35">Image Placeholder</p>
                <p className="text-sm font-display text-ice/60 mt-1">{item.label}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-obsidian/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.label}
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              className="relative w-full max-w-4xl aspect-video rounded-sm border border-white/10 overflow-hidden"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="absolute inset-0 bg-tech-grid opacity-40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Image size={52} className="text-ice/15 mb-4" />
                <p className="text-xs font-body tracking-widest uppercase text-ice/30">Official Image Pending</p>
                <p className="font-display text-lg text-ice/60 mt-2">{activeImage.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="absolute right-4 top-4 p-2 rounded-sm border border-white/10 bg-obsidian/70 text-ice/60 hover:text-ice"
                aria-label="Close gallery preview"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
