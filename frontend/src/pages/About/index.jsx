import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import PortalScene from '../../components/portal/PortalScene'
import { symposiumInfo } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

export default function AboutPage() {
  const { setDimension } = useDimension()
  useEffect(() => { setDimension('neutral') }, [setDimension])

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-dark-700" />
        <div className="absolute inset-0 bg-tech-grid opacity-40" />
        <div className="about-page__sphere absolute right-0 top-0 h-full w-1/2 flex items-center justify-end pr-8 pointer-events-none opacity-30">
          <PortalScene size={420} variant="mini" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionReveal variant="left">
            <div className="label-chip mb-6">About AURIX</div>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.1}>
            <h1 className="section-heading mb-6">
              The <span className="text-gradient-aurora">Electric</span> Dimension
            </h1>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.2}>
            <p className="text-ice/60 font-body leading-relaxed max-w-xl">
              {symposiumInfo.title} is hosted by {symposiumInfo.department},
              {` ${symposiumInfo.college}`}. A celebration of technology,
              creativity, and talent — held on {symposiumInfo.eventDate.label}.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <SectionReveal variant="left">
            <div>
              <h2 className="font-display font-medium text-3xl text-ice mb-4">Our Vision</h2>
              <p className="text-ice/60 font-body leading-relaxed">
                AURIX is built around the concept of the <strong className="text-electric-blue">Electric Dimension</strong> —
                a cinematic digital world where innovation, discovery, and creativity converge.
                The portal at the heart of our identity represents transformation and possibility.
              </p>
            </div>
          </SectionReveal>
          <SectionReveal variant="right">
            <div>
              <h2 className="font-display font-medium text-3xl text-ice mb-4">Two Universes</h2>
              <p className="text-ice/60 font-body leading-relaxed">
                Students can participate across two completely different competitive universes:
                the precision-driven Technical Universe and the expressive Non-Technical Universe.
                One account grants access to both.
              </p>
            </div>
          </SectionReveal>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {[
            { label: 'Date', value: symposiumInfo.eventDate.label },
            { label: 'College', value: symposiumInfo.college },
            { label: 'Department', value: symposiumInfo.department },
          ].map(({ label, value }) => (
            <SectionReveal key={label} variant="up">
              <div className="card-glass p-6 rounded-sm">
                <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-2">{label}</p>
                <p className="font-body font-semibold text-ice">{value}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal variant="up" delay={0.3}>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/technical" className="btn-primary">Technical Universe <ArrowRight size={16} /></Link>
            <Link to="/non-technical" className="btn-creative">Non-Technical Universe <ArrowRight size={16} /></Link>
          </div>
        </SectionReveal>
      </section>
    </div>
  )
}
