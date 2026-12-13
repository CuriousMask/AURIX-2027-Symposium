import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Music, Mic2, Palette, Gamepad2, Sparkles } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { staggerContainer, staggerFadeUp } from '../../components/animations/motionVariants'
import { nonTechnicalEvents } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

const icons = { 'music': Music, 'mic-2': Mic2, 'palette': Palette, 'gamepad-2': Gamepad2, 'sparkles': Sparkles }

export default function NonTechnicalPage() {
  const { setDimension } = useDimension()
  useEffect(() => { setDimension('non-technical') }, [setDimension])

  return (
    <div className="min-h-screen pt-16"
      style={{ background: 'linear-gradient(180deg, #0A080F 0%, #0D0A14 60%, #080B16 100%)' }}>

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Organic fluid background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(224,57,155,0.15) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(155,79,212,0.12) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], rotate: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
          <motion.div
            className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(255,107,107,0.08) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
        </div>

        <div className="relative w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <SectionReveal variant="left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-body
                            font-medium tracking-widest uppercase mb-6"
              style={{ border: '1px solid rgba(224,57,155,0.4)', color: '#E0399B', background: 'rgba(224,57,155,0.05)' }}>
              Non-Technical Universe
            </div>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.1}>
            <h1 className="font-display font-medium leading-[1.05] tracking-tightest mb-6">
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-gradient-creative">Expression.</span>
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-ice">Creativity.</span>
              <span className="block text-[clamp(1.875rem,9vw,3rem)] sm:text-7xl text-ice/40">Entertainment.</span>
            </h1>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.2}>
            <p className="text-ice/50 font-body max-w-lg leading-relaxed mb-8">
              {nonTechnicalEvents.length} non-technical event entries, including Esports. Event details for the placeholder slot are pending official confirmation.
            </p>
          </SectionReveal>
          <SectionReveal variant="left" delay={0.3}>
            <Link to="/register/non-technical" className="btn-creative">
              Register Now <ArrowRight size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* Events — expressive layout */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-ice mb-12">
              Non-Technical <span className="text-gradient-creative">Events</span>
            </h2>
          </SectionReveal>

          <div className="flex flex-col gap-6">
            {/* Esports — featured, full-width banner */}
            {nonTechnicalEvents.filter(e => e.isEsports).map(event => (
              <SectionReveal key={event.id} variant="up">
                <Link
                  to={`/non-technical/events/${event.slug}`}
                  className="event-content-card block relative rounded-sm p-8 sm:p-12 group"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,107,107,0.08) 0%, rgba(224,57,155,0.05) 100%)',
                    border: '1px solid rgba(255,107,107,0.25)',
                  }}
                >
                {event.image && (
                  <img src={event.image} alt="" className="relative z-10 w-full aspect-video object-cover rounded-sm mb-6" />
                )}
                  <div className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, #FF6B6B 0, #FF6B6B 1px, transparent 0, transparent 50%)',
                      backgroundSize: '10px 10px',
                    }} />
                  <div className="relative z-10 flex min-w-0 flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex min-w-0 items-center gap-6">
                      <div className="w-16 h-16 rounded-sm flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(255,107,107,0.15)', border: '1px solid rgba(255,107,107,0.3)' }}>
                        <Gamepad2 size={28} className="text-coral" />
                      </div>
                      <div className="min-w-0">
                        <div className="label-chip mb-2"
                          style={{ borderColor: 'rgba(255,107,107,0.4)', color: '#FF6B6B' }}>
                          Featured Event
                        </div>
                        <h3 className="font-display font-medium text-3xl text-ice">{event.title}</h3>
                        <p className="text-ice/50 font-body mt-1">{event.tagline}</p>
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-col gap-3 sm:items-end">
                      <p className="text-xs font-body text-coral/70 leading-relaxed border border-coral/20
                                    p-3 rounded-sm bg-coral/5 max-w-xs">
                        {event.esportsNote}
                      </p>
                      <span className="flex items-center gap-1.5 text-sm font-body text-coral/50
                                       group-hover:text-coral transition-colors">
                        View Details <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}

            {/* Regular events — responsive grid */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainer(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {nonTechnicalEvents.filter(e => !e.isEsports).map((event, i) => {
                const Icon = icons[event.icon] ?? Music
                return (
                  <motion.div key={event.id} variants={staggerFadeUp} className="h-full">
                    <Link
                      to={`/non-technical/events/${event.slug}`}
                      className="event-content-card block relative h-full min-h-[18rem] rounded-sm p-7 group transition-all duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${event.accent}08 0%, ${event.accent}03 100%)`,
                        border: `1px solid ${event.accent}25`,
                      }}
                    >
                      {event.image && (
                        <img src={event.image} alt="" className="w-full aspect-video object-cover rounded-sm mb-5" />
                      )}
                      {/* Morphing blob */}
                      <motion.div
                        className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-20"
                        style={{ background: `radial-gradient(circle, ${event.accent} 0%, transparent 70%)` }}
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
                      />

                      <div className="relative z-10 h-full min-w-0 flex flex-col">
                        <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                          style={{ background: `${event.accent}15`, border: `1px solid ${event.accent}30` }}>
                          <Icon size={20} style={{ color: event.accent }} />
                        </div>
                        <h3 className="font-display font-medium text-xl text-ice mb-2">{event.title}</h3>
                        <p className="text-ice/40 text-sm font-body flex-1">{event.description}</p>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-body text-ice/30
                                         group-hover:text-magenta transition-colors">
                          Details <ArrowRight size={12} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="relative py-20">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-ice mb-4">
              Bring Your <span className="text-gradient-creative">Best Performance</span>
            </h2>
            <p className="text-ice/50 font-body mb-8">
              Register and join the Non-Technical Universe of AURIX 2027.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register/non-technical" className="btn-creative">Register — Non-Technical</Link>
              <Link to="/technical" className="btn-secondary">Explore Technical</Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  )
}
